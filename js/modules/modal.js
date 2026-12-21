/**
 * Modal Module (彈窗控制模組 - 純 GPU 卡片座標平滑彈出/縮回動畫 + Microsoft Store 徽章自適應縮放)
 */
import { initMagneticButtons } from './microInteractions.js';
import { getIcon } from './icons.js';

let activeSourceElement = null;
let closeTimer = null;
let videoStartTimer = null;
let badgeResizeObserver = null;

/**
 * 確保 Microsoft Store 官方徽章 Web Component 腳本全站僅載入一次
 */
function ensureMsStoreBadgeScript() {
  const scriptSrc = 'https://get.microsoft.com/badge/ms-store-badge.bundled.js';
  if (document.querySelector(`script[src="${scriptSrc}"]`)) return;

  const script = document.createElement('script');
  script.type = 'module';
  script.src = scriptSrc;
  document.head.appendChild(script);
}

/**
 * 動態量測 <ms-store-badge> 真實寬高，確保桌面版絕對置中、手機版等比例縮小不裁切
 */
function setupMsStoreBadgeAutoFit(containerRoot) {
  if (badgeResizeObserver) {
    badgeResizeObserver.disconnect();
    badgeResizeObserver = null;
  }

  const wrap = containerRoot?.querySelector('.modal-ms-store-wrap');
  const badge = wrap?.querySelector('ms-store-badge');
  if (!wrap || !badge) return;

  const fitBadge = () => {
    const availWidth = wrap.clientWidth;
    if (!availWidth) return;

    // 暫時還原 scale(1) 量測 Shadow DOM 渲染後的真實寬高
    badge.style.transform = 'scale(1)';
    const rect = badge.getBoundingClientRect();
    const naturalW = rect.width || badge.offsetWidth || 375;
    const naturalH = rect.height || badge.offsetHeight || 135;

    // 桌面端鎖定在 275px 寬（介於原始 375px 與 small 之間），手機端若更窄則自動等比例縮小
    const targetMaxW = Math.min(availWidth, 275);
    const scale = Math.min(1, targetMaxW / naturalW);

    badge.style.transformOrigin = 'center center';
    badge.style.transform = `scale(${scale.toFixed(4)})`;
    wrap.style.height = `${Math.ceil(naturalH * scale)}px`;
  };

  fitBadge();

  // 等待 Web Component 外部腳本與字型載入完成後再次校準
  if (window.customElements?.whenDefined) {
    customElements.whenDefined('ms-store-badge').then(() => {
      requestAnimationFrame(fitBadge);
      setTimeout(fitBadge, 180);
    });
  }

  if (typeof ResizeObserver !== 'undefined') {
    badgeResizeObserver = new ResizeObserver(() => fitBadge());
    badgeResizeObserver.observe(wrap);
    badgeResizeObserver.observe(badge);
  }
}

/**
 * 計算由來源卡片中心指向 Modal 中心的純 GPU 位移與縮放起點（克制位移避免長距離飛躍感）
 */
