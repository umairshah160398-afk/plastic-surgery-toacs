import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import multer from 'multer';
import { fileURLToPath } from 'node:url';
import { db, initSchema, safeJsonParse, nowIso, todayDate, UPLOADS_DIR } from './db.js';
import { hashPassword, verifyPassword, createSession, setSessionCookie, clearSessionCookie, requireAuth, requireAdmin, optionalAuth, getTokenFromReq } from './auth.js';
import { seedDatabase } from './seed.js';
import { generateStationPdf, generateExamPdf, generateProgressReportPdf, generateExcelExport, buildBackupPayload } from './exports.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, '..', 'dist');
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

initSchema();
seedDatabase();

const app = express();
app.use(express.json({ limit: '15mb' }));

// File upload configuration (images & PDF teaching materials)
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase().replace(/[^.a-z0-9]/g, '');
    cb(null, `${crypto.randomUUID()}${ext || '.bin'}`);
  }
});
const allowedMimes = new Set([
  'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml', 'application/pdf'
]);
const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (allowedMimes.has(file.mimetype)) cb(null, true);
    else cb(new Error('Only JPG, PNG, WebP, GIF, SVG images and PDF documents are permitted.'));
  }
});

// ==================== HELPERS ====================
function hydrateStation(row, userId = null, includeMedia = true) {
  if (!row) return null;
  const media = includeMedia
    ? db.prepare(`SELECT * FROM station_media WHERE station_id = ? ORDER BY created_at`).all(row.id)
    : [];
  const state = userId
    ? db.prepare(`SELECT * FROM user_station_state WHERE user_id = ? AND station_id = ?`).get(userId, row.id)
    : null;
  return {
    id: row.id,
    slug: row.slug,
    category_id: row.category_id,
    category_name: row.category_name || '',
    category_code: row.category_code || '',
    subtopic: row.subtopic,
    title: row.title,
    patient_age: row.patient_age,
    patient_gender: row.patient_gender,
    presenting_complaint: row.presenting_complaint,
    scenario: row.scenario,
    history: row.history,
    exam_findings: row.exam_findings,
    vitals: safeJsonParse(row.vitals_json, {}),
    investigations_text: row.investigations_text,
    tasks: safeJsonParse(row.tasks_json, []),
    model_answer: safeJsonParse(row.model_answer_json, {}),
    references: safeJsonParse(row.references_json, []),
    provenance: row.provenance,
    difficulty: row.difficulty,
    estimated_minutes: row.estimated_minutes,
    is_image_based: Boolean(row.is_image_based),
    anatomical_region: row.anatomical_region,
    procedure_name: row.procedure_name,
    diagnosis_name: row.diagnosis_name,
    tags: safeJsonParse(row.tags_json, []),
    interactive_tool: row.interactive_tool || '',
    created_by: row.created_by,
    created_at: row.created_at,
    updated_at: row.updated_at,
    media: media.map((m) => ({
      ...m,
      is_illustrative: Boolean(m.is_illustrative),
      url: m.file_path.startsWith('/diagrams/') ? m.file_path : `/api/media/file/${m.id}`
    })),
    user_state: state
      ? {
          is_favourite: Boolean(state.is_favourite),
          personal_notes: state.personal_notes || '',
          completed_count: state.completed_count || 0,
          incorrect_count: state.incorrect_count || 0,
          repeated_mistake_count: state.repeated_mistake_count || 0,
          last_score_pct: state.last_score_pct,
          best_score_pct: state.best_score_pct,
          last_attempted_at: state.last_attempted_at,
          next_review_at: state.next_review_at
        }
      : {
          is_favourite: false,
          personal_notes: '',
          completed_count: 0,
          incorrect_count: 0,
          repeated_mistake_count: 0,
          last_score_pct: null,
          best_score_pct: null,
          last_attempted_at: null,
          next_review_at: null
        }
  };
}

