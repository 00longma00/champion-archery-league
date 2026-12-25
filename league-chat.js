// League Chat UI + local-device unread tracking helpers.
// Lives in the dedicated Chat tab on the RSVP page.

import {
  buildMessageBoardSkeletonHtml,
  readCache,
  writeCache,
  animateReveal
} from './loading-ui.js?v=20261212a';
import { renderAvatarBadgeHtml } from './avatar-themes.js?v=20261220';
import {
  MESSAGE_MAX_CHARS,
  MESSAGE_AUTHOR_MAX_CHARS,
  MESSAGE_REACTIONS,
  isValidReactionKey,
  normalizeReactions,
  reactionToken,
  validateMessageInput,
  escapeHtml,
  formatMessageBodyHtml,
  formatShortRelativeTime
} from './message-board.js?v=20261225a';

export const CHAT_LAST_READ_STORAGE_KEY = 'cal_chat_last_read_v1';
export const CHAT_REACTIONS_STORAGE_KEY = 'cal_chat_reactions_v1';
export const CHAT_MAX_MESSAGES = 10;
export const CHAT_INITIAL_UNREAD_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
const CHAT_HIDE_DETACH_MS = 2 * 60 * 1000;

export function sortChatMessages(items) {
  if (!Array.isArray(items)) return [];
  return [...items].sort((a, b) => {
    const timeDiff = String(a?.created_at || '').localeCompare(String(b?.created_at || ''));
    if (timeDiff !== 0) return timeDiff;
    return String(a?.id || '').localeCompare(String(b?.id || ''));
  });
}

export function keepRecentChatMessages(items, maxMessages = CHAT_MAX_MESSAGES) {
  const sorted = sortChatMessages(items);
  const limit = Math.max(1, Math.floor(Number(maxMessages) || CHAT_MAX_MESSAGES));
  return sorted.length > limit ? sorted.slice(sorted.length - limit) : sorted;
}

export function mergeChatMessages(olderItems, newerItems) {
  const byId = new Map();
  for (const list of [olderItems, newerItems]) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (item && item.id) byId.set(item.id, item);
    }
  }
  return sortChatMessages(Array.from(byId.values()));
}

export function getLatestMessageTimestamp(items) {
  if (!Array.isArray(items) || items.length === 0) return '';
  let latestIso = '';
  let latestMs = -Infinity;
  for (const item of items) {
    const iso = String(item?.created_at || '');
    const ts = Date.parse(iso);
    if (Number.isFinite(ts) && ts > latestMs) {
      latestMs = ts;
      latestIso = iso;
    }
  }
  return latestIso;
}

export function isMessageUnread(
  item,
  lastReadAt,
  {
    ownIds = null,
    nowMs = Date.now(),
    initialWindowMs = CHAT_INITIAL_UNREAD_WINDOW_MS
  } = {}
) {
  if (!item || typeof item !== 'object') return false;
  if (ownIds && ownIds.has(item.id)) return false;
  const ts = Date.parse(item.created_at || '');
  if (!Number.isFinite(ts)) return false;

  if (lastReadAt) {
    const readTs = Date.parse(lastReadAt);
    if (Number.isFinite(readTs)) {
      return ts > readTs;
    }
  }

  // First visit on this device: treat recent messages (default last 7 days) as unread.
  const windowMs = Math.max(0, Number(initialWindowMs) || 0);
  return (nowMs - ts) <= windowMs;
}

export function countUnreadMessages(items, lastReadAt, opts = {}) {
  if (!Array.isArray(items) || items.length === 0) return 0;
  let count = 0;
  for (const item of items) {
    if (isMessageUnread(item, lastReadAt, opts)) count++;
  }
  return count;
}

export function splitReadAndUnread(items, lastReadAt, opts = {}) {
  const sorted = sortChatMessages(items);
  const read = [];
  const unread = [];
  for (const item of sorted) {
    if (isMessageUnread(item, lastReadAt, opts)) unread.push(item);
    else read.push(item);
  }
  return { read, unread };
}

