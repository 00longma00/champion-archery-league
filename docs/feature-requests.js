// Feature Request & League Idea Board modal + voting UI.
// Lazy-loads requests from Firestore only when the modal is opened.

export const FEATURE_CATEGORIES = ['Idea', 'Scoring', 'RSVP', 'Private Hub', 'Bug'];
export const FEATURE_MAX_CHARS = 300;
export const FEATURE_AUTHOR_MAX_CHARS = 60;
export const FEATURE_DAILY_LIMIT = 15;
export const FEATURE_VOTES_STORAGE_KEY = 'cal_feature_votes_v1';

export function getUtcTodayStr(nowMs = Date.now()) {
  return new Date(nowMs).toISOString().slice(0, 10);
}

export function formatIdeaCountLabel(count) {
  const n = Math.max(0, Math.floor(Number(count) || 0));
  return `${n} ${n === 1 ? 'idea' : 'ideas'}`;
}

export function normalizeFeatureCategory(category) {
  const clean = String(category || '').trim();
  const match = FEATURE_CATEGORIES.find(c => c.toLowerCase() === clean.toLowerCase());
  return match || 'Idea';
}

export function validateFeatureRequestInput({ message, category, author }) {
  const cleanMsg = String(message || '').trim();
  if (!cleanMsg) {
    throw new Error('Please describe your idea or request before submitting.');
  }
  if (cleanMsg.length > FEATURE_MAX_CHARS) {
    throw new Error(`Please keep requests under ${FEATURE_MAX_CHARS} characters (currently ${cleanMsg.length}).`);
  }
  const cleanAuthor = String(author || '').trim().slice(0, FEATURE_AUTHOR_MAX_CHARS);
  return {
    message: cleanMsg,
    category: normalizeFeatureCategory(category),
    author: cleanAuthor
  };
}

const STATUS_RANK = { planned: 0, open: 1, done: 2 };

