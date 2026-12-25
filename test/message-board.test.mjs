import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MESSAGE_MAX_CHARS,
  MESSAGE_AUTHOR_MAX_CHARS,
  MESSAGE_DEFAULT_VISIBLE,
  ANNOUNCEMENT_MAX_AGE_MS,
  MESSAGE_REACTIONS,
  isValidReactionKey,
  normalizeReactions,
  reactionToken,
  formatMessageCountLabel,
  formatAnnouncementCountLabel,
  filterVisibleAnnouncements,
  validateMessageInput,
  sortMessages,
  escapeHtml,
  isSafeMessageHref,
  formatMessageBodyHtml,
  formatShortRelativeTime
} from '../message-board.js';

test('validateMessageInput trims valid input and rejects empty or oversized messages', () => {
  const clean = validateMessageInput({
    message: '  Bringing extra arrows tonight!  ',
    author: '  Weijia Li  '
  });
  assert.deepEqual(clean, {
    message: 'Bringing extra arrows tonight!',
    author: 'Weijia Li'
  });

  assert.throws(() => validateMessageInput({ message: '   ' }), /enter a message/i);
  assert.throws(
    () => validateMessageInput({ message: 'a'.repeat(MESSAGE_MAX_CHARS + 1) }),
    new RegExp(`${MESSAGE_MAX_CHARS}`)
  );

  const longAuthor = validateMessageInput({
    message: 'See everyone at 6pm',
    author: 'x'.repeat(MESSAGE_AUTHOR_MAX_CHARS + 15)
  });
  assert.equal(longAuthor.author.length, MESSAGE_AUTHOR_MAX_CHARS);

  const anon = validateMessageInput({ message: 'Anonymous hello' });
  assert.equal(anon.author, '');
});

test('sortMessages orders pinned posts first, then newest first', () => {
  const items = [
    { id: '1', pinned: false, created_at: '2026-12-08T10:00:00Z' },
    { id: '2', pinned: false, created_at: '2026-12-10T10:00:00Z' },
    { id: '3', pinned: true, created_at: '2026-12-07T10:00:00Z' },
    { id: '4', pinned: true, created_at: '2026-12-09T10:00:00Z' }
  ];
  assert.deepEqual(sortMessages(items).map(i => i.id), ['4', '3', '2', '1']);
  assert.deepEqual(sortMessages(null), []);
});

test('escapeHtml and formatMessageBodyHtml neutralize HTML and preserve newlines', () => {
  assert.equal(
    escapeHtml('<script>"a" & \'b\'</script>'),
    '&lt;script&gt;&quot;a&quot; &amp; &#39;b&#39;&lt;/script&gt;'
  );
  assert.equal(
    formatMessageBodyHtml('Line 1\n<b>Line 2</b>\r\nLine 3'),
    'Line 1<br>&lt;b&gt;Line 2&lt;/b&gt;<br>Line 3'
  );
});

test('formatMessageCountLabel handles singular and plural counts', () => {
  assert.equal(formatMessageCountLabel(0), '0 messages');
  assert.equal(formatMessageCountLabel(1), '1 message');
  assert.equal(formatMessageCountLabel(5), '5 messages');
});

test('formatShortRelativeTime formats recent and older timestamps', () => {
  const now = Date.parse('2026-12-10T12:00:00Z');
  assert.equal(formatShortRelativeTime('2026-12-10T11:59:10Z', now), 'just now');
  assert.equal(formatShortRelativeTime('2026-12-10T11:40:00Z', now), '20m ago');
  assert.equal(formatShortRelativeTime('2026-12-10T08:00:00Z', now), '4h ago');
  assert.equal(formatShortRelativeTime('2026-12-07T12:00:00Z', now), '3d ago');
  assert.equal(formatShortRelativeTime('', now), '');
});

test('reaction helpers validate keys, normalize counts, and build stable tokens', () => {
  assert.equal(MESSAGE_REACTIONS.length, 5);
  assert.equal(isValidReactionKey('target'), true);
  assert.equal(isValidReactionKey('thumbs_up'), true);
  assert.equal(isValidReactionKey('unknown_emoji'), false);
  assert.equal(isValidReactionKey(''), false);

  assert.deepEqual(
    normalizeReactions({ thumbs_up: 2, target: 1.9, laugh: 0, heart: -3, unknown: 5 }),
    { thumbs_up: 2, target: 1 }
  );
  assert.deepEqual(normalizeReactions(null), {});
  assert.equal(reactionToken('msg_1', 'fire'), 'msg_1::fire');
});

test('isSafeMessageHref and formatMessageBodyHtml render safe links and block unsafe schemes', () => {
  assert.equal(isSafeMessageHref('target-guide.html'), true);
  assert.equal(isSafeMessageHref('scoring.html?mode=private#target-guide'), true);
  assert.equal(isSafeMessageHref('#section-1'), true);
  assert.equal(isSafeMessageHref('https://example.com/guide'), true);
  assert.equal(isSafeMessageHref('javascript:alert(1)'), false);
  assert.equal(isSafeMessageHref('data:text/html,hi'), false);
  assert.equal(isSafeMessageHref('//evil.com/phish'), false);
  assert.equal(isSafeMessageHref('../secret.html'), false);

  const relHtml = formatMessageBodyHtml('Read [Target Guide](target-guide.html) now');
  assert.equal(
    relHtml,
    'Read <a href="target-guide.html" class="font-bold text-amber-400 hover:underline">Target Guide</a> now'
  );

  const extHtml = formatMessageBodyHtml('Visit [Site](https://example.com)');
  assert.equal(
    extHtml,
    'Visit <a href="https://example.com" target="_blank" rel="noopener noreferrer" class="font-bold text-amber-400 hover:underline">Site</a>'
  );

  const xssHtml = formatMessageBodyHtml('Bad [click](javascript:alert(1)) & [<img src=x>](target-guide.html)');
  assert.equal(
    xssHtml,
    'Bad [click](javascript:alert(1)) &amp; <a href="target-guide.html" class="font-bold text-amber-400 hover:underline">&lt;img src=x&gt;</a>'
  );
});

test('announcements default to 2 visible and hide unpinned posts older than 7 days', () => {
  assert.equal(MESSAGE_DEFAULT_VISIBLE, 2);
  assert.equal(ANNOUNCEMENT_MAX_AGE_MS, 7 * 24 * 60 * 60 * 1000);
  assert.equal(formatAnnouncementCountLabel(1), '1 announcement');
  assert.equal(formatAnnouncementCountLabel(4), '4 announcements');

  const now = Date.parse('2026-12-24T12:00:00Z');
  const items = [
    { id: 'recent', pinned: false, created_at: '2026-12-22T12:00:00Z' },
    { id: 'exact7d', pinned: false, created_at: '2026-12-17T12:00:00Z' },
    { id: 'expired', pinned: false, created_at: '2026-12-17T11:59:59Z' },
    { id: 'oldPinned', pinned: true, created_at: '2026-11-01T00:00:00Z' },
    { id: 'badDate', pinned: false, created_at: '' }
  ];

  assert.deepEqual(
    filterVisibleAnnouncements(items, now).map(i => i.id),
    ['recent', 'exact7d', 'oldPinned']
  );
  assert.deepEqual(filterVisibleAnnouncements(null, now), []);
});



