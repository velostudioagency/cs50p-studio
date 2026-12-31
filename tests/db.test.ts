import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cs50p-studio-db-'));
process.env.DB_PATH = path.join(tempDir, 'progress.sqlite');

const db = await import('../server/db');

test('creates, reads, and updates progress records', () => {
  const created = db.createProgress({
    files: { 'hello.py': 'print("hello")' },
    completedLessons: ['w0-hello'],
    solvedProblems: ['indoor'],
    quizAnswers: { 'w0-quiz-1': 1 },
    theme: 'harvard',
  });

  assert.equal(created.code.length, 12);
  assert.equal(created.data.theme, 'harvard');
  assert.equal(created.data.files?.['hello.py'], 'print("hello")');

  const loaded = db.getProgress(created.code);
  assert.ok(loaded);
  assert.deepEqual(loaded.data.completedLessons, ['w0-hello']);
  assert.equal(loaded.data.files?.['hello.py'], 'print("hello")');

  const updated = db.saveProgress(created.code, {
    ...loaded.data,
    theme: 'midnight',
    solvedProblems: ['indoor', 'deep-thought'],
  });
  assert.ok(updated);
  assert.equal(updated.code, created.code);
  assert.equal(updated.data.theme, 'midnight');
  assert.deepEqual(db.getProgress(created.code)?.data.solvedProblems, ['indoor', 'deep-thought']);
});

test('normalizes recovery codes and rejects malformed input', () => {
  const code = db.generateRecoveryCode();
  const formatted = `${code.slice(0, 4)}-${code.slice(4, 8)}-${code.slice(8)}`.toLowerCase();

  assert.equal(db.normalizeRecoveryCode(formatted), code);
  assert.equal(db.normalizeRecoveryCode('not-a-code'), null);
  assert.equal(db.normalizeRecoveryCode(''), null);
  assert.equal(db.getProgress('not-a-code'), null);
  assert.equal(db.getProgress(code), null);
});

test('sanitizes persisted snapshots', () => {
  const snapshot = db.sanitizeSnapshot({
    files: { 'a.py': 'print(1)', invalid: 42 },
    completedLessons: ['w0-hello', 7],
    solvedProblems: 'nope',
    quizAnswers: { q1: 1, q2: 'second' },
    theme: 'neon',
    extra: 'dropped',
  });

  assert.ok(snapshot);
  assert.deepEqual(snapshot.files, { 'a.py': 'print(1)' });
  assert.deepEqual(snapshot.completedLessons, ['w0-hello']);
  assert.equal(snapshot.solvedProblems, undefined);
  assert.deepEqual(snapshot.quizAnswers, { q1: 1 });
  assert.equal(snapshot.theme, undefined);
  assert.equal('extra' in snapshot, false);
  assert.equal(db.sanitizeSnapshot('not-an-object'), null);
});

test.after(() => {
  db.closeDatabase();
  fs.rmSync(tempDir, { recursive: true, force: true });
});
