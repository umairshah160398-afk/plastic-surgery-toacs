import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(__dirname, 'data');
export const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
export const DB_PATH = path.join(DATA_DIR, 'toacs.db');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

export const db = new DatabaseSync(DB_PATH);

db.exec(`PRAGMA journal_mode = WAL;`);
db.exec(`PRAGMA foreign_keys = ON;`);

export function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'trainee',
      hospital TEXT DEFAULT '',
      exam_session TEXT DEFAULT '',
      password_hash TEXT NOT NULL,
      theme TEXT NOT NULL DEFAULT 'light',
      daily_goal INTEGER NOT NULL DEFAULT 3,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT DEFAULT '',
      subtopics_json TEXT NOT NULL DEFAULT '[]',
      icon TEXT DEFAULT 'folder',
      is_custom INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 100,
      created_by TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS stations (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      category_id TEXT NOT NULL,
      subtopic TEXT NOT NULL DEFAULT '',
      title TEXT NOT NULL,
      patient_age TEXT DEFAULT '',
      patient_gender TEXT DEFAULT '',
      presenting_complaint TEXT DEFAULT '',
      scenario TEXT NOT NULL,
      history TEXT DEFAULT '',
      exam_findings TEXT DEFAULT '',
      vitals_json TEXT DEFAULT '{}',
      investigations_text TEXT DEFAULT '',
      tasks_json TEXT NOT NULL DEFAULT '[]',
      model_answer_json TEXT NOT NULL DEFAULT '{}',
      references_json TEXT NOT NULL DEFAULT '[]',
      provenance TEXT NOT NULL DEFAULT 'AI-Generated Practice Case',
      difficulty TEXT NOT NULL DEFAULT 'Core FCPS',
      estimated_minutes INTEGER NOT NULL DEFAULT 7,
      is_image_based INTEGER NOT NULL DEFAULT 0,
      anatomical_region TEXT DEFAULT '',
      procedure_name TEXT DEFAULT '',
      diagnosis_name TEXT DEFAULT '',
      tags_json TEXT NOT NULL DEFAULT '[]',
      interactive_tool TEXT DEFAULT '',
      created_by TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE RESTRICT
    );

    CREATE TABLE IF NOT EXISTS station_media (
      id TEXT PRIMARY KEY,
      station_id TEXT NOT NULL,
      media_type TEXT NOT NULL,
      title TEXT NOT NULL,
      caption TEXT DEFAULT '',
      source_label TEXT DEFAULT '',
      is_illustrative INTEGER NOT NULL DEFAULT 1,
      file_path TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      original_name TEXT DEFAULT '',
      size_bytes INTEGER DEFAULT 0,
      uploaded_by TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (station_id) REFERENCES stations(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS rubrics (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT DEFAULT '',
      criteria_json TEXT NOT NULL,
      is_default INTEGER NOT NULL DEFAULT 0,
      created_by TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS exam_sessions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      mode TEXT NOT NULL DEFAULT 'exam',
      title TEXT NOT NULL,
      station_ids_json TEXT NOT NULL,
      minutes_per_station INTEGER NOT NULL DEFAULT 7,
      auto_advance INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'in_progress',
      current_index INTEGER NOT NULL DEFAULT 0,
      started_at TEXT NOT NULL,
      completed_at TEXT,
      total_score REAL DEFAULT 0,
      total_possible REAL DEFAULT 0,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS attempts (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      station_id TEXT NOT NULL,
      exam_session_id TEXT,
      rubric_id TEXT,
      mode TEXT NOT NULL DEFAULT 'learning',
      responses_json TEXT NOT NULL DEFAULT '{}',
      domain_scores_json TEXT NOT NULL DEFAULT '{}',
      missed_points_json TEXT NOT NULL DEFAULT '[]',
      incorrect_notes TEXT DEFAULT '',
      improvement_areas TEXT DEFAULT '',
      marks_obtained REAL NOT NULL DEFAULT 0,
      total_marks REAL NOT NULL DEFAULT 20,
      percentage REAL NOT NULL DEFAULT 0,
      duration_seconds INTEGER NOT NULL DEFAULT 0,
      completed_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (station_id) REFERENCES stations(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS user_station_state (
      user_id TEXT NOT NULL,
      station_id TEXT NOT NULL,
      is_favourite INTEGER NOT NULL DEFAULT 0,
      personal_notes TEXT DEFAULT '',
      completed_count INTEGER NOT NULL DEFAULT 0,
      incorrect_count INTEGER NOT NULL DEFAULT 0,
      repeated_mistake_count INTEGER NOT NULL DEFAULT 0,
      rapid_box INTEGER NOT NULL DEFAULT 0,
      last_score_pct REAL,
      best_score_pct REAL,
      last_attempted_at TEXT,
      next_review_at TEXT,
      PRIMARY KEY (user_id, station_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (station_id) REFERENCES stations(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS rapid_cards (
      id TEXT PRIMARY KEY,
      station_id TEXT,
      category_id TEXT NOT NULL,
      card_type TEXT NOT NULL,
      prompt TEXT NOT NULL,
      answer TEXT NOT NULL,
      key_points_json TEXT NOT NULL DEFAULT '[]',
      reference_note TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      FOREIGN KEY (station_id) REFERENCES stations(id) ON DELETE SET NULL,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS user_rapid_state (
      user_id TEXT NOT NULL,
      card_id TEXT NOT NULL,
      box INTEGER NOT NULL DEFAULT 0,
      seen_count INTEGER NOT NULL DEFAULT 0,
      correct_count INTEGER NOT NULL DEFAULT 0,
      missed_count INTEGER NOT NULL DEFAULT 0,
      last_result TEXT,
      last_reviewed_at TEXT,
      next_review_at TEXT,
      PRIMARY KEY (user_id, card_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (card_id) REFERENCES rapid_cards(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS revision_log (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      station_id TEXT,
      activity_type TEXT NOT NULL,
      score_pct REAL,
      duration_seconds INTEGER NOT NULL DEFAULT 0,
      activity_date TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);
}

export function safeJsonParse(str, fallback) {
  if (str === null || str === undefined) return fallback;
  if (typeof str !== 'string') return str;
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

export function nowIso() {
  return new Date().toISOString();
}

export function todayDate() {
  return new Date().toISOString().slice(0, 10);
}
