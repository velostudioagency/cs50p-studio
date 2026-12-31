import fs from 'node:fs';
import path from 'node:path';
import { randomInt } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.resolve(__dirname, '..', 'data');

export const DB_PATH = process.env.DB_PATH
  ? path.resolve(process.env.DB_PATH)
  : path.join(DATA_DIR, 'cs50p-studio.sqlite');

fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new DatabaseSync(DB_PATH);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA busy_timeout = 5000;
  CREATE TABLE IF NOT EXISTS progress (
    code TEXT PRIMARY KEY,
    data TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_progress_updated_at ON progress(updated_at);
`);

const CODE_ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const CODE_LENGTH = 12;
const MAX_SNAPSHOT_BYTES = 3_500_000;

export interface SavedTab {
  id: string;
  kind: 'lesson' | 'problem' | 'file';
  lessonId?: string;
  problemId?: string;
  path?: string;
}

export interface ProgressSnapshot {
  files?: Record<string, string>;
  completedLessons?: string[];
  solvedProblems?: string[];
  quizAnswers?: Record<string, number>;
  theme?: 'midnight' | 'harvard';
  tabs?: SavedTab[];
  activeTabId?: string | null;
  splitTabId?: string | null;
  selectedWeekId?: string;
  activity?: 'explorer' | 'learn' | 'problems' | 'shorts';
  sidebarOpen?: boolean;
  panelOpen?: boolean;
}

export interface ProgressRecord {
  code: string;
  data: ProgressSnapshot;
  createdAt: string;
  updatedAt: string;
}

export function generateRecoveryCode(): string {
  let code = '';
  for (let index = 0; index < CODE_LENGTH; index += 1) {
    code += CODE_ALPHABET[randomInt(0, CODE_ALPHABET.length)];
  }
  return code;
}

export function normalizeRecoveryCode(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  const code = input.toUpperCase().replace(/[^0-9A-Z]/g, '');
  if (code.length !== CODE_LENGTH) return null;
  for (const character of code) {
    if (!CODE_ALPHABET.includes(character)) return null;
  }
  return code;
}

export function sanitizeSnapshot(input: unknown): ProgressSnapshot | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const source = input as Record<string, unknown>;
  const snapshot: ProgressSnapshot = {};

  if (source.files && typeof source.files === 'object' && !Array.isArray(source.files)) {
    const files: Record<string, string> = {};
    for (const [filePath, content] of Object.entries(source.files as Record<string, unknown>)) {
      if (typeof content === 'string' && filePath.length > 0 && filePath.length <= 500) {
        files[filePath] = content;
      }
    }
    snapshot.files = files;
  }

  if (Array.isArray(source.completedLessons)) {
    snapshot.completedLessons = source.completedLessons
      .filter((item): item is string => typeof item === 'string')
      .slice(0, 500);
  }

  if (Array.isArray(source.solvedProblems)) {
    snapshot.solvedProblems = source.solvedProblems
      .filter((item): item is string => typeof item === 'string')
      .slice(0, 500);
  }

  if (source.quizAnswers && typeof source.quizAnswers === 'object' && !Array.isArray(source.quizAnswers)) {
    const answers: Record<string, number> = {};
    for (const [key, value] of Object.entries(source.quizAnswers as Record<string, unknown>)) {
      if (typeof value === 'number' && Number.isFinite(value)) answers[key] = value;
    }
    snapshot.quizAnswers = answers;
  }

  if (source.theme === 'midnight' || source.theme === 'harvard') {
    snapshot.theme = source.theme;
  }

  if (Array.isArray(source.tabs)) {
    const tabs: SavedTab[] = [];
    for (const item of source.tabs) {
      if (!item || typeof item !== 'object') continue;
      const candidate = item as Record<string, unknown>;
      if (candidate.kind === 'lesson' && typeof candidate.lessonId === 'string') {
        tabs.push({
          id: `lesson:${candidate.lessonId}`,
          kind: 'lesson',
          lessonId: candidate.lessonId,
        });
      } else if (candidate.kind === 'problem' && typeof candidate.problemId === 'string') {
        tabs.push({
          id: `problem:${candidate.problemId}`,
          kind: 'problem',
          problemId: candidate.problemId,
        });
      } else if (candidate.kind === 'file' && typeof candidate.path === 'string' && candidate.path.length <= 500) {
        tabs.push({ id: `file:${candidate.path}`, kind: 'file', path: candidate.path });
      }
      if (tabs.length >= 30) break;
    }
    snapshot.tabs = tabs;
  }

  if (source.activeTabId === null || typeof source.activeTabId === 'string') {
    snapshot.activeTabId = source.activeTabId;
  }
  if (source.splitTabId === null || typeof source.splitTabId === 'string') {
    snapshot.splitTabId = source.splitTabId;
  }
  if (typeof source.selectedWeekId === 'string' && /^week\d$/.test(source.selectedWeekId)) {
    snapshot.selectedWeekId = source.selectedWeekId;
  }
  if (
    source.activity === 'explorer' ||
    source.activity === 'learn' ||
    source.activity === 'problems' ||
    source.activity === 'shorts'
  ) {
    snapshot.activity = source.activity;
  }
  if (typeof source.sidebarOpen === 'boolean') snapshot.sidebarOpen = source.sidebarOpen;
  if (typeof source.panelOpen === 'boolean') snapshot.panelOpen = source.panelOpen;

  if (Buffer.byteLength(JSON.stringify(snapshot), 'utf8') > MAX_SNAPSHOT_BYTES) {
    return null;
  }
  return snapshot;
}

function rowToRecord(row: Record<string, unknown>): ProgressRecord {
  let data: ProgressSnapshot = {};
  try {
    const parsed = JSON.parse(String(row.data ?? '{}')) as unknown;
    data = sanitizeSnapshot(parsed) ?? {};
  } catch {
    data = {};
  }
  return {
    code: String(row.code),
    data,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

export function getProgress(rawCode: string): ProgressRecord | null {
  const code = normalizeRecoveryCode(rawCode);
  if (!code) return null;
  const row = db
    .prepare('SELECT code, data, created_at, updated_at FROM progress WHERE code = ?')
    .get(code) as Record<string, unknown> | undefined;
  return row ? rowToRecord(row) : null;
}

export function createProgress(data: ProgressSnapshot): ProgressRecord {
  const now = new Date().toISOString();
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const code = generateRecoveryCode();
    const existing = db.prepare('SELECT 1 FROM progress WHERE code = ?').get(code);
    if (existing) continue;
    db.prepare(
      'INSERT INTO progress (code, data, created_at, updated_at) VALUES (?, ?, ?, ?)',
    ).run(code, JSON.stringify(data), now, now);
    return { code, data, createdAt: now, updatedAt: now };
  }
  throw new Error('Could not allocate a recovery code.');
}

export function closeDatabase(): void {
  db.close();
}

export function saveProgress(rawCode: string, data: ProgressSnapshot): ProgressRecord | null {
  const code = normalizeRecoveryCode(rawCode);
  if (!code) return null;
  const now = new Date().toISOString();
  const existing = getProgress(code);
  if (existing) {
    db.prepare('UPDATE progress SET data = ?, updated_at = ? WHERE code = ?').run(
      JSON.stringify(data),
      now,
      code,
    );
    return { ...existing, data, updatedAt: now };
  }
  db.prepare(
    'INSERT INTO progress (code, data, created_at, updated_at) VALUES (?, ?, ?, ?)',
  ).run(code, JSON.stringify(data), now, now);
  return { code, data, createdAt: now, updatedAt: now };
}
