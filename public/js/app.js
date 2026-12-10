import { CHARACTER_CATEGORIES, GENRE_OPTIONS, createBodyContext } from './data.js';

const STORAGE_KEY = 'dads_character_sheet_mock_v3';

// Flat lookup of all fields
const ALL_FIELDS = CHARACTER_CATEGORIES.flatMap((cat) =>
  cat.fields.map((field) => ({ ...field, categoryId: cat.id, categoryTitle: cat.title }))
);

const state = {
  genre: 'all',
  copyFormat: 'plain',
  values: {},
  locked: {} // fieldId -> boolean (true = pre-filled or manually locked, excluded from random generation)
};

let toastTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed.genre) state.genre = parsed.genre;
    if (parsed.copyFormat) state.copyFormat = parsed.copyFormat;
    if (parsed.values && typeof parsed.values === 'object') state.values = parsed.values;
    if (parsed.locked && typeof parsed.locked === 'object') state.locked = parsed.locked;
  } catch {
    // ignore storage errors
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

function showToast(title, message, type = 'success') {
  const container = document.getElementById('toast-region');
  if (!container) return;

  const iconSvg =
    type === 'success'
      ? '<svg class="dads-notification-banner__icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20Zm-1.1-6.2 6.3-6.3-1.4-1.4-4.9 4.9-2.3-2.3-1.4 1.4 3.7 3.7Z" fill="currentcolor"/></svg>'
      : '<svg class="dads-notification-banner__icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2v6Zm0-8h-2V7h2v2Z" fill="currentcolor"/></svg>';

  container.innerHTML = `
    <div class="dads-notification-banner app-toast" data-style="color-chip" data-type="${type}" role="status">
      <div class="dads-notification-banner__heading">
        ${iconSvg}
        <span class="dads-notification-banner__heading-text">${escapeHtml(title)}</span>
      </div>
      <div class="dads-notification-banner__body">
        <p style="margin:0;">${escapeHtml(message)}</p>
      </div>
    </div>
  `;

  const toastEl = container.querySelector('.app-toast');
  requestAnimationFrame(() => {
    toastEl?.classList.add('app-toast--visible');
  });

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl?.classList.remove('app-toast--visible');
    setTimeout(() => {
      if (container.contains(toastEl)) {
        container.innerHTML = '';
      }
    }, 220);
  }, 2800);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildCopyText() {
  const format = state.copyFormat;
  const genreLabel = GENRE_OPTIONS.find((g) => g.value === state.genre)?.label || '';
  const charName = (state.values.name || '').trim() || '（名前未設定）';

  if (format === 'markdown') {
    const lines = [`# キャラクターシート：${charName}`, `> ジャンル設定：${genreLabel}`, ''];
    for (const cat of CHARACTER_CATEGORIES) {
      lines.push(`## ${cat.title}`);
      for (const field of cat.fields) {
        const val = (state.values[field.id] || '').trim() || '（未入力）';
        lines.push(`- **${field.label}**：${val.replace(/\n/g, ' ')}`);
      }
      lines.push('');
    }
    return lines.join('\n').trim();
  }

  if (format === 'compact') {
    const lines = [`【キャラシート】${charName}`];
    for (const cat of CHARACTER_CATEGORIES) {
      for (const field of cat.fields) {
        const val = (state.values[field.id] || '').trim();
        if (val) {
          lines.push(`・${field.label}：${val.replace(/\n/g, ' ')}`);
        }
      }
    }
    return lines.join('\n');
  }

  // plain text (default)
  const lines = [
    '========================================',
    `キャラクターシート：${charName}`,
    '========================================',
    ''
  ];
  for (const cat of CHARACTER_CATEGORIES) {
    lines.push(`【${cat.title}】`);
    for (const field of cat.fields) {
      const val = (state.values[field.id] || '').trim() || '（未入力）';
      lines.push(`・${field.label}：${val}`);
    }
    lines.push('');
  }
  return lines.join('\n').trim();
}

