// Compact icon-only header sync badge + clickable details modal for the
// automated nightly Firestore backup heartbeat (app_state/backup_status).

export const BACKUP_STALE_HOURS = 36;

export function formatRelativeTime(isoString, nowMs = Date.now()) {
  if (!isoString) return 'never';
  const ts = Date.parse(isoString);
  if (!Number.isFinite(ts)) return 'unknown';
  const diffMs = Math.max(0, nowMs - ts);
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 2) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 48) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function classifyBackupStatus(data, nowMs = Date.now()) {
  if (!data || !data.last_backup_at) {
    return {
      state: 'stale',
      relative: 'never',
      title: 'Backup Status Unavailable',
      tooltip: 'Backup status not yet recorded',
      note: 'No backup heartbeat has been recorded yet. Run the Firestore Backup workflow in your private backup repository.'
    };
  }

  const ts = Date.parse(data.last_backup_at);
  const ageHours = Number.isFinite(ts) ? (nowMs - ts) / 3_600_000 : Infinity;
  const relative = formatRelativeTime(data.last_backup_at, nowMs);

  if (data.shrink_detected) {
    const details = Array.isArray(data.shrink_summary) && data.shrink_summary.length > 0
      ? ` (${data.shrink_summary.join(', ')})`
      : '';
    return {
      state: 'alert',
      relative,
      title: 'Score Drop Detected',
      tooltip: `Alert: Score count dropped in last backup (${relative})`,
      note: `A score collection lost documents in the latest backup${details}. Previous scores are preserved in Git history and can be restored anytime.`
    };
  }

  if (ageHours > BACKUP_STALE_HOURS) {
    return {
      state: 'stale',
      relative,
      title: `Backup Overdue (${relative})`,
      tooltip: `Backup overdue — last synced ${relative}`,
      note: 'No backup has completed in over 36 hours. Check the Actions tab in your private backup repository to make sure the schedule is active.'
    };
  }

  return {
    state: 'healthy',
    relative,
    title: `Backed Up ${relative}`,
    tooltip: `Scores backed up ${relative} (${Number(data.total_documents || 0).toLocaleString()} records)`,
    note: 'All league and Private Hub scores are safely backed up to your private GitHub repository. Automatic sync runs nightly.'
  };
}

const SYNC_SVG = `<svg viewBox="0 0 24 24" class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`;

const STATE_STYLES = {
  healthy: {
    btn: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/35 hover:bg-emerald-500/20',
    dot: '<span class="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white"></span>',
    badge: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30',
    emoji: '✅'
  },
  stale: {
    btn: 'bg-amber-500/15 text-amber-600 border-amber-500/45 hover:bg-amber-500/25',
    dot: '<span class="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-500 ring-2 ring-white"></span>',
    badge: 'bg-amber-500/15 text-amber-700 border-amber-500/35',
    emoji: '⚠️'
  },
  alert: {
    btn: 'bg-rose-500/15 text-rose-600 border-rose-500/50 hover:bg-rose-500/25',
    dot: '<span class="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-rose-500 animate-ping"></span><span class="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white"></span>',
    badge: 'bg-rose-500/15 text-rose-700 border-rose-500/35',
    emoji: '🚨'
  }
};

function formatLocalTimestamp(isoString) {
  if (!isoString) return '—';
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
}

function ensureModal() {
  let modal = document.getElementById('backup-status-modal');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'backup-status-modal';
  modal.className = 'fixed inset-0 bg-black/50 backdrop-blur-xs z-50 hidden flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="bg-white border border-slate-200 rounded-2xl w-full max-w-sm p-4 space-y-3 shadow-2xl text-left">
      <div class="flex items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
        <div class="flex items-center gap-2 min-w-0">
          <span id="bsm-emoji" class="text-base leading-none">✅</span>
          <h3 id="bsm-title" class="text-sm font-extrabold text-slate-900 truncate">Backup Status</h3>
        </div>
        <button type="button" id="bsm-close" class="text-slate-400 hover:text-slate-700 p-1 rounded-lg transition" aria-label="Close backup status">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="flex items-center justify-between text-xs">
        <span class="text-slate-500 font-medium">Last Sync</span>
        <span id="bsm-time" class="font-mono font-semibold text-slate-700">—</span>
      </div>

      <p id="bsm-note" class="text-xs text-slate-600 leading-relaxed"></p>

      <div class="grid grid-cols-3 gap-2 pt-0.5">
        <div class="rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 text-center">
          <div id="bsm-events" class="text-sm font-extrabold text-slate-900 tabular-nums">—</div>
          <div class="text-[11px] text-slate-500 font-medium">League Nights</div>
        </div>
        <div class="rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 text-center">
          <div id="bsm-ends" class="text-sm font-extrabold text-slate-900 tabular-nums">—</div>
          <div class="text-[11px] text-slate-500 font-medium">League Ends</div>
        </div>
        <div class="rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 text-center">
          <div id="bsm-private" class="text-sm font-extrabold text-slate-900 tabular-nums">—</div>
          <div class="text-[11px] text-slate-500 font-medium">Private Hub</div>
        </div>
      </div>

      <div class="flex items-center justify-between pt-1 text-[11px] text-slate-500 border-t border-slate-100">
        <span>Total backed up</span>
        <span id="bsm-total" class="font-mono font-bold text-slate-700">—</span>
      </div>
    </div>
  `;

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
  modal.querySelector('#bsm-close').addEventListener('click', () => {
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

export async function initBackupStatus({ buttonId = 'backup-status-btn', fetchBackupStatus }) {
  const btn = document.getElementById(buttonId);
  if (!btn) return;

  let latestData = null;

  function renderButton(data) {
    const info = classifyBackupStatus(data);
    const style = STATE_STYLES[info.state];
    btn.className = `relative inline-flex items-center justify-center w-6 h-6 rounded-full border transition cursor-pointer shrink-0 ${style.btn}`;
    btn.title = info.tooltip;
    btn.setAttribute('aria-label', info.tooltip);
    btn.innerHTML = SYNC_SVG + style.dot;
    btn.classList.remove('hidden');
  }

  function openModal() {
    const modal = ensureModal();
    const info = classifyBackupStatus(latestData);
    const style = STATE_STYLES[info.state];

    modal.querySelector('#bsm-emoji').textContent = style.emoji;
    modal.querySelector('#bsm-title').textContent = info.title;
    modal.querySelector('#bsm-time').textContent = formatLocalTimestamp(latestData?.last_backup_at);
    modal.querySelector('#bsm-note').textContent = info.note;
    modal.querySelector('#bsm-events').textContent = latestData ? Number(latestData.league_events ?? 0).toLocaleString() : '—';
    modal.querySelector('#bsm-ends').textContent = latestData ? Number(latestData.league_ends ?? 0).toLocaleString() : '—';
    modal.querySelector('#bsm-private').textContent = latestData ? Number(latestData.private_sessions ?? 0).toLocaleString() : '—';
    modal.querySelector('#bsm-total').textContent = latestData ? `${Number(latestData.total_documents ?? 0).toLocaleString()} records` : '—';

    modal.classList.remove('hidden');
  }

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    openModal();
  });

  try {
    latestData = await fetchBackupStatus();
    renderButton(latestData);
  } catch (err) {
    console.warn('Could not load backup status:', err);
  }
}
