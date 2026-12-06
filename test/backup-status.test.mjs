import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyBackupStatus, formatRelativeTime } from '../backup-status.js';

test('classifyBackupStatus returns healthy for recent backup with no shrink', () => {
  const now = Date.parse('2026-12-06T12:00:00.000Z');
  const res = classifyBackupStatus({
    last_backup_at: '2026-12-06T08:00:00.000Z',
    total_documents: 5881,
    shrink_detected: false
  }, now);

  assert.equal(res.state, 'healthy');
  assert.equal(res.relative, '4h ago');
  assert.match(res.tooltip, /5,881/);
});

test('classifyBackupStatus returns stale when backup is older than 36 hours', () => {
  const now = Date.parse('2026-12-08T00:00:00.000Z');
  const res = classifyBackupStatus({
    last_backup_at: '2026-12-06T08:00:00.000Z',
    total_documents: 5881,
    shrink_detected: false
  }, now);

  assert.equal(res.state, 'stale');
  assert.equal(res.relative, '40h ago');
});

test('classifyBackupStatus returns alert when shrink_detected is true', () => {
  const now = Date.parse('2026-12-06T12:00:00.000Z');
  const res = classifyBackupStatus({
    last_backup_at: '2026-12-06T08:00:00.000Z',
    total_documents: 5863,
    shrink_detected: true,
    shrink_summary: ['end_scores: 2722 -> 2704 (-18)']
  }, now);

  assert.equal(res.state, 'alert');
  assert.match(res.note, /end_scores: 2722 -> 2704/);
});

test('classifyBackupStatus handles missing status gracefully', () => {
  const res = classifyBackupStatus(null);
  assert.equal(res.state, 'stale');
  assert.equal(res.relative, 'never');
});

test('formatRelativeTime formats minutes, hours, and days cleanly', () => {
  const now = Date.parse('2026-12-06T12:00:00.000Z');
  assert.equal(formatRelativeTime('2026-12-06T11:59:30.000Z', now), 'just now');
  assert.equal(formatRelativeTime('2026-12-06T11:45:00.000Z', now), '15m ago');
  assert.equal(formatRelativeTime('2026-12-06T06:00:00.000Z', now), '6h ago');
  assert.equal(formatRelativeTime('2026-12-03T12:00:00.000Z', now), '3d ago');
});