function updateStatsAndPreview() {
  const totalCount = ALL_FIELDS.length;
  let filledCount = 0;
  let lockedCount = 0;

  for (const field of ALL_FIELDS) {
    if ((state.values[field.id] || '').trim() !== '') filledCount++;
    if (state.locked[field.id]) lockedCount++;
  }

  const targetCount = totalCount - lockedCount;

  const elHeaderBadge = document.getElementById('header-total-badge');
  const elTotal = document.getElementById('stat-total');
  const elFilled = document.getElementById('stat-filled');
  const elLocked = document.getElementById('stat-locked');
  const elTarget = document.getElementById('stat-target');

  if (elHeaderBadge) elHeaderBadge.textContent = `全${totalCount}項目対応`;
  if (elTotal) elTotal.textContent = `${totalCount}項目`;
  if (elFilled) elFilled.textContent = `${filledCount} / ${totalCount}`;
  if (elLocked) elLocked.textContent = `${lockedCount}項目`;
  if (elTarget) elTarget.textContent = `${targetCount}項目`;

  // Update category lock counters
  for (const cat of CHARACTER_CATEGORIES) {
    const catLocked = cat.fields.filter((f) => state.locked[f.id]).length;
    const badge = document.getElementById(`cat-badge-${cat.id}`);
    if (badge) {
      badge.textContent = `固定 ${catLocked} / ${cat.fields.length}`;
      badge.setAttribute('data-color', catLocked > 0 ? 'blue' : 'gray');
    }
  }

  // Update preview textarea
  const previewEl = document.getElementById('copy-preview-output');
  if (previewEl) {
    previewEl.value = buildCopyText();
  }
}

function updateFieldUI(fieldId, pulse = false) {
  const wrapper = document.getElementById(`field-card-${fieldId}`);
  const input = document.getElementById(`input-${fieldId}`);
  const lockBtn = document.getElementById(`lock-btn-${fieldId}`);
  const statusChip = document.getElementById(`status-chip-${fieldId}`);

  if (!wrapper || !input || !lockBtn || !statusChip) return;

  const isLocked = Boolean(state.locked[fieldId]);
  const val = state.values[fieldId] ?? '';

  if (input.value !== val) {
    input.value = val;
  }

  wrapper.classList.toggle('app-field--locked', isLocked);
  lockBtn.setAttribute('aria-pressed', String(isLocked));
  lockBtn.textContent = isLocked ? '固定中（除外）' : '固定する';

  if (isLocked) {
    statusChip.textContent = '事前入力・固定';
    statusChip.setAttribute('data-style', 'filled-2');
    statusChip.setAttribute('data-color', 'blue');
  } else if (val.trim() !== '') {
    statusChip.textContent = 'ランダム生成済';
    statusChip.setAttribute('data-style', 'outlined');
    statusChip.setAttribute('data-color', 'green');
  } else {
    statusChip.textContent = '未入力（抽選対象）';
    statusChip.setAttribute('data-style', 'outlined');
    statusChip.setAttribute('data-color', 'gray');
  }

  if (pulse) {
    wrapper.classList.remove('app-field--updated');
    void wrapper.offsetWidth;
    wrapper.classList.add('app-field--updated');
  }
}

function generateAllUnlocked() {
  let updated = 0;
  let skipped = 0;
  const bodyCtx = createBodyContext({
    height: state.locked.height ? state.values.height : '',
    weight: state.locked.weight ? state.values.weight : ''
  });

  for (const field of ALL_FIELDS) {
    if (state.locked[field.id]) {
      skipped++;
      continue;
    }
    state.values[field.id] = field.generate(state.genre, bodyCtx);
    updateFieldUI(field.id, true);
    updated++;
  }

  saveState();
  updateStatsAndPreview();

  if (updated === 0) {
    showToast('抽選対象がありません', 'すべての項目が固定されています。固定を解除してから再実行してください。', 'info-1');
  } else {
    showToast(
      'ランダム生成しました',
      `${updated}項目を生成しました（事前入力・固定済みの${skipped}項目は除外しました）。`,
      'success'
    );
  }
}

