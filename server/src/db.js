import Database from 'better-sqlite3';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'learnstack.db');

fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new Database(DB_PATH);

db.pragma('journal_mode = WAL');  
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS questions (
    id          TEXT PRIMARY KEY,
    question    TEXT NOT NULL,
    options     TEXT NOT NULL,        -- JSON-Array als TEXT
    correct     INTEGER NOT NULL,     -- Index der richtigen Antwort
    explanation TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS quiz_attempts (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    question_id TEXT NOT NULL REFERENCES questions(id),
    answer      INTEGER NOT NULL,
    correct     INTEGER NOT NULL,     -- 0 oder 1 (SQLite hat keinen Boolean)
    created_at  TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

export default db;