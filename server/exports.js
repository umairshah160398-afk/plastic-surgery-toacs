import PDFDocument from 'pdfkit';
import ExcelJS from 'exceljs';
import { db, safeJsonParse, nowIso } from './db.js';

function drawPdfHeader(doc, title, subtitle) {
  doc.rect(0, 0, doc.page.width, 72).fill('#0F766E');
  doc.fillColor('#FFFFFF').fontSize(17).font('Helvetica-Bold').text(title, 44, 20, { width: doc.page.width - 88 });
  doc.fillColor('#CCFBF1').fontSize(9.5).font('Helvetica').text(subtitle, 44, 44, { width: doc.page.width - 88 });
  doc.y = 92;
  doc.fillColor('#0F172A');
}

function pdfSectionTitle(doc, label) {
  if (doc.y > doc.page.height - 90) doc.addPage();
  doc.moveDown(0.7);
  doc.fontSize(11).font('Helvetica-Bold').fillColor('#0F766E').text(label.toUpperCase());
  const lineY = doc.y + 2;
  doc.moveTo(44, lineY).lineTo(doc.page.width - 44, lineY).lineWidth(0.7).strokeColor('#CBD5E1').stroke();
  doc.moveDown(0.4);
  doc.fillColor('#1E293B').fontSize(9.8).font('Helvetica');
}

export function generateStationPdf(res, station, category, userNotes = '') {
  const doc = new PDFDocument({ margin: 44, size: 'A4' });
  const safeName = (station.slug || 'toacs-station').replace(/[^a-z0-9-_]/gi, '_');
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${safeName}.pdf"`);
  doc.pipe(res);

  drawPdfHeader(
    doc,
    station.title,
    `Category: ${category ? `${category.code}. ${category.name}` : 'Plastic Surgery'} · ${station.difficulty} · ${station.provenance}`
  );

  doc.fontSize(9).fillColor('#64748B').text(
    `Patient: ${station.patient_age || '—'} ${station.patient_gender || ''}   |   Subtopic: ${station.subtopic || '—'}   |   Est. Time: ${station.estimated_minutes} min   |   Generated: ${new Date().toISOString().slice(0, 10)}`
  );
  doc.moveDown(0.4);

  pdfSectionTitle(doc, 'Clinical Scenario');
  doc.text(`Presenting Complaint: ${station.presenting_complaint}`, { continued: false });
  doc.moveDown(0.25);
  doc.text(station.scenario);
  if (station.history) {
    doc.moveDown(0.25);
    doc.font('Helvetica-Bold').text('Relevant History: ', { continued: true }).font('Helvetica').text(station.history);
  }
  if (station.exam_findings) {
    doc.moveDown(0.25);
    doc.font('Helvetica-Bold').text('Clinical Examination: ', { continued: true }).font('Helvetica').text(station.exam_findings);
  }
  if (station.investigations_text) {
    doc.moveDown(0.25);
    doc.font('Helvetica-Bold').text('Investigations / Imaging: ', { continued: true }).font('Helvetica').text(station.investigations_text);
  }

  const tasks = safeJsonParse(station.tasks_json, []);
  if (tasks.length) {
    pdfSectionTitle(doc, 'Candidate Tasks');
    tasks.forEach((t, i) => {
      doc.font('Helvetica-Bold').text(`${i + 1}. ${t.question}`, { continued: true });
      doc.font('Helvetica').fillColor('#64748B').text(`  [${t.marks || 2} marks]`);
      doc.fillColor('#1E293B');
    });
  }

  const ma = safeJsonParse(station.model_answer_json, {});
  pdfSectionTitle(doc, 'Model Answer & Examiner Framework');
  const fields = [
    ['Expected Diagnosis', ma.diagnosis],
    ['Important Clinical Findings', Array.isArray(ma.key_findings) ? ma.key_findings.join('\n• ') : ma.key_findings],
    ['Differential Diagnoses', Array.isArray(ma.differentials) ? ma.differentials.join('; ') : ma.differentials],
    ['Relevant Classification', ma.classification],
    ['Investigations', Array.isArray(ma.investigations) ? ma.investigations.join('\n• ') : ma.investigations],
    ['Management Plan', Array.isArray(ma.management) ? ma.management.join('\n• ') : ma.management],
    ['Operative Procedure', ma.procedure],
    ['Step-by-Step Surgical Technique', Array.isArray(ma.operative_steps) ? ma.operative_steps.map((s, idx) => `${idx + 1}. ${s}`).join('\n') : ma.operative_steps],
    ['Relevant Surgical Anatomy', Array.isArray(ma.anatomy) ? ma.anatomy.join('\n• ') : ma.anatomy],
    ['Complications & Management', Array.isArray(ma.complications) ? ma.complications.join('\n• ') : ma.complications],
    ['Examiner Discussion Points', Array.isArray(ma.examiner_points) ? ma.examiner_points.join('\n• ') : ma.examiner_points]
  ];
  for (const [label, val] of fields) {
    if (!val) continue;
    if (doc.y > doc.page.height - 80) doc.addPage();
    doc.font('Helvetica-Bold').fillColor('#0F172A').text(label);
    doc.font('Helvetica').fillColor('#334155').text(String(val));
    doc.moveDown(0.35);
  }

  if (userNotes) {
    pdfSectionTitle(doc, 'Personal Trainee Notes');
    doc.text(userNotes);
  }

  const refs = safeJsonParse(station.references_json, []);
  if (refs.length) {
    pdfSectionTitle(doc, 'References');
    refs.forEach((r) => doc.text(`• ${typeof r === 'string' ? r : r.citation || r.title}`));
  }

  doc.moveDown(1);
  doc.fontSize(8).fillColor('#64748B').text(
    `Disclaimer: ${station.provenance}. Designed for postgraduate FCPS Plastic Surgery preparation. Not an official CPSP examination paper.`,
    { align: 'center' }
  );
  doc.end();
}

