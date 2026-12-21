/**
 * 全站教學工具搜尋面板模組 (支援即時關鍵字與快速分類搜尋、鍵盤上下鍵選擇與快速開啟工具彈窗)
 */
import { openModal } from './modal.js';
import { getIcon } from './icons.js';

let cachedTools = null;
let isPaletteOpen = false;
let selectedIndex = 0;
let currentResults = [];

const QUICK_KEYWORDS = ['數學', '國語', '音樂', '遊戲', '備課工具', '電子白板'];

async function getToolsData() {
  if (cachedTools) return cachedTools;
  try {
    const res = await fetch('data/tools.json');
    if (!res.ok) throw new Error('讀取 tools.json 失敗');
    cachedTools = await res.json();
    return cachedTools;
  } catch (err) {
    console.error('搜尋面板載入工具資料失敗：', err);
    return [];
  }
}

export function initCommandPalette() {
  const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
  const shortcutLabel = isMac ? '⌘K' : 'Ctrl K';

  // 1. 在導覽列植入極簡搜尋按鈕
  const navLinks = document.getElementById('nav-links');
  if (navLinks && !document.getElementById('nav-cmd-trigger')) {
    const li = document.createElement('li');
    li.className = 'nav-cmd-item';
    li.innerHTML = `
      <button type="button" id="nav-cmd-trigger" class="nav-cmd-btn" aria-label="搜尋教學工具 (${shortcutLabel})">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </svg>
        <span class="nav-cmd-text">搜尋</span>
        <kbd class="nav-cmd-kbd">${shortcutLabel}</kbd>
      </button>
    `;
    navLinks.appendChild(li);

    li.querySelector('#nav-cmd-trigger').addEventListener('click', () => {
      openCommandPalette();
    });
  }

  if (document.getElementById('cmd-palette-overlay')) return;

  // 2. 建立簡潔教學工具搜尋視窗 DOM
  const overlay = document.createElement('div');
  overlay.id = 'cmd-palette-overlay';
  overlay.className = 'cmd-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', '搜尋教學工具');

  const quickChipsHtml = QUICK_KEYWORDS
    .map((kw) => `<button type="button" class="cmd-quick-chip" data-keyword="${escapeHtml(kw)}">${escapeHtml(kw)}</button>`)
    .join('');

  overlay.innerHTML = `
    <div class="cmd-dialog">
      <div class="cmd-input-wrapper">
        <svg class="cmd-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </svg>
        <input type="text" id="cmd-search-input" class="cmd-input" placeholder="搜尋教學工具（如：數學、音樂、計時、電子白板）" autocomplete="off" spellcheck="false" />
        <button type="button" id="cmd-clear-btn" class="cmd-clear-btn" aria-label="清除搜尋文字" style="display: none;">清除</button>
        <button type="button" id="cmd-close-btn" class="cmd-close-btn" aria-label="關閉搜尋視窗">&times;</button>
      </div>
      <div class="cmd-quick-bar" id="cmd-quick-bar" aria-label="常用關鍵字">
        ${quickChipsHtml}
      </div>
      <div class="cmd-results" id="cmd-results-list"></div>
    </div>
  `;

  document.body.appendChild(overlay);

  const input = document.getElementById('cmd-search-input');
  const resultsList = document.getElementById('cmd-results-list');
  const closeBtn = document.getElementById('cmd-close-btn');
  const clearBtn = document.getElementById('cmd-clear-btn');
  const quickBar = document.getElementById('cmd-quick-bar');

  const syncQuickChips = (query) => {
    const trimmed = query.trim();
    if (clearBtn) {
      clearBtn.style.display = trimmed.length > 0 ? 'inline-flex' : 'none';
    }
    if (quickBar) {
      quickBar.querySelectorAll('.cmd-quick-chip').forEach((chip) => {
        chip.classList.toggle('is-active', chip.dataset.keyword === trimmed);
      });
    }
  };

  const renderResults = async (query = '') => {
    syncQuickChips(query);
    const tools = await getToolsData();
    const q = query.trim().toLowerCase();

    const matchedTools = tools
      .filter((t) => {
        if (!q) return true;
        const haystack = [
          t.title,
          t.description,
          ...(t.categories || []),
          ...(t.platforms || []),
          ...(t.features || [])
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      })
      .map((tool) => ({
        id: tool.id,
        title: tool.title,
        subtitle: tool.description || '點擊查看工具介紹與使用方式',
        primaryCategory: (tool.categories && tool.categories[0]) || '',
        status: tool.status,
        thumb: tool.preview?.image || '',
        action: () => openModal(tool)
      }));

    currentResults = matchedTools;
    selectedIndex = 0;

    if (!currentResults.length) {
      resultsList.innerHTML = `
        <div class="cmd-empty">
          找不到與「<strong>${escapeHtml(query.trim())}</strong>」相符的教學工具
        </div>
      `;
      return;
    }

    const countLabel = q ? `找到 ${matchedTools.length} 款符合的工具` : `全部教學工具 (${matchedTools.length})`;
    let html = `<div class="cmd-group-label">${countLabel}</div>`;

    matchedTools.forEach((item, idx) => {
      const isActive = idx === selectedIndex ? 'is-selected' : '';
      const statusTag =
        item.status === 'maintenance'
          ? '<span class="cmd-status-pill is-maint">維護中</span>'
          : item.status === 'coming_soon'
          ? '<span class="cmd-status-pill is-soon">即將推出</span>'
          : '';

      const categoryTag = item.primaryCategory
        ? `<span class="cmd-item-category">${escapeHtml(item.primaryCategory)}</span>`
        : '';

      html += `
        <div class="cmd-item ${isActive}" data-cmd-idx="${idx}">
          ${item.thumb ? `<img src="${item.thumb}" alt="" class="cmd-item-thumb" loading="lazy" decoding="async" />` : `<div class="cmd-item-icon">${getIcon('toolbox')}</div>`}
          <div class="cmd-item-info">
            <div class="cmd-item-title-row">
              <span class="cmd-item-title">${escapeHtml(item.title)}</span>${statusTag}
            </div>
            <div class="cmd-item-sub">${escapeHtml(item.subtitle)}</div>
          </div>
          <div class="cmd-item-meta">
            ${categoryTag}
            <svg class="cmd-item-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </div>
        </div>
      `;
    });

    resultsList.innerHTML = html;

    resultsList.querySelectorAll('.cmd-item').forEach((el) => {
      const idx = Number(el.dataset.cmdIdx);
      el.addEventListener('mouseenter', () => {
        selectedIndex = idx;
        updateSelectionHighlight();
      });
      el.addEventListener('click', () => {
        executeItem(idx);
      });
    });
  };

  const updateSelectionHighlight = () => {
    const items = resultsList.querySelectorAll('.cmd-item');
    items.forEach((el, idx) => {
      if (idx === selectedIndex) {
        el.classList.add('is-selected');
        el.scrollIntoView({ block: 'nearest' });
      } else {
        el.classList.remove('is-selected');
      }
    });
  };

  const executeItem = (idx) => {
    const target = currentResults[idx];
    if (!target) return;
    closeCommandPalette();
    setTimeout(() => {
      target.action();
    }, 100);
  };

  function openCommandPalette() {
    if (isPaletteOpen) return;
    isPaletteOpen = true;
    overlay.style.display = 'flex';
    input.value = '';
    renderResults('');

    requestAnimationFrame(() => {
      overlay.classList.add('is-open');
      document.body.classList.add('cmd-open');
      input.focus();
    });
  }

  function closeCommandPalette() {
    if (!isPaletteOpen) return;
    isPaletteOpen = false;
    overlay.classList.remove('is-open');
    document.body.classList.remove('cmd-open');
    setTimeout(() => {
      overlay.style.display = 'none';
    }, 200);
  }

  input.addEventListener('input', (e) => {
    renderResults(e.target.value);
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      renderResults('');
      input.focus();
    });
  }

  if (quickBar) {
    quickBar.addEventListener('click', (e) => {
      const chip = e.target.closest('.cmd-quick-chip');
      if (!chip) return;
      const kw = chip.dataset.keyword || '';
      input.value = input.value.trim() === kw ? '' : kw;
      renderResults(input.value);
      input.focus();
    });
  }

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentResults.length > 0) {
        selectedIndex = (selectedIndex + 1) % currentResults.length;
        updateSelectionHighlight();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentResults.length > 0) {
        selectedIndex = (selectedIndex - 1 + currentResults.length) % currentResults.length;
        updateSelectionHighlight();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeItem(selectedIndex);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeCommandPalette();
    }
  });

  closeBtn.addEventListener('click', closeCommandPalette);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeCommandPalette();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isPaletteOpen) {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
    }
  });
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