function computeCardOriginTransform(modalCard, sourceEl) {
  if (!modalCard || !sourceEl || !document.body.contains(sourceEl)) {
    return 'translate3d(0, 20px, 0) scale(0.93)';
  }

  const sourceRect = sourceEl.getBoundingClientRect();
  if (sourceRect.width <= 0 || sourceRect.height <= 0) {
    return 'translate3d(0, 20px, 0) scale(0.93)';
  }

  const modalRect = modalCard.getBoundingClientRect();
  const sourceCenterX = sourceRect.left + sourceRect.width / 2;
  const sourceCenterY = sourceRect.top + sourceRect.height / 2;
  const modalCenterX = modalRect.left + modalRect.width / 2;
  const modalCenterY = modalRect.top + modalRect.height / 2;

  const dx = (sourceCenterX - modalCenterX) * 0.55;
  const dy = (sourceCenterY - modalCenterY) * 0.55;
  const rawScale = modalRect.width > 0 ? sourceRect.width / modalRect.width : 0.85;
  const scale = Math.max(0.76, Math.min(0.92, rawScale));

  return `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
}

/**
 * 停止並釋放彈窗內的預覽影片，避免關閉時佔用解碼或觸發網路中止錯誤
 */
function pauseModalVideos(modal) {
  clearTimeout(videoStartTimer);
  videoStartTimer = null;
  if (!modal) return;
  modal.querySelectorAll('video').forEach((v) => {
    try {
      v.pause();
    } catch {
      // 忽略暫停例外
    }
  });
}

export function initModal() {
  const modal = document.getElementById('tool-modal');
  const modalClose = document.getElementById('modal-close');

  if (!modal) return;

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

export function closeModal() {
  const modal = document.getElementById('tool-modal');
  const modalCard = modal?.querySelector('.modal-card');
  if (!modal || modal.style.display === 'none') return;

  clearTimeout(closeTimer);
  pauseModalVideos(modal);

  if (badgeResizeObserver) {
    badgeResizeObserver.disconnect();
    badgeResizeObserver = null;
  }

  const sourceEl = activeSourceElement;
  activeSourceElement = null;

  if (modalCard) {
    // 計算縮回目標方向（先確保量測的是自然居中位置）
    modalCard.style.transition = 'none';
    modalCard.style.transform = 'translate3d(0, 0, 0) scale(1)';
    const exitTransform = computeCardOriginTransform(modalCard, sourceEl);
    void modalCard.offsetWidth;

    modalCard.style.transition = 'transform 0.24s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease';
    modalCard.style.transform = exitTransform;
    modalCard.style.opacity = '0';
  }

  modal.classList.remove('active');
  document.body.classList.remove('modal-open');

  closeTimer = setTimeout(() => {
    modal.style.display = 'none';
    if (modalCard) {
      modalCard.style.transition = '';
      modalCard.style.transform = '';
      modalCard.style.opacity = '';
    }
  }, 250);
}

export function openCustomModal(htmlContent, sourceElement = null) {
  const modal = document.getElementById('tool-modal');
  const modalBody = document.getElementById('modal-body');
  const modalCard = modal?.querySelector('.modal-card');
  if (!modal || !modalBody || !modalCard) return;

  clearTimeout(closeTimer);
  pauseModalVideos(modal);

  if (modal.parentElement !== document.body) {
    document.body.appendChild(modal);
  }

  activeSourceElement = sourceElement;
  modalBody.innerHTML = htmlContent;

  // 先以無過渡的自然居中狀態量測目標座標，再設定從點擊圖卡出發的 GPU 起點
  modal.classList.remove('active');
  modal.style.display = 'flex';
  modalCard.style.transition = 'none';
  modalCard.style.transform = 'translate3d(0, 0, 0) scale(1)';
  modalCard.style.opacity = '0';

  const enterTransform = computeCardOriginTransform(modalCard, sourceElement);
  modalCard.style.transform = enterTransform;
  void modalCard.offsetWidth;

  // 啟動同步的純 GPU 展開動畫（遮罩、卡片、關閉按鈕 100% 同步進場）
  modalCard.style.transition = 'transform 0.34s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.24s ease-out';
  modalCard.style.transform = 'translate3d(0, 0, 0) scale(1)';
  modalCard.style.opacity = '1';
  modal.classList.add('active');
  document.body.classList.add('modal-open');

  initMagneticButtons(modalBody);
  setupMsStoreBadgeAutoFit(modalBody);

  // 等展開動畫大致穩定後再啟動預覽影片，避免首幀解碼影片造成卡頓
  const previewVideo = modalBody.querySelector('.modal-preview video');
  if (previewVideo) {
    videoStartTimer = setTimeout(() => {
      if (!modal.classList.contains('active')) return;
      const playPromise = previewVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }, 260);
  }
}

/**
 * 開啟工具詳情彈窗（同步渲染工具類型標籤、載具平台標籤，並支援 Microsoft Store 官方按鈕替換）
 */
export function openModal(tool, sourceElement = null) {
  let buttonHtml = `<a href="${tool.url || '#'}" target="_blank" rel="noopener noreferrer" class="modal-action-btn"><span>立即開啟工具</span>${getIcon('arrowRight')}</a>`;

  if (tool.status === 'maintenance') {
    buttonHtml = `<button class="modal-action-btn disabled" disabled type="button">系統維護中暫停使用</button>`;
  } else if (tool.status === 'coming_soon') {
    buttonHtml = `<button class="modal-action-btn disabled" disabled type="button">工具開發中，即將推出</button>`;
  } else if (tool.msStoreId) {
    ensureMsStoreBadgeScript();
    const safeTitle = String(tool.title || '').replace(/"/g, '&quot;');
    buttonHtml = `
      <div class="modal-ms-store-wrap">
        <ms-store-badge
          productid="${tool.msStoreId}"
          productname="${safeTitle}"
          window-mode="full"
          theme="dark"  
          size="large"
          language="zh-tw"
          animation="on">
        </ms-store-badge>
      </div>
    `;
  }

  const categoryBadgesHtml = (tool.categories || [])
    .map(c => `<span class="modal-category-badge">${c}</span>`)
    .join('');

  const platformBadgesHtml = (tool.platforms || [])
    .map(p => `<span class="modal-platform-badge">${p}</span>`)
    .join('');

  const contentHtml = `
    ${tool.preview ? `
      <div class="modal-preview">
        <img src="${tool.preview.image}" alt="${tool.title}" decoding="async" />
        ${tool.preview.video ? `<video src="${tool.preview.video}" loop muted playsinline preload="metadata"></video>` : ''}
      </div>
    ` : ''}

    <div class="modal-body-content">
      <div class="modal-header-info">
        <span class="modal-version-tag">${tool.version || 'V1.0.0'}</span>
      </div>
      <h2 class="modal-title">${tool.title}</h2>
      
      <div class="modal-platforms">
        ${categoryBadgesHtml}
        ${platformBadgesHtml}
      </div>

      <p class="modal-description">${tool.description || '暫無詳細說明。'}</p>
      
      ${tool.features && tool.features.length > 0 ? `
        <div class="modal-features">
          <h3>主要特色與課堂功能</h3>
          <ul>
            ${tool.features.map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      ${buttonHtml}
    </div>
  `;

  openCustomModal(contentHtml, sourceElement);
}