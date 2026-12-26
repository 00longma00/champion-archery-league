// League Message Board UI + validation/sorting helpers.
// Rendered directly under the League Status banner on the RSVP page.

import {
  buildMessageBoardSkeletonHtml,
  readCache,
  writeCache,
  animateReveal
} from './loading-ui.js?v=20261212a';
import { renderAvatarBadgeHtml } from './avatar-themes.js?v=20261226';

export const MESSAGE_MAX_CHARS = 400;
export const MESSAGE_AUTHOR_MAX_CHARS = 60;
export const MESSAGE_DEFAULT_VISIBLE = 2;
export const ANNOUNCEMENT_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
export const MESSAGE_REACTIONS_STORAGE_KEY = 'cal_message_reactions_v1';
export const MESSAGE_REACTIONS = [
  { key: 'thumbs_up', emoji: '👍', label: 'Thumbs up' },
  { key: 'target', emoji: '🎯', label: 'Bullseye' },
  { key: 'laugh', emoji: '😂', label: 'Laugh' },
  { key: 'heart', emoji: '❤️', label: 'Heart' },
  { key: 'fire', emoji: '🔥', label: 'Fire' }
];
const REACTION_KEY_SET = new Set(MESSAGE_REACTIONS.map(r => r.key));

export function isValidReactionKey(key) {
  return REACTION_KEY_SET.has(String(key || '').trim());
}

export function normalizeReactions(raw) {
  const clean = {};
  if (!raw || typeof raw !== 'object') return clean;
  for (const r of MESSAGE_REACTIONS) {
    const n = Math.floor(Number(raw[r.key]) || 0);
    if (n > 0) clean[r.key] = n;
  }
  return clean;
}

export function reactionToken(messageId, reactionKey) {
  return `${String(messageId || '').trim()}::${String(reactionKey || '').trim()}`;
}

function loadReactedTokens() {
  try {
    const raw = localStorage.getItem(MESSAGE_REACTIONS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed.filter(Boolean) : []);
  } catch {
    return new Set();
  }
}

function saveReactedTokens(tokenSet) {
  try {
    localStorage.setItem(MESSAGE_REACTIONS_STORAGE_KEY, JSON.stringify(Array.from(tokenSet)));
  } catch {
    // Ignore storage quota / private-mode restrictions.
  }
}

export function formatMessageCountLabel(count) {
  const n = Math.max(0, Math.floor(Number(count) || 0));
  return `${n} ${n === 1 ? 'message' : 'messages'}`;
}

export function formatAnnouncementCountLabel(count) {
  const n = Math.max(0, Math.floor(Number(count) || 0));
  return `${n} ${n === 1 ? 'announcement' : 'announcements'}`;
}

export function filterVisibleAnnouncements(items, nowMs = Date.now(), maxAgeMs = ANNOUNCEMENT_MAX_AGE_MS) {
  if (!Array.isArray(items)) return [];
  const limitMs = Math.max(0, Number(maxAgeMs) || 0);
  return items.filter(item => {
    if (!item || typeof item !== 'object') return false;
    if (item.pinned) return true;
    const ts = Date.parse(item.created_at || '');
    if (!Number.isFinite(ts)) return false;
    return (nowMs - ts) <= limitMs;
  });
}

export function validateMessageInput({ message, author } = {}) {
  const cleanMsg = String(message || '').trim();
  if (!cleanMsg) {
    throw new Error('Please enter a message before posting.');
  }
  if (cleanMsg.length > MESSAGE_MAX_CHARS) {
    throw new Error(`Please keep messages under ${MESSAGE_MAX_CHARS} characters (currently ${cleanMsg.length}).`);
  }
  const cleanAuthor = String(author || '').trim().slice(0, MESSAGE_AUTHOR_MAX_CHARS);
  return {
    message: cleanMsg,
    author: cleanAuthor
  };
}