function generateCategoryUnlocked(categoryId) {
  const cat = CHARACTER_CATEGORIES.find((c) => c.id === categoryId);
  if (!cat) return;

  let updated = 0;
  let skipped = 0;
  const bodyCtx = createBodyContext({
    height: state.values.height || '',
    weight: state.values.weight || ''
  });

  for (const field of cat.fields) {
    if (state.locked[field.id]) {
      skipped++;
      continue;
    }
    state.values[field.id] = field.generate(state.genre, bodyCtx);
    updateFieldUI(field.id, true);
    updated++;
  }

  saveState();
  updateStatsAndPreview();

  if (updated === 0) {
    showToast('抽選対象がありません', `${cat.title}はすべての項目が固定されています。`, 'info-1');
  } else {
    showToast(
      `${cat.title}を生成しました`,
      `${updated}項目を生成（${skipped}項目を除外）しました。`,
      'success'
    );
  }
}

function rerollSingleField(fieldId) {
  const field = ALL_FIELDS.find((f) => f.id === fieldId);
  if (!field) return;

  const bodyCtx = createBodyContext({
    height: fieldId === 'height' ? '' : (state.values.height || ''),
    weight: fieldId === 'weight' ? '' : (state.values.weight || '')
  });

  state.locked[fieldId] = false;
  state.values[fieldId] = field.generate(state.genre, bodyCtx);
  updateFieldUI(fieldId, true);
  saveState();
  updateStatsAndPreview();
}

function toggleLock(fieldId) {
  state.locked[fieldId] = !state.locked[fieldId];
  updateFieldUI(fieldId, false);
  saveState();
  updateStatsAndPreview();
}

function unlockAllFields() {
  for (const field of ALL_FIELDS) {
    state.locked[field.id] = false;
    updateFieldUI(field.id, false);
  }
  saveState();
  updateStatsAndPreview();
  showToast('固定をすべて解除しました', `全${ALL_FIELDS.length}項目がランダム生成の対象になりました。`, 'info-1');
}

function clearAllFields() {
  for (const field of ALL_FIELDS) {
    state.values[field.id] = '';
    state.locked[field.id] = false;
    updateFieldUI(field.id, false);
  }
  saveState();
  updateStatsAndPreview();
  showToast('入力をすべてクリアしました', 'すべての項目と固定状態をリセットしました。', 'info-1');
}

async function copySheetToClipboard() {
  const text = buildCopyText();
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const previewEl = document.getElementById('copy-preview-output');
      if (previewEl) {
        previewEl.select();
        document.execCommand('copy');
      }
    }
    showToast('クリップボードにコピーしました', 'そのままメモ帳・Discord・SNS・TRPGツールに貼り付けできます。', 'success');
  } catch {
    showToast('コピーに失敗しました', '下部のプレビュー欄から手動で選択してコピーしてください。', 'warning');
  }
}