export function sortFeatureRequests(items) {
  if (!Array.isArray(items)) return [];
  return [...items].sort((a, b) => {
    const rankA = STATUS_RANK[a?.status] ?? 1;
    const rankB = STATUS_RANK[b?.status] ?? 1;
    if (rankA !== rankB) return rankA - rankB;
    const votesDiff = Number(b?.votes || 0) - Number(a?.votes || 0);
    if (votesDiff !== 0) return votesDiff;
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

function loadVotedIds() {
  try {
    const raw = localStorage.getItem(FEATURE_VOTES_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed.filter(Boolean) : []);
  } catch {
    return new Set();
  }
}

function saveVotedIds(idSet) {
  try {
    localStorage.setItem(FEATURE_VOTES_STORAGE_KEY, JSON.stringify(Array.from(idSet)));
  } catch {
    // Ignore storage quota / private-mode restrictions.
  }
}

const CATEGORY_BADGE_STYLES = {
  Idea: 'bg-amber-500/15 text-amber-700 border-amber-500/35',
  Scoring: 'bg-sky-500/15 text-sky-700 border-sky-500/35',
  RSVP: 'bg-emerald-500/15 text-emerald-700 border-emerald-500/35',
  'Private Hub': 'bg-purple-500/15 text-purple-700 border-purple-500/35',
  Bug: 'bg-rose-500/15 text-rose-700 border-rose-500/35'
};

const STATUS_BADGE_HTML = {
  planned: '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-sky-500/15 text-sky-700 border border-sky-500/30">Planned</span>',
  done: '<span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 border border-emerald-500/30">✓ Shipped</span>'
};

function ensureModal() {
  let modal = document.getElementById('feature-request-modal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'feature-request-modal';
  modal.className = 'fixed inset-0 bg-black/50 backdrop-blur-xs z-50 hidden flex items-start sm:items-center justify-center p-4 overflow-y-auto';
  modal.innerHTML = `
    <div class="bg-white border border-slate-200 rounded-2xl w-full max-w-md p-5 space-y-4 shadow-2xl my-auto text-left">
      <div class="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div class="flex items-center gap-2 min-w-0">
          <i class="fa-solid fa-lightbulb text-amber-500"></i>
          <h3 class="text-sm font-extrabold text-slate-900 truncate">Feature Requests &amp; Idea Board</h3>
        </div>
        <button type="button" id="frm-close" class="text-slate-400 hover:text-slate-700 p-1 rounded-lg transition cursor-pointer" aria-label="Close feature requests">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <form id="frm-form" class="space-y-3">
        <div>
          <label class="block text-xs font-bold text-slate-600 mb-1.5">Category</label>
          <div id="frm-categories" class="flex flex-wrap gap-1.5"></div>
        </div>

        <div>
          <div class="flex items-center justify-between mb-1">
            <label for="frm-message" class="text-xs font-bold text-slate-600">What would you like to see?</label>
            <span id="frm-char-count" class="text-[11px] font-mono text-slate-400">0 / ${FEATURE_MAX_CHARS}</span>
          </div>
          <textarea id="frm-message" rows="2" maxlength="${FEATURE_MAX_CHARS}"
            placeholder="e.g., Show personal best arrow average on the leaderboard..."
            class="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500"></textarea>
        </div>

        <div class="flex gap-2">
          <input id="frm-author" type="text" maxlength="${FEATURE_AUTHOR_MAX_CHARS}"
            placeholder="Your name (optional)"
            class="flex-1 min-w-0 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500" />
          <button id="frm-submit" type="submit"
            class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold transition shadow-sm cursor-pointer shrink-0">
            Submit
          </button>
        </div>

        <p id="frm-error" class="hidden text-xs font-semibold text-rose-600"></p>
        <p id="frm-success" class="hidden text-xs font-semibold text-emerald-700"></p>
        <p id="frm-quota" class="hidden text-[11px] font-medium text-slate-500"></p>
      </form>

      <div class="border-t border-slate-200 pt-3 space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-1.5">
            <span class="text-xs font-extrabold text-slate-700 uppercase tracking-wider">League Idea Board</span>
            <span id="frm-count" class="text-[11px] font-mono text-slate-400"></span>
          </div>
          <span class="text-[11px] text-slate-500">Tap 👍 to vote</span>
        </div>

        <div id="frm-filters" class="flex flex-wrap gap-1"></div>

        <div id="frm-list" class="space-y-2 max-h-72 overflow-y-auto pr-0.5"></div>
      </div>
    </div>
  `;

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
  modal.querySelector('#frm-close').addEventListener('click', () => {
    modal.classList.add('hidden');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      modal.classList.add('hidden');
    }
  });

  document.body.appendChild(modal);
  return modal;
}

export function initFeatureRequests({
  buttonId = 'feature-request-btn',
  bannerTextId = 'feature-request-banner-text',
  page = 'rsvp',
  fetchRequests,
  fetchIdeaCount,
  fetchDailyStatus,
  submitRequest,
  voteRequest,
  getDefaultAuthor
}) {
  const triggerBtn = document.getElementById(buttonId);
  if (!triggerBtn) return;

  let items = [];
  let dailyStatus = null;
  let selectedCategory = 'Idea';
  let activeFilter = 'All';
  let isLoading = false;
  let isSubmitting = false;
  const votingInFlight = new Set();
  const votedIds = loadVotedIds();

  function updateBannerState(count) {
    const n = Math.max(0, Math.floor(Number(count) || 0));
    const bannerText = document.getElementById(bannerTextId);
    if (n > 0) {
      if (bannerText) {
        bannerText.innerHTML = `
          <i class="fa-solid fa-lightbulb text-amber-400"></i>
          <span class="font-bold text-white">League Idea Board</span>
          <span class="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/35 tabular-nums">${escapeHtml(formatIdeaCountLabel(n))}</span>
        `;
      }
      triggerBtn.innerHTML = `
        <span>👍</span>
        <span>Vote or Suggest</span>
      `;
    } else {
      if (bannerText) {
        bannerText.innerHTML = `
          <i class="fa-solid fa-lightbulb text-amber-400"></i>
          <span>Have an idea to make the league app better?</span>
        `;
      }
      triggerBtn.innerHTML = `
        <i class="fa-solid fa-comment-dots text-amber-400"></i>
        <span>Request a Feature</span>
      `;
    }
  }

  function renderCategoryChips(modal) {
    const container = modal.querySelector('#frm-categories');
    container.innerHTML = FEATURE_CATEGORIES.map(cat => {
      const active = cat === selectedCategory;
      const cls = active
        ? 'bg-amber-500/20 text-amber-800 border-amber-500 font-extrabold'
        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 font-semibold';
      return `<button type="button" data-frm-cat="${escapeHtml(cat)}" class="text-xs px-2.5 py-1 rounded-lg border transition cursor-pointer ${cls}">${escapeHtml(cat)}</button>`;
    }).join('');
  }

  function renderFilterChips(modal) {
    const container = modal.querySelector('#frm-filters');
    if (items.length < 3) {
      container.innerHTML = '';
      return;
    }
    const filterOptions = ['All', ...FEATURE_CATEGORIES.filter(cat => items.some(i => i.category === cat))];
    if (filterOptions.length <= 2) {
      container.innerHTML = '';
      return;
    }
    container.innerHTML = filterOptions.map(opt => {
      const active = opt === activeFilter;
      const cls = active
        ? 'bg-slate-800 text-white border-slate-800 font-bold'
        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 font-medium';
      return `<button type="button" data-frm-filter="${escapeHtml(opt)}" class="text-[11px] px-2 py-0.5 rounded-full border transition cursor-pointer ${cls}">${escapeHtml(opt)}</button>`;
    }).join('');
  }

  function renderList(modal) {
    const listEl = modal.querySelector('#frm-list');
    const countEl = modal.querySelector('#frm-count');
    renderFilterChips(modal);

    if (isLoading) {
      countEl.textContent = '';
      listEl.innerHTML = `<div class="text-center py-6 text-xs text-slate-400">Loading ideas...</div>`;
      return;
    }

    const sorted = sortFeatureRequests(items);
    const visible = activeFilter === 'All'
      ? sorted
      : sorted.filter(item => item.category === activeFilter);

    countEl.textContent = items.length ? `(${items.length})` : '';

    if (visible.length === 0) {
      listEl.innerHTML = `
        <div class="text-center py-6 px-3 rounded-xl border border-dashed border-slate-200 text-xs text-slate-500">
          ${items.length === 0
            ? 'No ideas yet — be the first to suggest a feature for the league!'
            : 'No ideas in this category yet.'}
        </div>
      `;
      return;
    }

    listEl.innerHTML = visible.map(item => {
      const voted = votedIds.has(item.id);
      const catStyle = CATEGORY_BADGE_STYLES[item.category] || CATEGORY_BADGE_STYLES.Idea;
      const statusBadge = STATUS_BADGE_HTML[item.status] || '';
      const authorText = item.author ? escapeHtml(item.author) : 'Anonymous';
      const relTime = formatShortRelativeTime(item.created_at);
      const isDone = item.status === 'done';
      const voteBtnCls = voted
        ? 'bg-amber-500/20 border-amber-500 text-amber-800 font-extrabold'
        : 'bg-white border-slate-200 text-slate-700 hover:border-amber-400 font-bold';

      return `
        <div class="rounded-xl border border-slate-200 bg-slate-50/80 p-3 flex items-start justify-between gap-3 ${isDone ? 'opacity-75' : ''}">
          <div class="min-w-0 flex-1 space-y-1">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[10px] font-bold px-1.5 py-0.5 rounded border ${catStyle}">${escapeHtml(item.category)}</span>
              ${statusBadge}
              <span class="text-[11px] text-slate-500 truncate">${authorText}${relTime ? ` · ${escapeHtml(relTime)}` : ''}</span>
            </div>
            <p class="text-xs text-slate-800 leading-relaxed break-words">${escapeHtml(item.message)}</p>
          </div>
          <button type="button" data-frm-vote="${escapeHtml(item.id)}"
            aria-label="${voted ? 'Remove vote' : 'Upvote idea'}"
            class="shrink-0 px-2.5 py-1.5 rounded-lg border text-xs transition cursor-pointer flex items-center gap-1 tabular-nums ${voteBtnCls}">
            <span>👍</span>
            <span>${Math.max(0, Number(item.votes || 0))}</span>
          </button>
        </div>
      `;
    }).join('');
  }

  function showMessage(modal, { error = '', success = '' }) {
    const errEl = modal.querySelector('#frm-error');
    const okEl = modal.querySelector('#frm-success');
    if (error) {
      errEl.textContent = error;
      errEl.classList.remove('hidden');
    } else {
      errEl.classList.add('hidden');
    }
    if (success) {
      okEl.textContent = success;
      okEl.classList.remove('hidden');
    } else {
      okEl.classList.add('hidden');
    }
  }

  function renderDailyQuota(modal) {
    const quotaEl = modal.querySelector('#frm-quota');
    const submitBtn = modal.querySelector('#frm-submit');
    const msgInput = modal.querySelector('#frm-message');
    if (!quotaEl || !submitBtn) return;

    if (!dailyStatus) {
      quotaEl.classList.add('hidden');
      if (!isSubmitting) submitBtn.disabled = false;
      if (msgInput) msgInput.disabled = false;
      return;
    }

    const remaining = Math.max(0, Number(dailyStatus.remaining ?? 0));
    const limit = Number(dailyStatus.limit || FEATURE_DAILY_LIMIT);

    if (remaining <= 0) {
      quotaEl.textContent = `Daily submission limit reached (${limit}/day). You can still upvote existing ideas, or submit again tomorrow!`;
      quotaEl.className = 'text-[11px] font-semibold text-amber-700';
      submitBtn.disabled = true;
      submitBtn.classList.add('opacity-50', 'cursor-not-allowed');
      if (msgInput) msgInput.disabled = true;
    } else if (remaining <= 5) {
      quotaEl.textContent = `${remaining} of ${limit} new submissions remaining today.`;
      quotaEl.className = 'text-[11px] font-medium text-slate-500';
      if (!isSubmitting) submitBtn.disabled = false;
      submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
      if (msgInput) msgInput.disabled = false;
    } else {
      quotaEl.classList.add('hidden');
      if (!isSubmitting) submitBtn.disabled = false;
      submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
      if (msgInput) msgInput.disabled = false;
    }
  }

  async function refreshList(modal) {
    isLoading = true;
    renderList(modal);
    try {
      const [loadedItems, status] = await Promise.all([
        fetchRequests(),
        typeof fetchDailyStatus === 'function' ? fetchDailyStatus().catch(() => null) : Promise.resolve(null)
      ]);
      items = loadedItems;
      if (status) dailyStatus = status;
      updateBannerState(items.length);
    } catch (err) {
      console.warn('Could not load feature requests:', err);
      showMessage(modal, { error: 'Could not load ideas right now. Please try again.' });
    } finally {
      isLoading = false;
      renderList(modal);
      renderDailyQuota(modal);
    }
  }

  function bindModalEvents(modal) {
    if (modal.dataset.frmBound === '1') return;
    modal.dataset.frmBound = '1';

    const msgInput = modal.querySelector('#frm-message');
    const charCount = modal.querySelector('#frm-char-count');
    const authorInput = modal.querySelector('#frm-author');
    const submitBtn = modal.querySelector('#frm-submit');

    msgInput.addEventListener('input', () => {
      charCount.textContent = `${msgInput.value.length} / ${FEATURE_MAX_CHARS}`;
    });

    modal.querySelector('#frm-categories').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-frm-cat]');
      if (!btn) return;
      selectedCategory = normalizeFeatureCategory(btn.dataset.frmCat);
      renderCategoryChips(modal);
    });

    modal.querySelector('#frm-filters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-frm-filter]');
      if (!btn) return;
      activeFilter = btn.dataset.frmFilter;
      renderList(modal);
    });

    modal.querySelector('#frm-list').addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-frm-vote]');
      if (!btn) return;
      const id = btn.dataset.frmVote;
      if (!id || votingInFlight.has(id)) return;

      const item = items.find(i => i.id === id);
      if (!item) return;

      const alreadyVoted = votedIds.has(id);
      const delta = alreadyVoted ? -1 : 1;
      if (delta === -1 && Number(item.votes || 0) <= 0) {
        votedIds.delete(id);
        saveVotedIds(votedIds);
        renderList(modal);
        return;
      }

      // Optimistic update
      votingInFlight.add(id);
      const prevVotes = Number(item.votes || 0);
      item.votes = Math.max(0, prevVotes + delta);
      if (delta > 0) votedIds.add(id);
      else votedIds.delete(id);
      saveVotedIds(votedIds);
      renderList(modal);

      try {
        await voteRequest(id, delta);
      } catch (err) {
        // Roll back on failure
        item.votes = prevVotes;
        if (alreadyVoted) votedIds.add(id);
        else votedIds.delete(id);
        saveVotedIds(votedIds);
        renderList(modal);
        showMessage(modal, { error: 'Could not save vote. Please try again.' });
      } finally {
        votingInFlight.delete(id);
      }
    });

    modal.querySelector('#frm-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;
      showMessage(modal, {});

      let validated;
      try {
        validated = validateFeatureRequestInput({
          message: msgInput.value,
          category: selectedCategory,
          author: authorInput.value
        });
      } catch (err) {
        showMessage(modal, { error: err.message });
        return;
      }

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Saving...';

      try {
        const created = await submitRequest({ ...validated, page });
        votedIds.add(created.id);
        saveVotedIds(votedIds);
        items = [created, ...items.filter(i => i.id !== created.id)];
        if (created.dailyStatus) {
          dailyStatus = created.dailyStatus;
        } else if (dailyStatus) {
          dailyStatus = {
            ...dailyStatus,
            count: Number(dailyStatus.count || 0) + 1,
            remaining: Math.max(0, Number(dailyStatus.remaining || 0) - 1)
          };
        }
        msgInput.value = '';
        charCount.textContent = `0 / ${FEATURE_MAX_CHARS}`;
        activeFilter = 'All';
        renderList(modal);
        updateBannerState(items.length);
        showMessage(modal, { success: '✓ Added to the Idea Board! Thanks for the suggestion.' });
      } catch (err) {
        showMessage(modal, { error: err?.message || 'Could not submit request. Please try again.' });
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit';
        renderDailyQuota(modal);
      }
    });
  }

  triggerBtn.addEventListener('click', () => {
    const modal = ensureModal();
    bindModalEvents(modal);
    renderCategoryChips(modal);
    showMessage(modal, {});

    const authorInput = modal.querySelector('#frm-author');
    if (authorInput && !authorInput.value.trim() && typeof getDefaultAuthor === 'function') {
      const suggested = String(getDefaultAuthor() || '').trim();
      if (suggested) authorInput.value = suggested.slice(0, FEATURE_AUTHOR_MAX_CHARS);
    }

    modal.classList.remove('hidden');
    refreshList(modal);
  });

  if (typeof fetchIdeaCount === 'function') {
    Promise.resolve(fetchIdeaCount())
      .then(count => updateBannerState(count))
      .catch(() => {});
  }
}