function computeDashboard(userId) {
  const totalCases = db.prepare(`SELECT COUNT(*) AS c FROM stations`).get().c;
  const categories = db.prepare(`SELECT * FROM categories ORDER BY sort_order, name`).all();
  const states = db.prepare(`SELECT * FROM user_station_state WHERE user_id = ?`).all(userId);
  const stateMap = Object.fromEntries(states.map((s) => [s.station_id, s]));

  const completedCases = states.filter((s) => (s.completed_count || 0) > 0).length;
  const favouriteCases = states.filter((s) => s.is_favourite === 1).length;
  const remainingCases = Math.max(0, totalCases - completedCases);

  const attemptStats = db
    .prepare(`SELECT COUNT(*) AS total, AVG(percentage) AS avgPct FROM attempts WHERE user_id = ?`)
    .get(userId);

  const overallScore = attemptStats.avgPct !== null && attemptStats.avgPct !== undefined ? Math.round(attemptStats.avgPct) : 0;

  const allStations = db.prepare(`SELECT id, title, category_id, subtopic, difficulty, is_image_based FROM stations`).all();
  const catMap = Object.fromEntries(categories.map((c) => [c.id, c]));

  const categoryPerformance = categories.map((cat) => {
    const catStations = allStations.filter((s) => s.category_id === cat.id);
    const completed = catStations.filter((s) => stateMap[s.id]?.completed_count > 0).length;
    const scores = catStations
      .map((s) => stateMap[s.id]?.last_score_pct)
      .filter((v) => v !== null && v !== undefined);
    const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
    return {
      id: cat.id,
      code: cat.code,
      name: cat.name,
      icon: cat.icon,
      total: catStations.length,
      completed,
      remaining: Math.max(0, catStations.length - completed),
      avgScore
    };
  });

  // Weak topics: attempted < 70% OR repeated mistakes OR unattempted image-based high-yield priority
  const weakTopics = allStations
    .map((s) => {
      const st = stateMap[s.id];
      const lastScore = st?.last_score_pct ?? null;
      const incorrectCount = st?.incorrect_count ?? 0;
      const repeated = st?.repeated_mistake_count ?? 0;
      if (!st || (lastScore === null && incorrectCount === 0)) return null;
      if (lastScore !== null && lastScore >= 70 && incorrectCount === 0) return null;
      const priority = (lastScore !== null ? (100 - lastScore) : 45) + incorrectCount * 20 + repeated * 15;
      return {
        stationId: s.id,
        title: s.title,
        subtopic: s.subtopic,
        categoryName: catMap[s.category_id]?.name || '',
        categoryCode: catMap[s.category_id]?.code || '',
        lastScore: lastScore !== null ? Math.round(lastScore) : null,
        incorrectCount,
        repeatedMistakes: repeated,
        priority
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.priority - a.priority);

  // Smart Revision Queue (weak first, then overdue, then unattempted high-yield, then oldest reviewed)
  const smartQueue = allStations
    .map((s) => {
      const st = stateMap[s.id];
      let reason = 'New high-yield case';
      let score = 50;
      if (st?.last_score_pct !== null && st?.last_score_pct !== undefined && st.last_score_pct < 65) {
        reason = `Weak score (${Math.round(st.last_score_pct)}%)`;
        score = 120 - st.last_score_pct + (st.repeated_mistake_count || 0) * 15;
      } else if (st?.next_review_at && new Date(st.next_review_at).getTime() <= Date.now()) {
        reason = 'Due for spaced review';
        score = 95;
      } else if (!st || !st.completed_count) {
        reason = s.is_image_based ? 'Unattempted image station' : 'Not yet attempted';
        score = s.is_image_based ? 68 : 55;
      } else {
        reason = `Mastery check (${Math.round(st.last_score_pct || 0)}%)`;
        score = 20;
      }
      return {
        stationId: s.id,
        title: s.title,
        categoryCode: catMap[s.category_id]?.code || '',
        categoryName: catMap[s.category_id]?.name || '',
        subtopic: s.subtopic,
        reason,
        priority: score
      };
    })
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 6);

  const recentAttempts = db
    .prepare(
      `SELECT a.id, a.station_id, a.mode, a.marks_obtained, a.total_marks, a.percentage, a.duration_seconds, a.completed_at,
              s.title AS station_title, s.subtopic, c.code AS category_code, c.name AS category_name
       FROM attempts a
       JOIN stations s ON s.id = a.station_id
       JOIN categories c ON c.id = s.category_id
       WHERE a.user_id = ?
       ORDER BY a.completed_at DESC
       LIMIT 8`
    )
    .all(userId);

  // Last 14 days daily revision progress
  const dailyRows = db
    .prepare(
      `SELECT activity_date, COUNT(*) AS count, AVG(score_pct) AS avgScore, SUM(duration_seconds) AS seconds
       FROM revision_log
       WHERE user_id = ?
       GROUP BY activity_date`
    )
    .all(userId);
  const dailyMap = Object.fromEntries(dailyRows.map((r) => [r.activity_date, r]));
  const dailyProgress = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400 * 1000).toISOString().slice(0, 10);
    const hit = dailyMap[d];
    dailyProgress.push({
      date: d,
      label: d.slice(5),
      count: hit ? hit.count : 0,
      avgScore: hit && hit.avgScore !== null ? Math.round(hit.avgScore) : null,
      minutes: hit ? Math.round((hit.seconds || 0) / 60) : 0
    });
  }

  const todayEntry = dailyProgress[dailyProgress.length - 1];
  const userRow = db.prepare(`SELECT daily_goal FROM users WHERE id = ?`).get(userId);

  // Domain weakness breakdown across attempts
  const allAttempts = db.prepare(`SELECT domain_scores_json, rubric_id FROM attempts WHERE user_id = ?`).all(userId);
  const defaultRubric = db.prepare(`SELECT criteria_json FROM rubrics WHERE id = 'rubric-default'`).get();
  const criteria = safeJsonParse(defaultRubric?.criteria_json, []);
  const domainTotals = {};
  criteria.forEach((c) => (domainTotals[c.key] = { key: c.key, label: c.label, sum: 0, maxSum: 0 }));
  allAttempts.forEach((att) => {
    const ds = safeJsonParse(att.domain_scores_json, {});
    criteria.forEach((c) => {
      if (ds[c.key] !== undefined && ds[c.key] !== null) {
        domainTotals[c.key].sum += Number(ds[c.key]) || 0;
        domainTotals[c.key].maxSum += c.max;
      }
    });
  });
  const domainPerformance = Object.values(domainTotals).map((d) => ({
    key: d.key,
    label: d.label,
    pct: d.maxSum > 0 ? Math.round((d.sum / d.maxSum) * 100) : null
  }));

  const rapidDue = db
    .prepare(
      `SELECT COUNT(*) AS c FROM rapid_cards rc
       LEFT JOIN user_rapid_state urs ON urs.card_id = rc.id AND urs.user_id = ?
       WHERE urs.next_review_at IS NULL OR urs.next_review_at <= ?`
    )
    .get(userId, nowIso()).c;

  return {
    summary: {
      totalCases,
      completedCases,
      remainingCases,
      favouriteCases,
      weakCount: weakTopics.length,
      overallScore,
      totalAttempts: attemptStats.total || 0,
      todayCount: todayEntry ? todayEntry.count : 0,
      dailyGoal: userRow?.daily_goal || 3,
      rapidDue,
      imageCases: allStations.filter((s) => s.is_image_based).length
    },
    categoryPerformance,
    weakTopics,
    smartQueue,
    recentAttempts,
    dailyProgress,
    domainPerformance
  };
}

// ==================== AUTH ROUTES ====================
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, hospital = '', exam_session = '' } = req.body || {};
  if (!name || !email || !password || String(password).length < 6) {
    return res.status(400).json({ error: 'Name, valid email, and password (min 6 characters) are required.' });
  }
  const cleanEmail = String(email).trim().toLowerCase();
  const exists = db.prepare(`SELECT id FROM users WHERE email = ?`).get(cleanEmail);
  if (exists) return res.status(409).json({ error: 'An account with this email already exists.' });

  const id = `user-${crypto.randomUUID().slice(0, 12)}`;
  db.prepare(`
    INSERT INTO users (id, email, name, role, hospital, exam_session, password_hash, theme, daily_goal, created_at)
    VALUES (?, ?, ?, 'trainee', ?, ?, ?, 'light', 3, ?)
  `).run(id, cleanEmail, String(name).trim(), hospital, exam_session, hashPassword(String(password)), nowIso());

  const session = createSession(id);
  setSessionCookie(res, session.token);
  const user = db.prepare(`SELECT id, email, name, role, hospital, exam_session, theme, daily_goal, created_at FROM users WHERE id = ?`).get(id);
  res.status(201).json({ user, token: session.token });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  const cleanEmail = String(email || '').trim().toLowerCase();
  const row = db.prepare(`SELECT * FROM users WHERE email = ?`).get(cleanEmail);
  if (!row || !verifyPassword(String(password || ''), row.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }
  const session = createSession(row.id);
  setSessionCookie(res, session.token);
  const { password_hash, ...user } = row;
  res.json({ user, token: session.token });
});