export function generateExamPdf(res, exam, attempts, stationMap) {
  const doc = new PDFDocument({ margin: 44, size: 'A4' });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="TOACS-Exam-Report-${exam.id.slice(0, 8)}.pdf"`);
  doc.pipe(res);

  const pct = exam.total_possible > 0 ? Math.round((exam.total_score / exam.total_possible) * 100) : 0;
  drawPdfHeader(
    doc,
    `TOACS Mock Exam Report: ${exam.title}`,
    `Completed: ${(exam.completed_at || nowIso()).slice(0, 10)} · Score: ${exam.total_score}/${exam.total_possible} (${pct}%) · ${attempts.length} Stations`
  );

  pdfSectionTitle(doc, 'Station-by-Station Breakdown');
  attempts.forEach((a, idx) => {
    const st = stationMap[a.station_id];
    if (doc.y > doc.page.height - 130) doc.addPage();
    doc.font('Helvetica-Bold').fontSize(10.5).fillColor('#0F172A').text(
      `Station ${idx + 1}: ${st ? st.title : a.station_id} — ${a.marks_obtained}/${a.total_marks} (${Math.round(a.percentage)}%)`
    );
    doc.font('Helvetica').fontSize(9).fillColor('#475569').text(
      `Duration: ${Math.round((a.duration_seconds || 0) / 60)}m ${(a.duration_seconds || 0) % 60}s`
    );
    const missed = safeJsonParse(a.missed_points_json, []);
    if (missed.length) {
      doc.fillColor('#9F1239').text(`Missed Key Points: ${missed.join('; ')}`);
    }
    if (a.improvement_areas) {
      doc.fillColor('#334155').text(`Improvement Areas: ${a.improvement_areas}`);
    }
    doc.moveDown(0.5);
  });

  doc.end();
}

export function generateProgressReportPdf(res, user, dashboard) {
  const doc = new PDFDocument({ margin: 44, size: 'A4' });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="TOACS-Progress-Report.pdf"`);
  doc.pipe(res);

  drawPdfHeader(
    doc,
    'FCPS Plastic Surgery TOACS — Performance Report',
    `Candidate: ${user.name} (${user.email}) · Hospital: ${user.hospital || 'Not specified'} · Date: ${new Date().toISOString().slice(0, 10)}`
  );

  pdfSectionTitle(doc, 'Executive Summary');
  doc.text(`Total Available Cases: ${dashboard.summary.totalCases}`);
  doc.text(`Cases Completed: ${dashboard.summary.completedCases}`);
  doc.text(`Cases Remaining: ${dashboard.summary.remainingCases}`);
  doc.text(`Favourite Cases: ${dashboard.summary.favouriteCases}`);
  doc.text(`Overall Average Score: ${dashboard.summary.overallScore}%`);
  doc.text(`Total Recorded Attempts: ${dashboard.summary.totalAttempts}`);

  pdfSectionTitle(doc, 'Performance by Subspecialty');
  dashboard.categoryPerformance.forEach((c) => {
    doc.font('Helvetica-Bold').text(`${c.code}. ${c.name}: `, { continued: true });
    doc.font('Helvetica').text(`${c.completed}/${c.total} completed · Avg ${c.avgScore !== null ? `${c.avgScore}%` : 'No attempts yet'}`);
  });

  if (dashboard.weakTopics.length) {
    pdfSectionTitle(doc, 'Weak Topics & Priority Revision');
    dashboard.weakTopics.forEach((w) => {
      doc.text(`• ${w.title} (${w.categoryName}) — Last Score: ${w.lastScore ?? 'N/A'}% · Mistakes: ${w.incorrectCount}`);
    });
  }

  doc.end();
}