export function sortMessages(items) {
  if (!Array.isArray(items)) return [];
  return [...items].sort((a, b) => {
    const pinDiff = (b?.pinned ? 1 : 0) - (a?.pinned ? 1 : 0);
    if (pinDiff !== 0) return pinDiff;
    return String(b?.created_at || '').localeCompare(String(a?.created_at || ''));
  });
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isSafeMessageHref(rawUrl) {
  const url = String(rawUrl || '').trim();
  if (!url) return false;
  // Allow relative page links (e.g. target-guide.html, scoring.html?mode=private#target-guide)
  if (/^[a-zA-Z0-9._/-]+(?:\?[a-zA-Z0-9._=&%-]*)?(?:#[a-zA-Z0-9._-]*)?$/.test(url)) {
    return !url.startsWith('//') && !url.includes('..');
  }
  // Allow hash anchors (#section)
  if (/^#[a-zA-Z0-9._-]+$/.test(url)) return true;
  // Allow explicit https:// or http:// links
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function formatMessageBodyHtml(str) {
  const text = String(str ?? '');
  const linkPattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let out = '';
  let lastIndex = 0;
  let match;

  while ((match = linkPattern.exec(text)) !== null) {
    out += escapeHtml(text.slice(lastIndex, match.index));
    const label = match[1];
    const href = match[2];
    if (isSafeMessageHref(href)) {
      const isExternal = /^https?:\/\//i.test(href);
      const targetAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
      out += `<a href="${escapeHtml(href)}"${targetAttrs} class="font-bold text-amber-400 hover:underline">${escapeHtml(label)}</a>`;
    } else {
      out += escapeHtml(match[0]);
    }
    lastIndex = match.index + match[0].length;
  }

  out += escapeHtml(text.slice(lastIndex));
  return out.replace(/\r?\n/g, '<br>');
}

export function formatShortRelativeTime(isoString, nowMs = Date.now()) {
  if (!isoString) return '';
  const ts = Date.parse(isoString);
  if (!Number.isFinite(ts)) return '';
  const diffMs = Math.max(0, nowMs - ts);
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 2) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 14) return `${days}d ago`;
  return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function initMessageBoard({
  containerId = 'message-board-card',
  actionsSlotId = '',
  fetchMessages,
  postMessage,
  toggleReaction,
  togglePinMessage,
  deleteMessage,
  getDefaultAuthor,
  normalizeAuthor,
  getAvatarForAuthor,
  compactHeader = false,
  onCountChange
} = {}) {
  const container = typeof document !== 'undefined' ? document.getElementById(containerId) : null;
  if (!container) return null;
  const externalActionsSlot = actionsSlotId && typeof document !== 'undefined'
    ? document.getElementById(actionsSlotId)
    : null;

  let cachedMessages = [];
  let hasLoaded = false;
  let composerOpen = false;
  let showAll = false;
  let manageMode = false;
  let submitting = false;
  let openPickerId = null;
  const inFlightIds = new Set();
  const reactingTokens = new Set();
  const reactedTokens = loadReactedTokens();

  const actionsHtml = `
    <button type="button" id="mb-manage-btn" title="Manage" aria-label="Manage announcements"
      class="hidden text-[11px] font-bold px-2 py-1 rounded-lg transition cursor-pointer inline-flex items-center gap-1 border border-slate-700 bg-slate-950 text-slate-400 hover:text-white">
      <i class="fa-solid fa-sliders"></i><span class="hidden sm:inline">Manage</span>
    </button>
    <button type="button" id="mb-toggle-composer" title="Post announcement" aria-label="Post announcement"
      class="text-[11px] font-bold px-2 py-1 rounded-lg transition cursor-pointer inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 shadow-sm">
      <i id="mb-toggle-composer-icon" class="fa-solid fa-plus text-[10px]"></i>
      <span id="mb-toggle-composer-label" class="hidden sm:inline">Post</span>
    </button>
  `;

  if (externalActionsSlot) {
    externalActionsSlot.innerHTML = actionsHtml;
  }

  const inlineHeaderHtml = externalActionsSlot
    ? `<span id="mb-count-badge" class="hidden">0</span>`
    : `
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <div class="flex items-center gap-2 min-w-0">
          ${compactHeader ? '<span id="mb-count-badge" class="hidden">0</span>' : `
            <i class="fa-solid fa-bullhorn text-amber-400"></i>
            <h3 class="text-sm font-extrabold text-white tracking-tight">Announcements</h3>
            <span id="mb-count-badge" class="hidden text-[11px] font-bold bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded-full">0</span>
          `}
        </div>
        <div class="flex items-center gap-1.5">${actionsHtml}</div>
      </div>
    `;

  container.innerHTML = `
    ${inlineHeaderHtml}

    <form id="mb-form" class="hidden ${externalActionsSlot ? 'space-y-2' : 'mt-3 pt-3 border-t border-slate-800/80 space-y-2.5'}">
      <div>
        <div class="flex items-center justify-between mb-1">
          <label for="mb-message" class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">New Announcement</label>
          <span id="mb-char-count" class="text-[11px] font-mono text-slate-500">0 / ${MESSAGE_MAX_CHARS}</span>
        </div>
        <textarea id="mb-message" rows="2" maxlength="${MESSAGE_MAX_CHARS}"
          placeholder="Share a league announcement, schedule change, or reminder..."
          class="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition"></textarea>
      </div>
      <div class="flex gap-2">
        <input id="mb-author" type="text" maxlength="${MESSAGE_AUTHOR_MAX_CHARS}"
          placeholder="Your name (optional)"
          class="flex-1 min-w-0 bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition" />
        <button id="mb-submit" type="submit"
          class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition shadow-sm cursor-pointer shrink-0">
          Post
        </button>
      </div>
      <p id="mb-feedback" class="hidden text-xs font-semibold"></p>
    </form>

    <div id="mb-list" class="${externalActionsSlot ? 'space-y-2' : 'mt-3 space-y-2'}">
      <p class="text-xs text-slate-500 text-center py-2">Loading...</p>
    </div>

    <div id="mb-footer" class="hidden mt-2 pt-1.5 border-t border-slate-800/70 text-center">
      <button type="button" id="mb-toggle-all"
        class="text-xs font-bold text-amber-400 hover:underline cursor-pointer"></button>
    </div>
  `;

  const actionScope = externalActionsSlot || container;
  const countBadgeEl = container.querySelector('#mb-count-badge');
  const manageBtnEl = actionScope.querySelector('#mb-manage-btn');
  const toggleComposerBtn = actionScope.querySelector('#mb-toggle-composer');
  const toggleComposerLabel = actionScope.querySelector('#mb-toggle-composer-label');
  const toggleComposerIcon = actionScope.querySelector('#mb-toggle-composer-icon');
  const formEl = container.querySelector('#mb-form');
  const messageInput = container.querySelector('#mb-message');
  const authorInput = container.querySelector('#mb-author');
  const charCountEl = container.querySelector('#mb-char-count');
  const submitBtn = container.querySelector('#mb-submit');
  const feedbackEl = container.querySelector('#mb-feedback');
  const listEl = container.querySelector('#mb-list');
  const footerEl = container.querySelector('#mb-footer');
  const toggleAllBtn = container.querySelector('#mb-toggle-all');

  function setFeedback(text, kind = 'info') {
    if (!text) {
      feedbackEl.classList.add('hidden');
      feedbackEl.textContent = '';
      return;
    }
    const color = kind === 'error'
      ? 'text-rose-400'
      : (kind === 'success' ? 'text-emerald-400' : 'text-slate-400');
    feedbackEl.className = `text-xs font-semibold ${color}`;
    feedbackEl.textContent = text;
    feedbackEl.classList.remove('hidden');
  }

  function updateCharCount() {
    const len = messageInput.value.length;
    charCountEl.textContent = `${len} / ${MESSAGE_MAX_CHARS}`;
    charCountEl.className = `text-[11px] font-mono ${len > MESSAGE_MAX_CHARS - 30 ? 'text-amber-400 font-bold' : 'text-slate-500'}`;
  }

  function syncManageButton(visibleCount = 0) {
    const canManage = typeof togglePinMessage === 'function' || typeof deleteMessage === 'function';
    if (!canManage || visibleCount === 0) {
      manageBtnEl.classList.add('hidden');
      return;
    }
    manageBtnEl.classList.remove('hidden');
    if (manageMode) {
      manageBtnEl.className = 'text-[11px] font-bold px-2 py-1 rounded-lg transition cursor-pointer inline-flex items-center gap-1 border border-amber-500/50 bg-amber-500/15 text-amber-300';
      manageBtnEl.innerHTML = '<i class="fa-solid fa-check"></i><span class="hidden sm:inline">Done</span>';
    } else {
      manageBtnEl.className = 'text-[11px] font-bold px-2 py-1 rounded-lg transition cursor-pointer inline-flex items-center gap-1 border border-slate-700 bg-slate-950 text-slate-400 hover:text-white';
      manageBtnEl.innerHTML = '<i class="fa-solid fa-sliders"></i><span class="hidden sm:inline">Manage</span>';
    }
  }

  function syncComposerVisibility() {
    if (composerOpen) {
      formEl.classList.remove('hidden');
      toggleComposerLabel.textContent = 'Close';
      if (toggleComposerIcon) toggleComposerIcon.className = 'fa-solid fa-xmark text-[10px]';
      if (!authorInput.value.trim() && typeof getDefaultAuthor === 'function') {
        const def = String(getDefaultAuthor() || '').trim();
        if (def) authorInput.value = def;
      }
      updateCharCount();
      messageInput.focus();
    } else {
      formEl.classList.add('hidden');
      toggleComposerLabel.textContent = 'Post';
      if (toggleComposerIcon) toggleComposerIcon.className = 'fa-solid fa-plus text-[10px]';
      setFeedback('');
    }
  }

  function renderAvatarHtml(author) {
    if (typeof getAvatarForAuthor !== 'function') return '';
    const av = getAvatarForAuthor(author);
    if (!av || !av.svg) return '';
    return renderAvatarBadgeHtml(av, {
      sizeClass: 'w-7 h-7',
      borderWidthClass: 'border',
      ringPadding: 'p-[2px]',
      innerBgClass: 'bg-white',
      extraClass: 'mt-0.5'
    });
  }

  function renderList() {
    const sorted = sortMessages(filterVisibleAnnouncements(cachedMessages));
    if (typeof onCountChange === 'function') {
      onCountChange(sorted.length);
    }
    if (!compactHeader && sorted.length > 0) {
      countBadgeEl.textContent = String(sorted.length);
      countBadgeEl.classList.remove('hidden');
    } else {
      countBadgeEl.classList.add('hidden');
    }
    syncManageButton(sorted.length);

    if (!hasLoaded) {
      listEl.classList.remove('hidden');
      listEl.innerHTML = buildMessageBoardSkeletonHtml(1);
      footerEl.classList.add('hidden');
      return;
    }

    if (sorted.length === 0) {
      if (compactHeader) {
        listEl.innerHTML = '';
        listEl.classList.add('hidden');
      } else {
        listEl.classList.remove('hidden');
        listEl.innerHTML = `
          <p class="text-xs text-slate-500 text-center py-2">
            No announcements from the past 7 days.
          </p>
        `;
      }
      footerEl.classList.add('hidden');
      return;
    }

    listEl.classList.remove('hidden');

    const visible = showAll ? sorted : sorted.slice(0, MESSAGE_DEFAULT_VISIBLE);
    listEl.innerHTML = visible.map(item => {
      const rawAuthor = String(item.author || '').trim();
      const displayAuthor = rawAuthor
        ? (typeof normalizeAuthor === 'function' ? normalizeAuthor(rawAuthor) : rawAuthor)
        : 'Anonymous';
      const relTime = formatShortRelativeTime(item.created_at);
      const isPinned = Boolean(item.pinned);
      const busy = inFlightIds.has(item.id);
      const avatarHtml = rawAuthor ? renderAvatarHtml(displayAuthor) : `
        <div class="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 text-slate-400 text-[11px] mt-0.5">
          <i class="fa-solid fa-user"></i>
        </div>
      `;

      const reactions = normalizeReactions(item.reactions);
      const canReact = typeof toggleReaction === 'function';
      const activePillsHtml = MESSAGE_REACTIONS
        .filter(r => (reactions[r.key] || 0) > 0)
        .map(r => {
          const tok = reactionToken(item.id, r.key);
          const reacted = reactedTokens.has(tok);
          const rBusy = reactingTokens.has(tok);
          return `
            <button type="button"
              data-mb-react="${escapeHtml(item.id)}"
              data-mb-react-key="${r.key}"
              ${!canReact || rBusy ? 'disabled' : ''}
              aria-label="${escapeHtml(r.label)} (${reactions[r.key]})"
              aria-pressed="${reacted ? 'true' : 'false'}"
              class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full border transition cursor-pointer ${
                reacted
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                  : 'bg-slate-800/90 text-slate-300 border-slate-700 hover:border-amber-500/40'
              }">
              <span>${r.emoji}</span>
              <span class="tabular-nums">${reactions[r.key]}</span>
            </button>
          `;
        }).join('');

      const pickerOpen = openPickerId === item.id;
      const pickerTrayHtml = canReact && pickerOpen ? `
        <div class="inline-flex items-center gap-1 bg-slate-900 border border-slate-700 rounded-full px-1.5 py-0.5 shadow-sm">
          ${MESSAGE_REACTIONS.map(r => {
            const tok = reactionToken(item.id, r.key);
            const reacted = reactedTokens.has(tok);
            const rBusy = reactingTokens.has(tok);
            return `
              <button type="button"
                data-mb-react="${escapeHtml(item.id)}"
                data-mb-react-key="${r.key}"
                data-mb-from-picker="1"
                ${rBusy ? 'disabled' : ''}
                title="${escapeHtml(r.label)}"
                aria-label="React with ${escapeHtml(r.label)}"
                class="w-6 h-6 rounded-full flex items-center justify-center text-xs transition cursor-pointer ${
                  reacted ? 'bg-amber-500/25 ring-1 ring-amber-500/60' : 'hover:bg-slate-800'
                }">
                ${r.emoji}
              </button>
            `;
          }).join('')}
        </div>
      ` : '';

      const reactionsRowHtml = (activePillsHtml || canReact) ? `
        <div class="flex items-center flex-wrap gap-1.5 mt-2">
          ${activePillsHtml}
          ${canReact ? `
            <button type="button" data-mb-react-picker="${escapeHtml(item.id)}"
              title="Add reaction" aria-label="Add reaction" aria-expanded="${pickerOpen ? 'true' : 'false'}"
              class="inline-flex items-center justify-center gap-0.5 text-[11px] font-bold px-2 py-0.5 rounded-full border transition cursor-pointer ${
                pickerOpen
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
              }">
              <i class="fa-regular fa-face-smile text-[11px]"></i>
              <span class="text-[10px] leading-none">+</span>
            </button>
          ` : ''}
          ${pickerTrayHtml}
        </div>
      ` : '';

      const manageActionsHtml = manageMode ? `
        <div class="flex items-center gap-1.5 mt-2">
          ${typeof togglePinMessage === 'function' ? `
            <button type="button" data-mb-pin="${escapeHtml(item.id)}" ${busy ? 'disabled' : ''}
              class="text-[10px] font-bold px-2 py-0.5 rounded-md border transition cursor-pointer ${
                isPinned
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-amber-500/40'
              }">
              <i class="fa-solid fa-thumbtack mr-1"></i>${isPinned ? 'Unpin' : 'Pin'}
            </button>
          ` : ''}
          ${typeof deleteMessage === 'function' ? `
            <button type="button" data-mb-delete="${escapeHtml(item.id)}" ${busy ? 'disabled' : ''}
              class="text-[10px] font-bold px-2 py-0.5 rounded-md border border-rose-500/40 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition cursor-pointer">
              <i class="fa-solid fa-trash mr-1"></i>Delete
            </button>
          ` : ''}
        </div>
      ` : '';

      return `
        <div class="rounded-xl p-3 border bg-slate-950 border-slate-800">
          <div class="flex items-start gap-2.5">
            ${avatarHtml}
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="flex items-center gap-1.5 min-w-0">
                  <span class="text-xs font-extrabold text-white truncate">${escapeHtml(displayAuthor)}</span>
                  ${isPinned ? '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40"><i class="fa-solid fa-thumbtack mr-0.5 text-[9px]"></i>Pinned</span>' : ''}
                </div>
                ${relTime ? `<span class="text-[10px] text-slate-500 shrink-0">${escapeHtml(relTime)}</span>` : ''}
              </div>
              <p class="text-xs text-slate-200 leading-relaxed break-words mt-1">${formatMessageBodyHtml(item.message)}</p>
              ${reactionsRowHtml}
              ${manageActionsHtml}
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (sorted.length > MESSAGE_DEFAULT_VISIBLE) {
      footerEl.classList.remove('hidden');
      toggleAllBtn.textContent = showAll
        ? 'Show fewer announcements'
        : `Show all ${formatAnnouncementCountLabel(sorted.length)}`;
    } else {
      footerEl.classList.add('hidden');
    }
  }

  async function refresh({ silent = false } = {}) {
    if (typeof fetchMessages !== 'function') return;
    const wasLoaded = hasLoaded;
    try {
      const items = await fetchMessages();
      cachedMessages = Array.isArray(items) ? items : [];
      hasLoaded = true;
      writeCache('message_board_posts', cachedMessages);
      renderList();
      if (!wasLoaded) animateReveal(listEl);
    } catch (err) {
      if (!silent && !hasLoaded) {
        listEl.innerHTML = `<p class="text-xs text-rose-400 text-center py-3">Could not load messages: ${escapeHtml(err?.message || 'Unknown error')}</p>`;
      }
    }
  }

  toggleComposerBtn.addEventListener('click', () => {
    composerOpen = !composerOpen;
    syncComposerVisibility();
  });

  manageBtnEl.addEventListener('click', () => {
    manageMode = !manageMode;
    renderList();
  });

  toggleAllBtn.addEventListener('click', () => {
    showAll = !showAll;
    renderList();
  });

  messageInput.addEventListener('input', updateCharCount);
  messageInput.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      formEl.requestSubmit();
    }
  });

  formEl.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (submitting || typeof postMessage !== 'function') return;

    let clean;
    try {
      clean = validateMessageInput({
        message: messageInput.value,
        author: authorInput.value
      });
    } catch (err) {
      setFeedback(err.message, 'error');
      return;
    }

    submitting = true;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
    setFeedback('');

    try {
      const created = await postMessage(clean);
      if (created) {
        cachedMessages = [created, ...cachedMessages.filter(m => m.id !== created.id)];
        hasLoaded = true;
      }
      messageInput.value = '';
      updateCharCount();
      composerOpen = false;
      syncComposerVisibility();
      renderList();
    } catch (err) {
      setFeedback(err?.message || 'Failed to post message.', 'error');
    } finally {
      submitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Post';
    }
  });

  listEl.addEventListener('click', async (e) => {
    const pickerBtn = e.target.closest('[data-mb-react-picker]');
    if (pickerBtn) {
      const id = pickerBtn.getAttribute('data-mb-react-picker');
      openPickerId = openPickerId === id ? null : id;
      renderList();
      return;
    }

    const reactBtn = e.target.closest('[data-mb-react]');
    if (reactBtn && typeof toggleReaction === 'function') {
      const id = reactBtn.getAttribute('data-mb-react');
      const key = reactBtn.getAttribute('data-mb-react-key');
      const fromPicker = reactBtn.getAttribute('data-mb-from-picker') === '1';
      const target = cachedMessages.find(m => m.id === id);
      if (!target || !isValidReactionKey(key)) return;
      const tok = reactionToken(id, key);
      if (reactingTokens.has(tok)) return;

      const wasReacted = reactedTokens.has(tok);
      const delta = wasReacted ? -1 : 1;
      const prevReactions = normalizeReactions(target.reactions);
      const nextCount = Math.max(0, (prevReactions[key] || 0) + delta);

      reactingTokens.add(tok);
      if (wasReacted) reactedTokens.delete(tok);
      else reactedTokens.add(tok);
      saveReactedTokens(reactedTokens);

      const nextReactions = { ...prevReactions };
      if (nextCount > 0) nextReactions[key] = nextCount;
      else delete nextReactions[key];
      target.reactions = nextReactions;
      if (fromPicker) openPickerId = null;
      renderList();

      try {
        await toggleReaction(id, key, delta);
      } catch (err) {
        if (wasReacted) reactedTokens.add(tok);
        else reactedTokens.delete(tok);
        saveReactedTokens(reactedTokens);
        target.reactions = prevReactions;
        setFeedback(err?.message || 'Could not update reaction.', 'error');
      } finally {
        reactingTokens.delete(tok);
        renderList();
      }
      return;
    }

    const pinBtn = e.target.closest('[data-mb-pin]');
    if (pinBtn && typeof togglePinMessage === 'function') {
      const id = pinBtn.getAttribute('data-mb-pin');
      const target = cachedMessages.find(m => m.id === id);
      if (!target || inFlightIds.has(id)) return;
      const nextPinned = !target.pinned;
      inFlightIds.add(id);
      target.pinned = nextPinned;
      renderList();
      try {
        await togglePinMessage(id, nextPinned);
      } catch (err) {
        target.pinned = !nextPinned;
        setFeedback(err?.message || 'Could not update pin status.', 'error');
      } finally {
        inFlightIds.delete(id);
        renderList();
      }
      return;
    }

    const deleteBtn = e.target.closest('[data-mb-delete]');
    if (deleteBtn && typeof deleteMessage === 'function') {
      const id = deleteBtn.getAttribute('data-mb-delete');
      const target = cachedMessages.find(m => m.id === id);
      if (!target || inFlightIds.has(id)) return;
      inFlightIds.add(id);
      renderList();
      try {
        await deleteMessage(id);
        cachedMessages = cachedMessages.filter(m => m.id !== id);
        if (cachedMessages.length === 0) manageMode = false;
      } catch (err) {
        setFeedback(err?.message || 'Could not delete message.', 'error');
      } finally {
        inFlightIds.delete(id);
        renderList();
      }
    }
  });

  const cachedInitial = readCache('message_board_posts');
  if (Array.isArray(cachedInitial)) {
    cachedMessages = cachedInitial;
    hasLoaded = true;
  }
  renderList();
  refresh({ silent: Boolean(cachedInitial) });
  return { refresh, render: renderList };
}