function renderCategories() {
  const root = document.getElementById('categories-root');
  const navLinks = document.getElementById('quick-nav-links');
  if (!root || !navLinks) return;

  navLinks.innerHTML = CHARACTER_CATEGORIES.map(
    (cat) => `
      <a class="dads-button" data-type="outline" data-size="xs" href="#cat-${cat.id}">
        ${escapeHtml(cat.title)}
      </a>
    `
  ).join('');

  root.innerHTML = CHARACTER_CATEGORIES.map((cat) => {
    const fieldsHtml = cat.fields
      .map((field) => {
        const inputId = `input-${field.id}`;
        const controlHtml =
          field.type === 'textarea'
            ? `<div class="dads-textarea">
                 <textarea id="${inputId}" class="dads-textarea__textarea" rows="3" placeholder="${escapeHtml(field.placeholder)}"></textarea>
               </div>`
            : `<div class="dads-input-text">
                 <input id="${inputId}" class="dads-input-text__input" data-size="md" type="text" placeholder="${escapeHtml(field.placeholder)}" />
               </div>`;

        return `
          <div class="app-field ${field.wide ? 'app-field--wide' : ''}" id="field-card-${field.id}">
            <div class="app-field__top">
              <div class="app-field__label-wrap">
                <label class="app-field__label" for="${inputId}">${escapeHtml(field.label)}</label>
                <span id="status-chip-${field.id}" class="dads-chip-label" data-style="outlined" data-color="gray">未入力（抽選対象）</span>
              </div>
              <div class="app-field__actions">
                <button type="button" id="lock-btn-${field.id}" class="app-mini-btn" data-action="lock" data-field-id="${field.id}" aria-pressed="false">
                  固定する
                </button>
                <button type="button" class="app-mini-btn" data-action="reroll" data-field-id="${field.id}" aria-label="${escapeHtml(field.label)}を個別ランダム生成">
                  再抽選
                </button>
              </div>
            </div>
            ${controlHtml}
          </div>
        `;
      })
      .join('');

    return `
      <section class="app-category" id="cat-${cat.id}" aria-labelledby="heading-${cat.id}">
        <div class="app-category__header">
          <div class="app-category__title-group">
            <h2 id="heading-${cat.id}" class="dads-heading" data-size="24" data-chip style="margin:0;">
              ${escapeHtml(cat.title)}
            </h2>
            <span id="cat-badge-${cat.id}" class="dads-chip-label" data-style="filled-1" data-color="gray">固定 0 / ${cat.fields.length}</span>
          </div>
          <div class="app-category__controls">
            <button type="button" class="dads-button" data-type="outline" data-size="sm" data-action="generate-category" data-category-id="${cat.id}">
              このカテゴリをランダム生成
            </button>
          </div>
        </div>
        <div class="app-field-grid">
          ${fieldsHtml}
        </div>
      </section>
    `;
  }).join('');

  // Bind input events (typing automatically marks as pre-filled & locked!)
  for (const field of ALL_FIELDS) {
    const input = document.getElementById(`input-${field.id}`);
    if (!input) continue;

    input.addEventListener('input', (e) => {
      const val = e.target.value;
      state.values[field.id] = val;
      // Auto-lock when user types content; auto-unlock when user empties it
      state.locked[field.id] = val.trim().length > 0;
      updateFieldUI(field.id, false);
      saveState();
      updateStatsAndPreview();
    });

    updateFieldUI(field.id, false);
  }

  // Event delegation for field and category buttons
  root.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'lock') {
      toggleLock(btn.dataset.fieldId);
    } else if (action === 'reroll') {
      rerollSingleField(btn.dataset.fieldId);
    } else if (action === 'generate-category') {
      generateCategoryUnlocked(btn.dataset.categoryId);
    }
  });
}

function initControls() {
  const genreSelect = document.getElementById('genre-select');
  if (genreSelect) {
    genreSelect.innerHTML = GENRE_OPTIONS.map(
      (opt) => `<option value="${opt.value}">${escapeHtml(opt.label)}</option>`
    ).join('');
    genreSelect.value = state.genre;
    genreSelect.addEventListener('change', (e) => {
      state.genre = e.target.value;
      saveState();
      updateStatsAndPreview();
    });
  }

  const formatSelect = document.getElementById('copy-format-select');
  if (formatSelect) {
    formatSelect.value = state.copyFormat;
    formatSelect.addEventListener('change', (e) => {
      state.copyFormat = e.target.value;
      saveState();
      updateStatsAndPreview();
    });
  }

  document.querySelectorAll('[data-action="generate-all"]').forEach((btn) => {
    btn.addEventListener('click', generateAllUnlocked);
  });

  document.querySelectorAll('[data-action="copy-sheet"]').forEach((btn) => {
    btn.addEventListener('click', copySheetToClipboard);
  });

  document.getElementById('btn-unlock-all')?.addEventListener('click', unlockAllFields);
  document.getElementById('btn-clear-all')?.addEventListener('click', clearAllFields);
}

function init() {
  loadState();
  renderCategories();
  initControls();
  updateStatsAndPreview();
}

document.addEventListener('DOMContentLoaded', init);
