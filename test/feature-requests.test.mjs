import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FEATURE_MAX_CHARS,
  FEATURE_AUTHOR_MAX_CHARS,
  formatIdeaCountLabel,
  normalizeFeatureCategory,
  validateFeatureRequestInput,
  isShippedStatus,
  sortFeatureRequests,
  escapeHtml,
  formatShortRelativeTime
} from '../feature-requests.js';

test('normalizeFeatureCategory matches case-insensitively and falls back to Idea', () => {
  assert.equal(normalizeFeatureCategory('scoring'), 'Scoring');
  assert.equal(normalizeFeatureCategory('PRIVATE HUB'), 'Private Hub');
  assert.equal(normalizeFeatureCategory('bug'), 'Bug');
  assert.equal(normalizeFeatureCategory('unknown'), 'Idea');
  assert.equal(normalizeFeatureCategory(''), 'Idea');
});

test('validateFeatureRequestInput trims valid input and rejects empty or oversized messages', () => {
  const clean = validateFeatureRequestInput({
    message: '  Add personal best badge  ',
    category: 'scoring',
    author: '  Sam  '
  });
  assert.deepEqual(clean, {
    message: 'Add personal best badge',
    category: 'Scoring',
    author: 'Sam'
  });

  assert.throws(() => validateFeatureRequestInput({ message: '   ' }), /describe your idea/i);
  assert.throws(
    () => validateFeatureRequestInput({ message: 'a'.repeat(FEATURE_MAX_CHARS + 1) }),
    new RegExp(`${FEATURE_MAX_CHARS}`)
  );

  const longAuthor = validateFeatureRequestInput({
    message: 'Valid',
    author: 'x'.repeat(FEATURE_AUTHOR_MAX_CHARS + 20)
  });
  assert.equal(longAuthor.author.length, FEATURE_AUTHOR_MAX_CHARS);
});

test('sortFeatureRequests orders planned/open before done, then votes desc, then newest first', () => {
  const items = [
    { id: '1', status: 'done', votes: 20, created_at: '2026-12-06T10:00:00Z' },
    { id: '2', status: 'open', votes: 3, created_at: '2026-12-05T10:00:00Z' },
    { id: '3', status: 'open', votes: 3, created_at: '2026-12-06T12:00:00Z' },
    { id: '4', status: 'open', votes: 8, created_at: '2026-12-04T10:00:00Z' },
    { id: '5', status: 'planned', votes: 2, created_at: '2026-12-01T10:00:00Z' }
  ];
  assert.deepEqual(sortFeatureRequests(items).map(i => i.id), ['5', '4', '3', '2', '1']);
});

test('escapeHtml neutralizes HTML special characters', () => {
  assert.equal(escapeHtml('<script>"a" & \'b\'</script>'), '&lt;script&gt;&quot;a&quot; &amp; &#39;b&#39;&lt;/script&gt;');
});

test('formatShortRelativeTime handles recent and older timestamps', () => {
  const now = Date.parse('2026-12-06T12:00:00Z');
  assert.equal(formatShortRelativeTime('2026-12-06T11:59:30Z', now), 'just now');
  assert.equal(formatShortRelativeTime('2026-12-06T11:30:00Z', now), '30m ago');
  assert.equal(formatShortRelativeTime('2026-12-06T09:00:00Z', now), '3h ago');
  assert.equal(formatShortRelativeTime('2026-12-04T12:00:00Z', now), '2d ago');
  assert.equal(formatShortRelativeTime('', now), '');
});

test('formatIdeaCountLabel handles singular and plural counts', () => {
  assert.equal(formatIdeaCountLabel(1), '1 idea');
  assert.equal(formatIdeaCountLabel(3), '3 ideas');
  assert.equal(formatIdeaCountLabel(0), '0 ideas');
});

test('isShippedStatus identifies shipped and done items', () => {
  assert.equal(isShippedStatus('shipped'), true);
  assert.equal(isShippedStatus('done'), true);
  assert.equal(isShippedStatus('open'), false);
  assert.equal(isShippedStatus('planned'), false);
  assert.equal(isShippedStatus(''), false);
});