export async function generateExcelExport(res, userId) {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'Plastic Surgery TOACS';
  workbook.created = new Date();

  const stationsSheet = workbook.addWorksheet('TOACS Stations');
  stationsSheet.columns = [
    { header: 'Category', key: 'category', width: 24 },
    { header: 'Subtopic', key: 'subtopic', width: 24 },
    { header: 'Title', key: 'title', width: 42 },
    { header: 'Diagnosis', key: 'diagnosis', width: 28 },
    { header: 'Difficulty', key: 'difficulty', width: 15 },
    { header: 'Image-Based', key: 'imageBased', width: 12 },
    { header: 'Provenance', key: 'provenance', width: 28 },
    { header: 'Completed', key: 'completed', width: 11 },
    { header: 'Last Score %', key: 'lastScore', width: 13 },
    { header: 'Favourite', key: 'favourite', width: 10 },
    { header: 'Personal Notes', key: 'notes', width: 38 }
  ];
  stationsSheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  stationsSheet.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0F766E' } };

  const rows = db
    .prepare(
      `SELECT s.*, c.name AS category_name, c.code AS category_code,
              ust.is_favourite, ust.completed_count, ust.last_score_pct, ust.personal_notes
       FROM stations s
       JOIN categories c ON c.id = s.category_id
       LEFT JOIN user_station_state ust ON ust.station_id = s.id AND ust.user_id = ?
       ORDER BY c.sort_order, s.title`
    )
    .all(userId);

  rows.forEach((r) => {
    stationsSheet.addRow({
      category: `${r.category_code}. ${r.category_name}`,
      subtopic: r.subtopic,
      title: r.title,
      diagnosis: r.diagnosis_name,
      difficulty: r.difficulty,
      imageBased: r.is_image_based ? 'Yes' : 'No',
      provenance: r.provenance,
      completed: r.completed_count || 0,
      lastScore: r.last_score_pct !== null && r.last_score_pct !== undefined ? Math.round(r.last_score_pct) : '',
      favourite: r.is_favourite ? 'Yes' : 'No',
      notes: r.personal_notes || ''
    });
  });

  const attemptsSheet = workbook.addWorksheet('Attempt History');
  attemptsSheet.columns = [
    { header: 'Date', key: 'date', width: 19 },
    { header: 'Mode', key: 'mode', width: 12 },
    { header: 'Station', key: 'station', width: 42 },
    { header: 'Marks Obtained', key: 'obtained', width: 15 },
    { header: 'Total Marks', key: 'total', width: 13 },
    { header: 'Percentage %', key: 'pct', width: 13 },
    { header: 'Duration (s)', key: 'duration', width: 13 },
    { header: 'Missed Points', key: 'missed', width: 38 }
  ];
  attemptsSheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  attemptsSheet.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0F172A' } };

  const attemptRows = db
    .prepare(
      `SELECT a.*, s.title AS station_title
       FROM attempts a JOIN stations s ON s.id = a.station_id
       WHERE a.user_id = ?
       ORDER BY a.completed_at DESC`
    )
    .all(userId);

  attemptRows.forEach((a) => {
    attemptsSheet.addRow({
      date: (a.completed_at || '').slice(0, 19).replace('T', ' '),
      mode: a.mode,
      station: a.station_title,
      obtained: a.marks_obtained,
      total: a.total_marks,
      pct: Math.round(a.percentage),
      duration: a.duration_seconds,
      missed: safeJsonParse(a.missed_points_json, []).join('; ')
    });
  });

  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', 'attachment; filename="Plastic-Surgery-TOACS-Export.xlsx"');
  await workbook.xlsx.write(res);
  res.end();
}

export function buildBackupPayload(userId) {
  return {
    app: 'Plastic Surgery TOACS – FCPS Preparation',
    schemaVersion: 1,
    exportedAt: nowIso(),
    categories: db.prepare(`SELECT * FROM categories ORDER BY sort_order, name`).all(),
    stations: db.prepare(`SELECT * FROM stations ORDER BY created_at`).all(),
    station_media: db.prepare(`SELECT * FROM station_media`).all(),
    rubrics: db.prepare(`SELECT * FROM rubrics`).all(),
    rapid_cards: db.prepare(`SELECT * FROM rapid_cards`).all(),
    user_station_state: db.prepare(`SELECT * FROM user_station_state WHERE user_id = ?`).all(userId),
    attempts: db.prepare(`SELECT * FROM attempts WHERE user_id = ?`).all(userId),
    exam_sessions: db.prepare(`SELECT * FROM exam_sessions WHERE user_id = ?`).all(userId),
    revision_log: db.prepare(`SELECT * FROM revision_log WHERE user_id = ?`).all(userId)
  };
}