app.post('/api/auth/demo', (_req, res) => {
  const row = db.prepare(`SELECT * FROM users WHERE email = ?`).get('demo@fcps-toacs.pk');
  if (!row) return res.status(404).json({ error: 'Demo account unavailable.' });
  const session = createSession(row.id);
  setSessionCookie(res, session.token);
  const { password_hash, ...user } = row;
  res.json({ user, token: session.token });
});

app.post('/api/auth/logout', (req, res) => {
  const token = getTokenFromReq(req);
  if (token) db.prepare(`DELETE FROM sessions WHERE token = ?`).run(token);
  clearSessionCookie(res);
  res.json({ ok: true });
});

app.get('/api/auth/me', optionalAuth, (req, res) => {
  res.json({ user: req.user || null });
});

app.patch('/api/auth/me', requireAuth, (req, res) => {
  const { name, hospital, exam_session, theme, daily_goal } = req.body || {};
  db.prepare(`
    UPDATE users SET
      name = COALESCE(?, name),
      hospital = COALESCE(?, hospital),
      exam_session = COALESCE(?, exam_session),
      theme = COALESCE(?, theme),
      daily_goal = COALESCE(?, daily_goal)
    WHERE id = ?
  `).run(
    name !== undefined ? String(name).trim() : null,
    hospital !== undefined ? String(hospital) : null,
    exam_session !== undefined ? String(exam_session) : null,
    theme === 'dark' || theme === 'light' ? theme : null,
    daily_goal !== undefined ? Math.max(1, Math.min(20, Number(daily_goal) || 3)) : null,
    req.user.id
  );
  const user = db.prepare(`SELECT id, email, name, role, hospital, exam_session, theme, daily_goal, created_at FROM users WHERE id = ?`).get(req.user.id);
  res.json({ user });
});

// ==================== DASHBOARD ====================
app.get('/api/dashboard', requireAuth, (req, res) => {
  res.json(computeDashboard(req.user.id));
});

// ==================== CATEGORIES ====================
app.get('/api/categories', requireAuth, (req, res) => {
  const rows = db.prepare(`SELECT * FROM categories ORDER BY sort_order, name`).all();
  const counts = db.prepare(`SELECT category_id, COUNT(*) AS c FROM stations GROUP BY category_id`).all();
  const countMap = Object.fromEntries(counts.map((r) => [r.category_id, r.c]));
  res.json({
    categories: rows.map((r) => ({
      ...r,
      is_custom: Boolean(r.is_custom),
      subtopics: safeJsonParse(r.subtopics_json, []),
      station_count: countMap[r.id] || 0
    }))
  });
});

app.post('/api/categories', requireAdmin, (req, res) => {
  const { name, code, description = '', subtopics = [], icon = 'folder' } = req.body || {};
  if (!name || !String(name).trim()) return res.status(400).json({ error: 'Category name is required.' });
  const id = `cat-custom-${crypto.randomUUID().slice(0, 8)}`;
  const nextOrder = (db.prepare(`SELECT MAX(sort_order) AS m FROM categories`).get().m || 8) + 1;
  db.prepare(`
    INSERT INTO categories (id, code, name, description, subtopics_json, icon, is_custom, sort_order, created_by, created_at)
    VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?, ?)
  `).run(
    id,
    String(code || name.slice(0, 2)).toUpperCase(),
    String(name).trim(),
    description,
    JSON.stringify(Array.isArray(subtopics) ? subtopics : String(subtopics).split(',').map((s) => s.trim()).filter(Boolean)),
    icon,
    nextOrder,
    req.user.id,
    nowIso()
  );
  const created = db.prepare(`SELECT * FROM categories WHERE id = ?`).get(id);
  res.status(201).json({ category: { ...created, is_custom: true, subtopics: safeJsonParse(created.subtopics_json, []), station_count: 0 } });
});

app.delete('/api/categories/:id', requireAdmin, (req, res) => {
  const cat = db.prepare(`SELECT * FROM categories WHERE id = ?`).get(req.params.id);
  if (!cat) return res.status(404).json({ error: 'Category not found.' });
  if (!cat.is_custom) return res.status(400).json({ error: 'Standard FCPS categories cannot be deleted.' });
  const used = db.prepare(`SELECT COUNT(*) AS c FROM stations WHERE category_id = ?`).get(cat.id).c;
  if (used > 0) return res.status(400).json({ error: `Cannot delete: ${used} station(s) belong to this category.` });
  db.prepare(`DELETE FROM categories WHERE id = ?`).run(cat.id);
  res.json({ ok: true });
});

// ==================== STATIONS ====================
app.get('/api/stations', requireAuth, (req, res) => {
  const { category, search, imageOnly, favourite, weak, provenance, difficulty, subtopic } = req.query;
  const rows = db
    .prepare(
      `SELECT s.*, c.name AS category_name, c.code AS category_code
       FROM stations s JOIN categories c ON c.id = s.category_id
       ORDER BY c.sort_order, s.created_at, s.title`
    )
    .all();

  let stations = rows.map((r) => hydrateStation(r, req.user.id, true));

  if (category && category !== 'all') {
    stations = stations.filter((s) => s.category_id === category);
  }
  if (subtopic) {
    const q = String(subtopic).toLowerCase();
    stations = stations.filter((s) => (s.subtopic || '').toLowerCase().includes(q));
  }
  if (imageOnly === 'true' || imageOnly === '1') {
    stations = stations.filter((s) => s.is_image_based || s.media.some((m) => m.media_type === 'image'));
  }
  if (favourite === 'true' || favourite === '1') {
    stations = stations.filter((s) => s.user_state.is_favourite);
  }
  if (weak === 'true' || weak === '1') {
    stations = stations.filter(
      (s) => (s.user_state.last_score_pct !== null && s.user_state.last_score_pct < 70) || s.user_state.incorrect_count > 0
    );
  }
  if (provenance && provenance !== 'all') {
    stations = stations.filter((s) => s.provenance === provenance);
  }
  if (difficulty && difficulty !== 'all') {
    stations = stations.filter((s) => s.difficulty === difficulty);
  }
  if (search && String(search).trim()) {
    const term = String(search).trim().toLowerCase();
    stations = stations.filter((s) => {
      const hay = [
        s.title, s.diagnosis_name, s.procedure_name, s.anatomical_region, s.subtopic,
        s.category_name, s.scenario, s.presenting_complaint, s.tags.join(' ')
      ].join(' ').toLowerCase();
      return hay.includes(term);
    });
  }

  res.json({ stations });
});