export function readChatLastRead(storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  if (!storage) return '';
  try {
    const val = String(storage.getItem(CHAT_LAST_READ_STORAGE_KEY) || '').trim();
    return Number.isFinite(Date.parse(val)) ? val : '';
  } catch {
    return '';
  }
}

export function writeChatLastRead(isoString, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  const next = String(isoString || '').trim();
  const nextMs = Date.parse(next);
  if (!Number.isFinite(nextMs) || !storage) return readChatLastRead(storage);
  try {
    const prev = readChatLastRead(storage);
    const prevMs = Date.parse(prev);
    if (Number.isFinite(prevMs) && prevMs >= nextMs) return prev;
    storage.setItem(CHAT_LAST_READ_STORAGE_KEY, next);
    return next;
  } catch {
    return next;
  }
}

function loadReactedTokens() {
  try {
    const raw = localStorage.getItem(CHAT_REACTIONS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed.filter(Boolean) : []);
  } catch {
    return new Set();
  }
}

function saveReactedTokens(tokenSet) {
  try {
    localStorage.setItem(CHAT_REACTIONS_STORAGE_KEY, JSON.stringify(Array.from(tokenSet)));
  } catch {
    // Ignore storage quota / private-mode restrictions.
  }
}

export function initLeagueChat({
  containerId = 'league-chat-card',
  actionsSlotId = '',
  fetchMessages,
  fetchOlderMessages,
  subscribeMessages,
  postMessage,
  toggleReaction,
  deleteMessage,
  getDefaultAuthor,
  normalizeAuthor,
  getAvatarForAuthor,
  onUnreadChange,
  compactHeader = false
} = {}) {
  const container = typeof document !== 'undefined' ? document.getElementById(containerId) : null;
  if (!container) return null;
  const externalActionsSlot = actionsSlotId && typeof document !== 'undefined'
    ? document.getElementById(actionsSlotId)
    : null;

  let cachedMessages = [];
  let olderMessages = [];
  let hasMoreOlder = false;
  let loadingOlder = false;
  let hasLoaded = false;
  let isActiveTab = false;
  let manageMode = false;
  let submitting = false;
  let openPickerId = null;
  let lastReadAt = readChatLastRead();
  // Snapshot of the previous lastReadAt while viewing the Chat tab so unread
  // messages stay visibly highlighted + separated by a "New messages" divider
  // during this visit even after the tab badge clears.
  let sessionUnreadCutoff = null;
  let sessionHadUnread = false;
  let unsubscribeLive = null;
  let hideDetachTimer = null;
  let pendingJumpToBottom = false;

  const inFlightIds = new Set();
  const reactingTokens = new Set();
  const ownPostedIds = new Set();
  const reactedTokens = loadReactedTokens();

  function getAllMessages() {
    return mergeChatMessages(olderMessages, cachedMessages);
  }

  const actionsHtml = `
    <button type="button" id="chat-mark-read-btn" title="Mark all as read" aria-label="Mark all messages as read"
      class="hidden text-[11px] font-bold px-2 py-1 rounded-lg transition cursor-pointer inline-flex items-center gap-1 border border-amber-500/40 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25">
      <i class="fa-solid fa-check-double"></i><span class="hidden sm:inline">Clear new</span>
    </button>
    <button type="button" id="chat-manage-btn" title="Manage" aria-label="Manage messages"
      class="hidden text-[11px] font-bold px-2 py-1 rounded-lg transition cursor-pointer inline-flex items-center gap-1 border border-slate-700 bg-slate-950 text-slate-400 hover:text-white">
      <i class="fa-solid fa-sliders"></i><span class="hidden sm:inline">Manage</span>
    </button>
  `;

  if (externalActionsSlot) {
    externalActionsSlot.innerHTML = actionsHtml;
  }

  const inlineHeaderHtml = externalActionsSlot
    ? ''
    : `
      <div class="flex items-center justify-between gap-2 flex-wrap ${compactHeader ? '' : 'pb-2.5 border-b border-slate-800/80'}">
        <div class="flex items-center gap-2 min-w-0">
          ${compactHeader ? '' : `
            <i class="fa-solid fa-comments text-amber-400"></i>
            <h3 class="text-sm font-extrabold text-white tracking-tight">League Chat</h3>
          `}
        </div>
        <div class="flex items-center gap-1.5">${actionsHtml}</div>
      </div>
    `;

  container.innerHTML = `
    ${inlineHeaderHtml}

    <div class="relative ${externalActionsSlot ? '' : 'mt-2'}">
      <div id="chat-list" class="relative space-y-2 max-h-[50vh] overflow-y-auto pr-1 scroll-smooth">
        <p class="text-xs text-slate-500 text-center py-4">Loading...</p>
      </div>
      <button type="button" id="chat-jump-btn"
        class="hidden absolute bottom-2 left-1/2 -translate-x-1/2 text-[11px] font-extrabold px-3 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg transition cursor-pointer flex items-center gap-1.5">
        <i class="fa-solid fa-arrow-down text-[10px]"></i>
        <span>New</span>
      </button>
    </div>

    <form id="chat-form" class="mt-2.5 pt-2.5 border-t border-slate-800/80 space-y-1.5">
      <div class="flex items-center justify-between gap-2">
        <input id="chat-author" type="text" maxlength="${MESSAGE_AUTHOR_MAX_CHARS}"
          placeholder="Your name (optional)"
          class="flex-1 min-w-0 bg-slate-950 border border-slate-700/80 rounded-lg px-2.5 py-1 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition" />
        <span id="chat-char-count" class="hidden text-[11px] font-mono text-slate-500 shrink-0">0 / ${MESSAGE_MAX_CHARS}</span>
      </div>
      <div class="flex items-end gap-2">
        <textarea id="chat-message" rows="1" maxlength="${MESSAGE_MAX_CHARS}"
          placeholder="Message..."
          class="flex-1 min-w-0 bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition resize-none"></textarea>
        <button id="chat-submit" type="submit"
          class="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition shadow-sm cursor-pointer shrink-0 flex items-center gap-1.5">
          <i class="fa-solid fa-paper-plane text-[11px]"></i>
          <span>Send</span>
        </button>
      </div>
      <p id="chat-feedback" class="hidden text-xs font-semibold"></p>
    </form>
  `;

  const actionScope = externalActionsSlot || container;
  const markReadBtnEl = actionScope.querySelector('#chat-mark-read-btn');
  const manageBtnEl = actionScope.querySelector('#chat-manage-btn');
  const listEl = container.querySelector('#chat-list');
  const jumpBtnEl = container.querySelector('#chat-jump-btn');
  const formEl = container.querySelector('#chat-form');
  const authorInput = container.querySelector('#chat-author');
  const messageInput = container.querySelector('#chat-message');
  const charCountEl = container.querySelector('#chat-char-count');
  const submitBtn = container.querySelector('#chat-submit');
  const feedbackEl = container.querySelector('#chat-feedback');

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
    if (len > MESSAGE_MAX_CHARS - 100) {
      charCountEl.textContent = `${len} / ${MESSAGE_MAX_CHARS}`;
      charCountEl.className = `text-[11px] font-mono shrink-0 ${len > MESSAGE_MAX_CHARS - 30 ? 'text-amber-400 font-bold' : 'text-slate-500'}`;
      charCountEl.classList.remove('hidden');
    } else {
      charCountEl.classList.add('hidden');
    }
  }

  function syncDefaultAuthor() {
    if (!authorInput.value.trim() && typeof getDefaultAuthor === 'function') {
      const def = String(getDefaultAuthor() || '').trim();
      if (def) authorInput.value = def;
    }
  }

  function isNearBottom() {
    const gap = listEl.scrollHeight - listEl.scrollTop - listEl.clientHeight;
    return gap < 72;
  }

  function scrollToUnreadOrBottom() {
    const divider = listEl.querySelector('#chat-unread-divider');
    if (divider) {
      listEl.scrollTop = Math.max(0, divider.offsetTop - 8);
    } else {
      listEl.scrollTop = listEl.scrollHeight;
    }
    pendingJumpToBottom = false;
    jumpBtnEl.classList.add('hidden');
  }

  function scheduleScrollToUnreadOrBottom() {
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => scrollToUnreadOrBottom());
      });
    } else {
      scrollToUnreadOrBottom();
    }
  }

  function scrollToBottom(smooth = false) {
    if (smooth) {
      listEl.scrollTo({ top: listEl.scrollHeight, behavior: 'smooth' });
    } else {
      listEl.scrollTop = listEl.scrollHeight;
    }
    pendingJumpToBottom = false;
    jumpBtnEl.classList.add('hidden');
  }

  function notifyUnread() {
    if (typeof onUnreadChange !== 'function') return;
    if (isActiveTab && (typeof document === 'undefined' || !document.hidden)) {
      onUnreadChange(0);
      return;
    }
    const count = countUnreadMessages(cachedMessages, lastReadAt, { ownIds: ownPostedIds });
    onUnreadChange(count);
  }

  function markAllReadInStorage() {
    const latest = getLatestMessageTimestamp(cachedMessages);
    if (latest) {
      lastReadAt = writeChatLastRead(latest);
    } else {
      // Even if chat is empty, stamp now so brand-new device doesn't stay uninitialized.
      lastReadAt = writeChatLastRead(new Date().toISOString());
    }
    notifyUnread();
  }

  function syncManageButton() {
    const canManage = typeof deleteMessage === 'function';
    if (!canManage || cachedMessages.length === 0) {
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

  function renderMessageRow(item, isHighlightedNew) {
    const rawAuthor = String(item.author || '').trim();
    const displayAuthor = rawAuthor
      ? (typeof normalizeAuthor === 'function' ? normalizeAuthor(rawAuthor) : rawAuthor)
      : 'Anonymous';
    const relTime = formatShortRelativeTime(item.created_at);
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
            data-chat-react="${escapeHtml(item.id)}"
            data-chat-react-key="${r.key}"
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
              data-chat-react="${escapeHtml(item.id)}"
              data-chat-react-key="${r.key}"
              data-chat-from-picker="1"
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
      <div class="flex items-center flex-wrap gap-1.5 mt-1.5">
        ${activePillsHtml}
        ${canReact ? `
          <button type="button" data-chat-react-picker="${escapeHtml(item.id)}"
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

    const manageActionsHtml = manageMode && typeof deleteMessage === 'function' ? `
      <div class="flex items-center gap-1.5 mt-2">
        <button type="button" data-chat-delete="${escapeHtml(item.id)}" ${busy ? 'disabled' : ''}
          class="text-[10px] font-bold px-2 py-0.5 rounded-md border border-rose-500/40 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 transition cursor-pointer">
          <i class="fa-solid fa-trash mr-1"></i>Delete
        </button>
      </div>
    ` : '';

    const cardClasses = isHighlightedNew
      ? 'rounded-xl p-3 border border-amber-500/60 border-l-4 border-l-amber-400 bg-amber-500/10 shadow-sm'
      : 'rounded-xl p-3 border bg-slate-950 border-slate-800';

    return `
      <div class="${cardClasses}" data-chat-id="${escapeHtml(item.id)}">
        <div class="flex items-start gap-2.5">
          ${avatarHtml}
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="text-xs font-extrabold text-white truncate">${escapeHtml(displayAuthor)}</span>
                ${isHighlightedNew ? '<span class="text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-amber-500 text-slate-950 leading-none">New</span>' : ''}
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
  }

  function renderList() {
    const sorted = getAllMessages();
    syncManageButton();

    if (!hasLoaded) {
      listEl.innerHTML = buildMessageBoardSkeletonHtml(2);
      markReadBtnEl.classList.add('hidden');
      return;
    }

    if (sorted.length === 0) {
      listEl.innerHTML = `
        <p class="text-xs text-slate-500 text-center py-4">
          No messages yet.
        </p>
      `;
      markReadBtnEl.classList.add('hidden');
      return;
    }

    // Highlight unread messages using the snapshot taken when opening the Chat tab
    // (or current lastReadAt when not yet opened).
    const activeCutoff = sessionHadUnread ? sessionUnreadCutoff : (isActiveTab ? null : lastReadAt);
    let unreadSet = new Set();
    if (sessionHadUnread || !isActiveTab) {
      const { unread } = splitReadAndUnread(sorted, activeCutoff, { ownIds: ownPostedIds });
      unreadSet = new Set(unread.map(m => m.id));
    }

    if (isActiveTab && unreadSet.size > 0) {
      markReadBtnEl.classList.remove('hidden');
    } else {
      markReadBtnEl.classList.add('hidden');
    }

    const loadOlderHtml = (hasMoreOlder && typeof fetchOlderMessages === 'function')
      ? `
        <div class="text-center pb-1">
          <button type="button" data-chat-load-older="1" ${loadingOlder ? 'disabled' : ''}
            class="text-[11px] font-bold px-3 py-1 rounded-full border border-slate-700 bg-slate-950 text-slate-400 hover:text-white hover:border-amber-500/40 transition cursor-pointer disabled:opacity-60">
            ${loadingOlder ? '<i class="fa-solid fa-spinner fa-spin mr-1"></i>Loading...' : 'Load older'}
          </button>
        </div>
      `
      : '';

    let insertedDivider = false;
    listEl.innerHTML = loadOlderHtml + sorted.map(item => {
      const isNew = unreadSet.has(item.id);
      let prefix = '';
      if (isNew && !insertedDivider) {
        insertedDivider = true;
        const label = unreadSet.size === 1 ? '1 new' : `${unreadSet.size} new`;
        prefix = `
          <div id="chat-unread-divider" class="flex items-center gap-2 py-1 my-0.5">
            <span class="flex-1 h-px bg-amber-500/40"></span>
            <span class="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 bg-amber-500/15 border border-amber-500/40 px-2 py-0.5 rounded-full">
              ${escapeHtml(label)}
            </span>
            <span class="flex-1 h-px bg-amber-500/40"></span>
          </div>
        `;
      }
      return prefix + renderMessageRow(item, isNew);
    }).join('');
  }

  async function loadOlderMessages() {
    if (loadingOlder || !hasMoreOlder || typeof fetchOlderMessages !== 'function') return;
    const all = getAllMessages();
    const oldest = all[0];
    if (!oldest || !oldest.created_at) {
      hasMoreOlder = false;
      renderList();
      return;
    }

    loadingOlder = true;
    renderList();
    const prevScrollHeight = listEl.scrollHeight;
    const prevScrollTop = listEl.scrollTop;

    try {
      const olderBatch = await fetchOlderMessages(oldest.created_at, CHAT_MAX_MESSAGES);
      const list = Array.isArray(olderBatch) ? olderBatch : [];
      if (list.length > 0) {
        olderMessages = mergeChatMessages(list, olderMessages);
      }
      if (list.length < CHAT_MAX_MESSAGES) {
        hasMoreOlder = false;
      }
    } catch (err) {
      setFeedback(err?.message || 'Could not load older messages.', 'error');
    } finally {
      loadingOlder = false;
      renderList();
      const delta = listEl.scrollHeight - prevScrollHeight;
      if (delta > 0) {
        listEl.scrollTop = prevScrollTop + delta;
      }
    }
  }

  function handleIncomingMessages(items, { initial = false } = {}) {
    const prevIds = new Set(cachedMessages.map(m => m.id));
    const wasNearBottom = isNearBottom();
    const wasLoaded = hasLoaded;

    cachedMessages = keepRecentChatMessages(Array.isArray(items) ? items : [], CHAT_MAX_MESSAGES);
    if (olderMessages.length === 0) {
      hasMoreOlder = cachedMessages.length >= CHAT_MAX_MESSAGES;
    }
    hasLoaded = true;
    writeCache('league_chat_messages', cachedMessages);

    const hasNewExternal = cachedMessages.some(m => !prevIds.has(m.id) && !ownPostedIds.has(m.id));

    if (isActiveTab && (typeof document === 'undefined' || !document.hidden)) {
      if (!wasLoaded || initial) {
        const unreadCount = countUnreadMessages(cachedMessages, lastReadAt, { ownIds: ownPostedIds });
        if (unreadCount > 0 && !sessionHadUnread) {
          sessionUnreadCutoff = lastReadAt;
          sessionHadUnread = true;
        }
      } else if (hasNewExternal && !sessionHadUnread) {
        // Highlight newly arrived messages briefly in-session as well
        sessionUnreadCutoff = lastReadAt;
        sessionHadUnread = true;
      }
      markAllReadInStorage();
      renderList();
      if (!wasLoaded || initial) {
        animateReveal(listEl);
        scheduleScrollToUnreadOrBottom();
      } else if (hasNewExternal) {
        if (wasNearBottom) {
          scrollToBottom(true);
        } else {
          pendingJumpToBottom = true;
          jumpBtnEl.classList.remove('hidden');
        }
      }
    } else {
      renderList();
      notifyUnread();
    }
  }

  async function refresh({ silent = false } = {}) {
    if (typeof fetchMessages !== 'function') return;
    try {
      const items = await fetchMessages();
      handleIncomingMessages(items, { initial: !hasLoaded });
    } catch (err) {
      if (!silent && !hasLoaded) {
        listEl.innerHTML = `<p class="text-xs text-rose-400 text-center py-4">Could not load chat: ${escapeHtml(err?.message || 'Unknown error')}</p>`;
      }
    }
  }

  function startLiveListener() {
    if (unsubscribeLive || typeof subscribeMessages !== 'function') return;
    unsubscribeLive = subscribeMessages(
      (items) => {
        handleIncomingMessages(items, { initial: !hasLoaded });
      },
      {
        maxMessages: CHAT_MAX_MESSAGES,
        onError: (err) => {
          console.warn('League chat live listener note:', err);
        }
      }
    );
  }

  function stopLiveListener() {
    if (unsubscribeLive) {
      try { unsubscribeLive(); } catch {}
      unsubscribeLive = null;
    }
  }

  function setActive(active) {
    const nextActive = Boolean(active);
    if (nextActive === isActiveTab) return;
    isActiveTab = nextActive;

    if (isActiveTab) {
      syncDefaultAuthor();
      // Capture unread state before marking read so the user sees the
      // "New messages" divider and highlights on this visit.
      const unreadCount = countUnreadMessages(cachedMessages, lastReadAt, { ownIds: ownPostedIds });
      if (unreadCount > 0) {
        sessionUnreadCutoff = lastReadAt;
        sessionHadUnread = true;
      } else {
        sessionUnreadCutoff = null;
        sessionHadUnread = false;
      }
      if (hasLoaded) {
        markAllReadInStorage();
      }
      renderList();
      scheduleScrollToUnreadOrBottom();
    } else {
      // Leaving Chat clears the visual "New" highlight for next time.
      sessionUnreadCutoff = null;
      sessionHadUnread = false;
      openPickerId = null;
      notifyUnread();
    }
  }

  markReadBtnEl.addEventListener('click', () => {
    sessionUnreadCutoff = null;
    sessionHadUnread = false;
    markAllReadInStorage();
    renderList();
  });

  manageBtnEl.addEventListener('click', () => {
    manageMode = !manageMode;
    renderList();
  });

  jumpBtnEl.addEventListener('click', () => {
    scrollToBottom(true);
  });

  listEl.addEventListener('scroll', () => {
    if (pendingJumpToBottom && isNearBottom()) {
      pendingJumpToBottom = false;
      jumpBtnEl.classList.add('hidden');
    }
  });

  messageInput.addEventListener('input', updateCharCount);
  messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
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
        ownPostedIds.add(created.id);
        cachedMessages = keepRecentChatMessages([
          ...cachedMessages.filter(m => m.id !== created.id),
          created
        ], CHAT_MAX_MESSAGES);
        writeCache('league_chat_messages', cachedMessages);
        hasLoaded = true;
        if (created.created_at) {
          lastReadAt = writeChatLastRead(created.created_at);
        }
        sessionUnreadCutoff = null;
        sessionHadUnread = false;
      }
      messageInput.value = '';
      updateCharCount();
      renderList();
      scrollToBottom(true);
      notifyUnread();
    } catch (err) {
      setFeedback(err?.message || 'Failed to send message.', 'error');
    } finally {
      submitting = false;
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane text-[11px]"></i><span>Send</span>';
    }
  });

  listEl.addEventListener('click', async (e) => {
    const loadOlderBtn = e.target.closest('[data-chat-load-older]');
    if (loadOlderBtn) {
      loadOlderMessages();
      return;
    }

    const pickerBtn = e.target.closest('[data-chat-react-picker]');
    if (pickerBtn) {
      const id = pickerBtn.getAttribute('data-chat-react-picker');
      openPickerId = openPickerId === id ? null : id;
      renderList();
      return;
    }

    const reactBtn = e.target.closest('[data-chat-react]');
    if (reactBtn && typeof toggleReaction === 'function') {
      const id = reactBtn.getAttribute('data-chat-react');
      const key = reactBtn.getAttribute('data-chat-react-key');
      const fromPicker = reactBtn.getAttribute('data-chat-from-picker') === '1';
      const target = getAllMessages().find(m => m.id === id);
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

    const deleteBtn = e.target.closest('[data-chat-delete]');
    if (deleteBtn && typeof deleteMessage === 'function') {
      const id = deleteBtn.getAttribute('data-chat-delete');
      const target = getAllMessages().find(m => m.id === id);
      if (!target || inFlightIds.has(id)) return;
      inFlightIds.add(id);
      renderList();
      try {
        await deleteMessage(id);
        cachedMessages = cachedMessages.filter(m => m.id !== id);
        olderMessages = olderMessages.filter(m => m.id !== id);
        if (getAllMessages().length === 0) manageMode = false;
      } catch (err) {
        setFeedback(err?.message || 'Could not delete message.', 'error');
      } finally {
        inFlightIds.delete(id);
        renderList();
        notifyUnread();
      }
    }
  });

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearTimeout(hideDetachTimer);
        hideDetachTimer = setTimeout(() => {
          stopLiveListener();
        }, CHAT_HIDE_DETACH_MS);
      } else {
        clearTimeout(hideDetachTimer);
        if (!unsubscribeLive && typeof subscribeMessages === 'function') {
          startLiveListener();
        }
        if (isActiveTab && hasLoaded) {
          markAllReadInStorage();
        }
      }
    });
  }

  const cachedInitial = readCache('league_chat_messages');
  if (Array.isArray(cachedInitial)) {
    cachedMessages = keepRecentChatMessages(cachedInitial, CHAT_MAX_MESSAGES);
    hasLoaded = true;
  }
  syncDefaultAuthor();
  updateCharCount();
  renderList();
  notifyUnread();

  if (typeof subscribeMessages === 'function') {
    startLiveListener();
  } else {
    refresh({ silent: Boolean(cachedInitial) });
  }

  return {
    refresh,
    render: renderList,
    setActive,
    syncAuthor: syncDefaultAuthor,
    getUnreadCount: () => countUnreadMessages(cachedMessages, lastReadAt, { ownIds: ownPostedIds }),
    destroy: () => {
      clearTimeout(hideDetachTimer);
      stopLiveListener();
    }
  };
}