app.get('/api/stations/:id', requireAuth, (req, res) => {
  const row = db
    .prepare(
      `SELECT s.*, c.name AS category_name, c.code AS category_code
       FROM stations s JOIN categories c ON c.id = s.category_id
       WHERE s.id = ? OR s.slug = ?`
    )
    .get(req.params.id, req.params.id);
  if (!row) return res.status(404).json({ error: 'Station not found.' });
  const station = hydrateStation(row, req.user.id, true);
  const attempts = db
    .prepare(`SELECT * FROM attempts WHERE user_id = ? AND station_id = ? ORDER BY completed_at DESC LIMIT 10`)
    .all(req.user.id, row.id)
    .map((a) => ({
      ...a,
      responses: safeJsonParse(a.responses_json, {}),
      domain_scores: safeJsonParse(a.domain_scores_json, {}),
      missed_points: safeJsonParse(a.missed_points_json, [])
    }));
  res.json({ station, attempts });
});

app.post('/api/stations', requireAdmin, (req, res) => {
  const b = req.body || {};
  if (!b.title || !b.category_id || !b.scenario) {
    return res.status(400).json({ error: 'Title, category, and clinical scenario are required.' });
  }
  const id = `st-custom-${crypto.randomUUID().slice(0, 8)}`;
  const slug = `${String(b.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 48)}-${id.slice(-4)}`;
  const now = nowIso();
  db.prepare(`
    INSERT INTO stations (
      id, slug, category_id, subtopic, title, patient_age, patient_gender,
      presenting_complaint, scenario, history, exam_findings, vitals_json,
      investigations_text, tasks_json, model_answer_json, references_json,
      provenance, difficulty, estimated_minutes, is_image_based,
      anatomical_region, procedure_name, diagnosis_name, tags_json,
      interactive_tool, created_by, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id, slug, b.category_id, b.subtopic || '', String(b.title).trim(),
    b.patient_age || '', b.patient_gender || '', b.presenting_complaint || '',
    b.scenario, b.history || '', b.exam_findings || '', JSON.stringify(b.vitals || {}),
    b.investigations_text || '', JSON.stringify(b.tasks || []),
    JSON.stringify(b.model_answer || {}), JSON.stringify(b.references || []),
    b.provenance || 'User-Added Case', b.difficulty || 'Core FCPS',
    Number(b.estimated_minutes) || 7, b.is_image_based ? 1 : 0,
    b.anatomical_region || '', b.procedure_name || '', b.diagnosis_name || '',
    JSON.stringify(b.tags || []), b.interactive_tool || '', req.user.id, now, now
  );

  // Also add one auto rapid card if diagnosis provided
  if (b.diagnosis_name) {
    db.prepare(`
      INSERT INTO rapid_cards (id, station_id, category_id, card_type, prompt, answer, key_points_json, reference_note, created_at)
      VALUES (?, ?, ?, 'Case Spotter', ?, ?, ?, ?, ?)
    `).run(
      `rc-${crypto.randomUUID().slice(0, 8)}`, id, b.category_id,
      b.presenting_complaint || b.title, b.diagnosis_name,
      JSON.stringify(Array.isArray(b.model_answer?.key_findings) ? b.model_answer.key_findings : []),
      b.provenance || 'User-Added Case', now
    );
  }

  const row = db.prepare(`SELECT s.*, c.name AS category_name, c.code AS category_code FROM stations s JOIN categories c ON c.id = s.category_id WHERE s.id = ?`).get(id);
  res.status(201).json({ station: hydrateStation(row, req.user.id, true) });
});

app.put('/api/stations/:id', requireAdmin, (req, res) => {
  const existing = db.prepare(`SELECT * FROM stations WHERE id = ?`).get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Station not found.' });
  const b = req.body || {};
  db.prepare(`
    UPDATE stations SET
      category_id = ?, subtopic = ?, title = ?, patient_age = ?, patient_gender = ?,
      presenting_complaint = ?, scenario = ?, history = ?, exam_findings = ?,
      vitals_json = ?, investigations_text = ?, tasks_json = ?, model_answer_json = ?,
      references_json = ?, provenance = ?, difficulty = ?, estimated_minutes = ?,
      is_image_based = ?, anatomical_region = ?, procedure_name = ?, diagnosis_name = ?,
      tags_json = ?, interactive_tool = ?, updated_at = ?
    WHERE id = ?
  `).run(
    b.category_id ?? existing.category_id,
    b.subtopic ?? existing.subtopic,
    b.title ?? existing.title,
    b.patient_age ?? existing.patient_age,
    b.patient_gender ?? existing.patient_gender,
    b.presenting_complaint ?? existing.presenting_complaint,
    b.scenario ?? existing.scenario,
    b.history ?? existing.history,
    b.exam_findings ?? existing.exam_findings,
    b.vitals !== undefined ? JSON.stringify(b.vitals) : existing.vitals_json,
    b.investigations_text ?? existing.investigations_text,
    b.tasks !== undefined ? JSON.stringify(b.tasks) : existing.tasks_json,
    b.model_answer !== undefined ? JSON.stringify(b.model_answer) : existing.model_answer_json,
    b.references !== undefined ? JSON.stringify(b.references) : existing.references_json,
    b.provenance ?? existing.provenance,
    b.difficulty ?? existing.difficulty,
    b.estimated_minutes !== undefined ? Number(b.estimated_minutes) : existing.estimated_minutes,
    b.is_image_based !== undefined ? (b.is_image_based ? 1 : 0) : existing.is_image_based,
    b.anatomical_region ?? existing.anatomical_region,
    b.procedure_name ?? existing.procedure_name,
    b.diagnosis_name ?? existing.diagnosis_name,
    b.tags !== undefined ? JSON.stringify(b.tags) : existing.tags_json,
    b.interactive_tool ?? existing.interactive_tool,
    nowIso(),
    existing.id
  );
  const row = db.prepare(`SELECT s.*, c.name AS category_name, c.code AS category_code FROM stations s JOIN categories c ON c.id = s.category_id WHERE s.id = ?`).get(existing.id);
  res.json({ station: hydrateStation(row, req.user.id, true) });
});

app.delete('/api/stations/:id', requireAdmin, (req, res) => {
  const existing = db.prepare(`SELECT * FROM stations WHERE id = ?`).get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Station not found.' });
  db.prepare(`DELETE FROM rapid_cards WHERE station_id = ?`).run(existing.id);
  db.prepare(`DELETE FROM stations WHERE id = ?`).run(existing.id);
  res.json({ ok: true });
});

app.put('/api/stations/:id/state', requireAuth, (req, res) => {
  const { is_favourite, personal_notes } = req.body || {};
  const existing = db.prepare(`SELECT * FROM user_station_state WHERE user_id = ? AND station_id = ?`).get(req.user.id, req.params.id);
  if (!existing) {
    db.prepare(`
      INSERT INTO user_station_state (user_id, station_id, is_favourite, personal_notes)
      VALUES (?, ?, ?, ?)
    `).run(req.user.id, req.params.id, is_favourite ? 1 : 0, personal_notes || '');
  } else {
    db.prepare(`
      UPDATE user_station_state SET
        is_favourite = COALESCE(?, is_favourite),
        personal_notes = COALESCE(?, personal_notes)
      WHERE user_id = ? AND station_id = ?
    `).run(
      is_favourite !== undefined ? (is_favourite ? 1 : 0) : null,
      personal_notes !== undefined ? String(personal_notes) : null,
      req.user.id,
      req.params.id
    );
  }
  const updated = db.prepare(`SELECT * FROM user_station_state WHERE user_id = ? AND station_id = ?`).get(req.user.id, req.params.id);
  res.json({ user_state: { ...updated, is_favourite: Boolean(updated.is_favourite) } });
});

// ==================== MEDIA UPLOAD (IMAGES & PDFs) ====================
app.post('/api/stations/:id/media', requireAdmin, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Please select an image or PDF file.' });
  const station = db.prepare(`SELECT id FROM stations WHERE id = ?`).get(req.params.id);
  if (!station) {
    fs.unlinkSync(req.file.path);
    return res.status(404).json({ error: 'Station not found.' });
  }
  const isPdf = req.file.mimetype === 'application/pdf';
  const id = `med-${crypto.randomUUID().slice(0, 10)}`;
  db.prepare(`
    INSERT INTO station_media (
      id, station_id, media_type, title, caption, source_label,
      is_illustrative, file_path, mime_type, original_name, size_bytes, uploaded_by, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    station.id,
    isPdf ? 'pdf' : 'image',
    req.body.title || req.file.originalname,
    req.body.caption || '',
    req.body.source_label || (isPdf ? 'User-uploaded PDF teaching material' : 'User-uploaded clinical image'),
    req.body.is_illustrative === 'true' || req.body.is_illustrative === '1' ? 1 : 0,
    req.file.filename,
    req.file.mimetype,
    req.file.originalname,
    req.file.size,
    req.user.id,
    nowIso()
  );
  if (!isPdf) {
    db.prepare(`UPDATE stations SET is_image_based = 1 WHERE id = ?`).run(station.id);
  }
  const media = db.prepare(`SELECT * FROM station_media WHERE id = ?`).get(id);
  res.status(201).json({ media: { ...media, is_illustrative: Boolean(media.is_illustrative), url: `/api/media/file/${id}` } });
});

app.get('/api/media/file/:mediaId', requireAuth, (req, res) => {
  const m = db.prepare(`SELECT * FROM station_media WHERE id = ?`).get(req.params.mediaId);
  if (!m) return res.status(404).json({ error: 'Media not found.' });
  if (m.file_path.startsWith('/diagrams/')) {
    return res.redirect(m.file_path);
  }
  const fullPath = path.join(UPLOADS_DIR, path.basename(m.file_path));
  if (!fs.existsSync(fullPath)) return res.status(404).json({ error: 'File missing on disk.' });
  res.setHeader('Content-Type', m.mime_type);
  res.setHeader('Content-Disposition', `inline; filename="${encodeURIComponent(m.original_name || m.file_path)}"`);
  fs.createReadStream(fullPath).pipe(res);
});

app.delete('/api/media/:mediaId', requireAdmin, (req, res) => {
  const m = db.prepare(`SELECT * FROM station_media WHERE id = ?`).get(req.params.mediaId);
  if (!m) return res.status(404).json({ error: 'Media not found.' });
  if (!m.file_path.startsWith('/diagrams/')) {
    const fullPath = path.join(UPLOADS_DIR, path.basename(m.file_path));
    if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
  }
  db.prepare(`DELETE FROM station_media WHERE id = ?`).run(m.id);
  res.json({ ok: true });
});

// ==================== RUBRICS ====================
app.get('/api/rubrics', requireAuth, (_req, res) => {
  const rows = db.prepare(`SELECT * FROM rubrics ORDER BY is_default DESC, created_at`).all();
  res.json({
    rubrics: rows.map((r) => ({ ...r, is_default: Boolean(r.is_default), criteria: safeJsonParse(r.criteria_json, []) }))
  });
});

app.post('/api/rubrics', requireAdmin, (req, res) => {
  const { name, description = '', criteria = [] } = req.body || {};
  if (!name || !Array.isArray(criteria) || criteria.length === 0) {
    return res.status(400).json({ error: 'Rubric name and at least one criterion are required.' });
  }
  const id = `rubric-${crypto.randomUUID().slice(0, 8)}`;
  db.prepare(`INSERT INTO rubrics (id, name, description, criteria_json, is_default, created_by, created_at) VALUES (?, ?, ?, ?, 0, ?, ?)`)
    .run(id, String(name).trim(), description, JSON.stringify(criteria), req.user.id, nowIso());
  const row = db.prepare(`SELECT * FROM rubrics WHERE id = ?`).get(id);
  res.status(201).json({ rubric: { ...row, is_default: false, criteria: safeJsonParse(row.criteria_json, []) } });
});

app.put('/api/rubrics/:id', requireAdmin, (req, res) => {
  const existing = db.prepare(`SELECT * FROM rubrics WHERE id = ?`).get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Rubric not found.' });
  const { name, description, criteria } = req.body || {};
  db.prepare(`UPDATE rubrics SET name = ?, description = ?, criteria_json = ? WHERE id = ?`).run(
    name ?? existing.name,
    description ?? existing.description,
    criteria ? JSON.stringify(criteria) : existing.criteria_json,
    existing.id
  );
  const row = db.prepare(`SELECT * FROM rubrics WHERE id = ?`).get(existing.id);
  res.json({ rubric: { ...row, is_default: Boolean(row.is_default), criteria: safeJsonParse(row.criteria_json, []) } });
});

app.delete('/api/rubrics/:id', requireAdmin, (req, res) => {
  const existing = db.prepare(`SELECT * FROM rubrics WHERE id = ?`).get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Rubric not found.' });
  if (existing.is_default) return res.status(400).json({ error: 'Default rubric cannot be deleted (you can edit it).' });
  db.prepare(`DELETE FROM rubrics WHERE id = ?`).run(existing.id);
  res.json({ ok: true });
});

// ==================== ATTEMPTS & EXAM SESSIONS ====================
app.post('/api/attempts', requireAuth, (req, res) => {
  const {
    station_id, exam_session_id = null, rubric_id = 'rubric-default', mode = 'learning',
    responses = {}, domain_scores = {}, missed_points = [], incorrect_notes = '',
    improvement_areas = '', duration_seconds = 0
  } = req.body || {};
  const station = db.prepare(`SELECT id FROM stations WHERE id = ?`).get(station_id);
  if (!station) return res.status(404).json({ error: 'Station not found.' });

  const rubric = db.prepare(`SELECT * FROM rubrics WHERE id = ?`).get(rubric_id) ||
    db.prepare(`SELECT * FROM rubrics WHERE is_default = 1 LIMIT 1`).get();
  const criteria = safeJsonParse(rubric?.criteria_json, []);
  const totalMarks = criteria.reduce((sum, c) => sum + Number(c.max || 0), 0) || 20;
  let marksObtained = 0;
  for (const c of criteria) {
    const val = Number(domain_scores[c.key] ?? 0);
    marksObtained += Math.max(0, Math.min(Number(c.max || 0), val));
  }
  const percentage = totalMarks > 0 ? Math.round((marksObtained / totalMarks) * 1000) / 10 : 0;

  const id = `att-${crypto.randomUUID().slice(0, 10)}`;
  const now = nowIso();
  db.prepare(`
    INSERT INTO attempts (
      id, user_id, station_id, exam_session_id, rubric_id, mode,
      responses_json, domain_scores_json, missed_points_json,
      incorrect_notes, improvement_areas, marks_obtained, total_marks,
      percentage, duration_seconds, completed_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id, req.user.id, station_id, exam_session_id, rubric?.id || null, mode,
    JSON.stringify(responses), JSON.stringify(domain_scores), JSON.stringify(missed_points),
    incorrect_notes, improvement_areas, marksObtained, totalMarks, percentage,
    Number(duration_seconds) || 0, now
  );

  // Update intelligent tracking state
  const existing = db.prepare(`SELECT * FROM user_station_state WHERE user_id = ? AND station_id = ?`).get(req.user.id, station_id);
  const isWeak = percentage < 65 ? 1 : 0;
  const intervalDays = percentage >= 85 ? 14 : percentage >= 70 ? 7 : percentage >= 55 ? 2 : 0.5;
  const nextReview = new Date(Date.now() + intervalDays * 86400 * 1000).toISOString();

  if (!existing) {
    db.prepare(`
      INSERT INTO user_station_state (user_id, station_id, completed_count, incorrect_count, repeated_mistake_count, last_score_pct, best_score_pct, last_attempted_at, next_review_at)
      VALUES (?, ?, 1, ?, ?, ?, ?, ?, ?)
    `).run(req.user.id, station_id, isWeak, 0, percentage, percentage, now, nextReview);
  } else {
    const newIncorrect = (existing.incorrect_count || 0) + isWeak;
    const repeated = isWeak && (existing.incorrect_count || 0) > 0 ? (existing.repeated_mistake_count || 0) + 1 : (existing.repeated_mistake_count || 0);
    db.prepare(`
      UPDATE user_station_state SET
        completed_count = completed_count + 1,
        incorrect_count = ?,
        repeated_mistake_count = ?,
        last_score_pct = ?,
        best_score_pct = MAX(COALESCE(best_score_pct, 0), ?),
        last_attempted_at = ?,
        next_review_at = ?
      WHERE user_id = ? AND station_id = ?
    `).run(newIncorrect, repeated, percentage, percentage, now, nextReview, req.user.id, station_id);
  }

  db.prepare(`
    INSERT INTO revision_log (id, user_id, station_id, activity_type, score_pct, duration_seconds, activity_date, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(`log-${crypto.randomUUID().slice(0, 8)}`, req.user.id, station_id, mode, percentage, Number(duration_seconds) || 0, todayDate(), now);

  // If part of an exam session, recalculate session totals
  if (exam_session_id) {
    const stats = db.prepare(`SELECT SUM(marks_obtained) AS s, SUM(total_marks) AS t FROM attempts WHERE exam_session_id = ? AND user_id = ?`).get(exam_session_id, req.user.id);
    db.prepare(`UPDATE exam_sessions SET total_score = ?, total_possible = ? WHERE id = ? AND user_id = ?`).run(
      stats.s || 0, stats.t || 0, exam_session_id, req.user.id
    );
  }

  res.status(201).json({
    attempt: {
      id, station_id, marks_obtained: marksObtained, total_marks: totalMarks, percentage, next_review_at: nextReview, completed_at: now
    }
  });
});

app.get('/api/attempts', requireAuth, (req, res) => {
  const rows = db
    .prepare(
      `SELECT a.*, s.title AS station_title, s.subtopic, c.code AS category_code, c.name AS category_name
       FROM attempts a JOIN stations s ON s.id = a.station_id JOIN categories c ON c.id = s.category_id
       WHERE a.user_id = ? ORDER BY a.completed_at DESC LIMIT 100`
    )
    .all(req.user.id);
  res.json({
    attempts: rows.map((a) => ({
      ...a,
      responses: safeJsonParse(a.responses_json, {}),
      domain_scores: safeJsonParse(a.domain_scores_json, {}),
      missed_points: safeJsonParse(a.missed_points_json, [])
    }))
  });
});

app.post('/api/exams', requireAuth, (req, res) => {
  const { title = 'FCPS Mock TOACS Session', station_ids = [], minutes_per_station = 7, auto_advance = true } = req.body || {};
  if (!Array.isArray(station_ids) || station_ids.length === 0) {
    return res.status(400).json({ error: 'Select at least one station to start an examination.' });
  }
  const id = `exam-${crypto.randomUUID().slice(0, 10)}`;
  db.prepare(`
    INSERT INTO exam_sessions (id, user_id, mode, title, station_ids_json, minutes_per_station, auto_advance, status, current_index, started_at)
    VALUES (?, ?, 'exam', ?, ?, ?, ?, 'in_progress', 0, ?)
  `).run(id, req.user.id, title, JSON.stringify(station_ids), Number(minutes_per_station) || 7, auto_advance ? 1 : 0, nowIso());
  const exam = db.prepare(`SELECT * FROM exam_sessions WHERE id = ?`).get(id);
  res.status(201).json({ exam: { ...exam, station_ids, auto_advance: Boolean(exam.auto_advance) } });
});

app.get('/api/exams', requireAuth, (req, res) => {
  const rows = db.prepare(`SELECT * FROM exam_sessions WHERE user_id = ? ORDER BY started_at DESC LIMIT 30`).all(req.user.id);
  res.json({
    exams: rows.map((e) => ({ ...e, station_ids: safeJsonParse(e.station_ids_json, []), auto_advance: Boolean(e.auto_advance) }))
  });
});

app.get('/api/exams/:id', requireAuth, (req, res) => {
  const exam = db.prepare(`SELECT * FROM exam_sessions WHERE id = ? AND user_id = ?`).get(req.params.id, req.user.id);
  if (!exam) return res.status(404).json({ error: 'Exam session not found.' });
  const attempts = db.prepare(`SELECT * FROM attempts WHERE exam_session_id = ? AND user_id = ?`).all(exam.id, req.user.id);
  res.json({
    exam: { ...exam, station_ids: safeJsonParse(exam.station_ids_json, []), auto_advance: Boolean(exam.auto_advance) },
    attempts: attempts.map((a) => ({
      ...a,
      responses: safeJsonParse(a.responses_json, {}),
      domain_scores: safeJsonParse(a.domain_scores_json, {}),
      missed_points: safeJsonParse(a.missed_points_json, [])
    }))
  });
});

app.patch('/api/exams/:id', requireAuth, (req, res) => {
  const { status, current_index } = req.body || {};
  const completedAt = status === 'completed' ? nowIso() : null;
  db.prepare(`
    UPDATE exam_sessions SET
      status = COALESCE(?, status),
      current_index = COALESCE(?, current_index),
      completed_at = COALESCE(?, completed_at)
    WHERE id = ? AND user_id = ?
  `).run(status || null, current_index !== undefined ? Number(current_index) : null, completedAt, req.params.id, req.user.id);
  const exam = db.prepare(`SELECT * FROM exam_sessions WHERE id = ?`).get(req.params.id);
  res.json({ exam: { ...exam, station_ids: safeJsonParse(exam.station_ids_json, []), auto_advance: Boolean(exam.auto_advance) } });
});

// ==================== RAPID REVISION ====================
app.get('/api/rapid', requireAuth, (req, res) => {
  const { category } = req.query;
  let rows = db
    .prepare(
      `SELECT rc.*, c.name AS category_name, c.code AS category_code,
              urs.box, urs.seen_count, urs.correct_count, urs.missed_count, urs.last_result, urs.next_review_at
       FROM rapid_cards rc
       JOIN categories c ON c.id = rc.category_id
       LEFT JOIN user_rapid_state urs ON urs.card_id = rc.id AND urs.user_id = ?
       ORDER BY COALESCE(urs.box, 0) ASC, COALESCE(urs.missed_count, 0) DESC, c.sort_order`
    )
    .all(req.user.id);
  if (category && category !== 'all') rows = rows.filter((r) => r.category_id === category);
  res.json({
    cards: rows.map((r) => ({
      ...r,
      key_points: safeJsonParse(r.key_points_json, []),
      box: r.box || 0,
      seen_count: r.seen_count || 0,
      correct_count: r.correct_count || 0,
      missed_count: r.missed_count || 0
    }))
  });
});

app.post('/api/rapid/:cardId/grade', requireAuth, (req, res) => {
  const { result } = req.body || {}; // 'got_it' | 'review' | 'missed'
  const card = db.prepare(`SELECT * FROM rapid_cards WHERE id = ?`).get(req.params.cardId);
  if (!card) return res.status(404).json({ error: 'Card not found.' });
  const existing = db.prepare(`SELECT * FROM user_rapid_state WHERE user_id = ? AND card_id = ?`).get(req.user.id, card.id);
  const prevBox = existing?.box || 0;
  const newBox = result === 'got_it' ? Math.min(5, prevBox + 1) : result === 'review' ? Math.max(0, prevBox) : 0;
  const days = [0.2, 1, 3, 7, 14, 30][newBox];
  const nextReview = new Date(Date.now() + days * 86400 * 1000).toISOString();
  const now = nowIso();

  if (!existing) {
    db.prepare(`
      INSERT INTO user_rapid_state (user_id, card_id, box, seen_count, correct_count, missed_count, last_result, last_reviewed_at, next_review_at)
      VALUES (?, ?, ?, 1, ?, ?, ?, ?, ?)
    `).run(req.user.id, card.id, newBox, result === 'got_it' ? 1 : 0, result === 'missed' ? 1 : 0, result, now, nextReview);
  } else {
    db.prepare(`
      UPDATE user_rapid_state SET
        box = ?, seen_count = seen_count + 1,
        correct_count = correct_count + ?, missed_count = missed_count + ?,
        last_result = ?, last_reviewed_at = ?, next_review_at = ?
      WHERE user_id = ? AND card_id = ?
    `).run(newBox, result === 'got_it' ? 1 : 0, result === 'missed' ? 1 : 0, result, now, nextReview, req.user.id, card.id);
  }
  db.prepare(`INSERT INTO revision_log (id, user_id, station_id, activity_type, score_pct, duration_seconds, activity_date, created_at) VALUES (?, ?, ?, 'rapid', ?, 30, ?, ?)`)
    .run(`log-${crypto.randomUUID().slice(0, 8)}`, req.user.id, card.station_id, result === 'got_it' ? 100 : result === 'review' ? 50 : 0, todayDate(), now);

  res.json({ box: newBox, next_review_at: nextReview });
});

// ==================== EXPORTS & BACKUP ====================
app.get('/api/export/backup', requireAuth, (req, res) => {
  const payload = buildBackupPayload(req.user.id);
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', `attachment; filename="plastic-toacs-backup-${todayDate()}.json"`);
  res.send(JSON.stringify(payload, null, 2));
});

app.post('/api/import/backup', requireAdmin, (req, res) => {
  const { payload, mode = 'merge' } = req.body || {};
  if (!payload || !Array.isArray(payload.stations) || !Array.isArray(payload.categories)) {
    return res.status(400).json({ error: 'Invalid backup JSON file format.' });
  }
  let importedCats = 0;
  let importedStations = 0;
  let importedStates = 0;
  try {
    db.exec('BEGIN');
    if (mode === 'replace') {
      db.prepare(`DELETE FROM attempts WHERE user_id = ?`).run(req.user.id);
      db.prepare(`DELETE FROM user_station_state WHERE user_id = ?`).run(req.user.id);
      db.prepare(`DELETE FROM exam_sessions WHERE user_id = ?`).run(req.user.id);
      db.prepare(`DELETE FROM revision_log WHERE user_id = ?`).run(req.user.id);
    }
    const upsertCat = db.prepare(`INSERT OR IGNORE INTO categories (id, code, name, description, subtopics_json, icon, is_custom, sort_order, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
    for (const c of payload.categories) {
      upsertCat.run(c.id, c.code, c.name, c.description || '', c.subtopics_json || '[]', c.icon || 'folder', c.is_custom ? 1 : 0, c.sort_order || 99, c.created_by || null, c.created_at || nowIso());
      importedCats++;
    }
    const upsertStation = db.prepare(`
      INSERT OR REPLACE INTO stations (
        id, slug, category_id, subtopic, title, patient_age, patient_gender,
        presenting_complaint, scenario, history, exam_findings, vitals_json,
        investigations_text, tasks_json, model_answer_json, references_json,
        provenance, difficulty, estimated_minutes, is_image_based,
        anatomical_region, procedure_name, diagnosis_name, tags_json,
        interactive_tool, created_by, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const s of payload.stations) {
      upsertStation.run(
        s.id, s.slug, s.category_id, s.subtopic || '', s.title, s.patient_age || '', s.patient_gender || '',
        s.presenting_complaint || '', s.scenario, s.history || '', s.exam_findings || '', s.vitals_json || '{}',
        s.investigations_text || '', s.tasks_json || '[]', s.model_answer_json || '{}', s.references_json || '[]',
        s.provenance || 'AI-Generated Practice Case', s.difficulty || 'Core FCPS', s.estimated_minutes || 7,
        s.is_image_based ? 1 : 0, s.anatomical_region || '', s.procedure_name || '', s.diagnosis_name || '',
        s.tags_json || '[]', s.interactive_tool || '', s.created_by || null, s.created_at || nowIso(), nowIso()
      );
      importedStations++;
    }
    if (Array.isArray(payload.user_station_state)) {
      const upState = db.prepare(`INSERT OR REPLACE INTO user_station_state (user_id, station_id, is_favourite, personal_notes, completed_count, incorrect_count, repeated_mistake_count, rapid_box, last_score_pct, best_score_pct, last_attempted_at, next_review_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
      for (const st of payload.user_station_state) {
        upState.run(req.user.id, st.station_id, st.is_favourite ? 1 : 0, st.personal_notes || '', st.completed_count || 0, st.incorrect_count || 0, st.repeated_mistake_count || 0, st.rapid_box || 0, st.last_score_pct ?? null, st.best_score_pct ?? null, st.last_attempted_at ?? null, st.next_review_at ?? null);
        importedStates++;
      }
    }
    db.exec('COMMIT');
    res.json({ ok: true, imported: { categories: importedCats, stations: importedStations, states: importedStates } });
  } catch (err) {
    db.exec('ROLLBACK');
    res.status(500).json({ error: `Restore failed: ${err.message}` });
  }
});

app.get('/api/export/excel', requireAuth, async (req, res) => {
  try {
    await generateExcelExport(res, req.user.id);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/export/pdf/station/:id', requireAuth, (req, res) => {
  const station = db.prepare(`SELECT * FROM stations WHERE id = ? OR slug = ?`).get(req.params.id, req.params.id);
  if (!station) return res.status(404).json({ error: 'Station not found.' });
  const cat = db.prepare(`SELECT * FROM categories WHERE id = ?`).get(station.category_id);
  const state = db.prepare(`SELECT personal_notes FROM user_station_state WHERE user_id = ? AND station_id = ?`).get(req.user.id, station.id);
  generateStationPdf(res, station, cat, state?.personal_notes || '');
});

app.get('/api/export/pdf/exam/:id', requireAuth, (req, res) => {
  const exam = db.prepare(`SELECT * FROM exam_sessions WHERE id = ? AND user_id = ?`).get(req.params.id, req.user.id);
  if (!exam) return res.status(404).json({ error: 'Exam session not found.' });
  const attempts = db.prepare(`SELECT * FROM attempts WHERE exam_session_id = ? AND user_id = ?`).all(exam.id, req.user.id);
  const stations = db.prepare(`SELECT id, title FROM stations`).all();
  const stationMap = Object.fromEntries(stations.map((s) => [s.id, s]));
  generateExamPdf(res, exam, attempts, stationMap);
});

app.get('/api/export/pdf/report', requireAuth, (req, res) => {
  const dash = computeDashboard(req.user.id);
  generateProgressReportPdf(res, req.user, dash);
});

// ==================== STATIC ASSETS & SPA ====================
app.use('/diagrams', express.static(path.join(PUBLIC_DIR, 'diagrams')));
app.use('/icons', express.static(path.join(PUBLIC_DIR, 'icons')));
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

// Global error handler
app.use((err, _req, res, _next) => {
  console.error('[API Error]', err);
  res.status(400).json({ error: err.message || 'Unexpected server error.' });
});

const PORT = Number(process.env.PORT) || 3001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Plastic Surgery TOACS server listening on http://localhost:${PORT}`);
});
