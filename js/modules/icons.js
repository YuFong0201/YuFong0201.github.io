/**
 * 全站自繪 SVG 圖示庫 (Custom Hand-Crafted Duotone SVG Icons)
 * 統一 24x24 網格、圓角筆觸與品牌雙色點綴（湖水藍 #009FB7 / 珊瑚紅 #FE4A49 / 暖琥珀 #F59E0B）
 */

export const ICONS = {
  // 📢 最新公告（手繪大聲公）
  megaphone: `
    <svg class="ui-icon ui-icon-megaphone" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 10.5h3.2l8.8-4.5v12l-8.8-4.5H4.5a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2Z" fill="rgba(0, 159, 183, 0.14)" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M7.7 13.5 9.2 19a1.4 1.4 0 0 0 1.35 1h.75a1.2 1.2 0 0 0 1.15-1.52L11.3 14.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M16.5 9.8a2.2 2.2 0 0 1 0 4.4" stroke="#FE4A49" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M19.5 8a4.8 4.8 0 0 1 0 8" stroke="#FE4A49" stroke-width="1.9" stroke-linecap="round"/>
    </svg>
  `,

  // 📜 更新歷史（手繪捲軸）
  scroll: `
    <svg class="ui-icon ui-icon-scroll" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6.5 4.5h11a2 2 0 0 1 2 2v11.5a2 2 0 0 1-2 2h-11V4.5Z" fill="rgba(0, 159, 183, 0.12)"/>
      <path d="M8 4h10a2 2 0 0 1 2 2v1.5a1.5 1.5 0 0 1-1.5 1.5H17" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M6 17.5V6a2 2 0 0 1 2-2 2 2 0 0 1 2 2v11.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M17 9v8.5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 17.5h11.5a2.5 2.5 0 0 0 2.5 0Z" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M12.5 9.5h2.2M12.5 13h2.2" stroke="#009FB7" stroke-width="1.9" stroke-linecap="round"/>
    </svg>
  `,

  // 🛠️ 工具群組（手繪扳手與起子）
  tools: `
    <svg class="ui-icon ui-icon-tools" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14.7 6.3a4.5 4.5 0 0 0-5.8 5.8L4.2 16.8a1.8 1.8 0 0 0 2.6 2.6l4.7-4.7a4.5 4.5 0 0 0 5.8-5.8l-2.4 2.4-2.6-2.6 2.4-2.4Z" fill="rgba(0, 159, 183, 0.15)" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M4.5 4.5 8 8" stroke="#FE4A49" stroke-width="1.9" stroke-linecap="round"/>
      <path d="m14.8 14.8 4.4 4.4a1.6 1.6 0 0 1-2.2 2.2l-4.4-4.4" stroke="#009FB7" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,

  // 💡 新工具許願（手繪靈感燈泡）
  lightbulb: `
    <svg class="ui-icon ui-icon-lightbulb" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 14.2A5.5 5.5 0 1 1 15 14.2c-.6.5-1 1.3-1 2.1v.7h-4v-.7c0-.8-.4-1.6-1-2.1Z" fill="rgba(245, 158, 11, 0.2)" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M9.8 19.5h4.4M10.6 21.5h2.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M12 2.2v1.3M4.6 5.3l1 1M19.4 5.3l-1 1" stroke="#F59E0B" stroke-width="1.9" stroke-linecap="round"/>
    </svg>
  `,

  // 🐞 Bug 回報（手繪小瓢蟲）
  bug: `
    <svg class="ui-icon ui-icon-bug" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 11.5a5 5 0 0 1 10 0v2.5a5 5 0 0 1-10 0v-2.5Z" fill="rgba(254, 74, 73, 0.18)" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M9.5 7.2a2.7 2.7 0 0 1 5 0" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M12 10.5V19" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
      <circle cx="9.6" cy="13.2" r="0.9" fill="#FE4A49"/>
      <circle cx="14.4" cy="13.2" r="0.9" fill="#FE4A49"/>
      <path d="M9.5 4.8 8.2 3.2M14.5 4.8l1.3-1.6M4.2 10.2l2.8.8M19.8 10.2l-2.8.8M3.8 14h3.2M20.2 14h-3.2M4.8 17.8l2.5-1.2M19.2 17.8l-2.5-1.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
    </svg>
  `,

  // 💬 其他建議（手繪對話氣泡）
  chat: `
    <svg class="ui-icon ui-icon-chat" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 17.5 3.5 21l4.2-1.2A8.5 8.5 0 1 0 5 17.5Z" fill="rgba(0, 159, 183, 0.14)" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="9" cy="11.5" r="1.1" fill="#009FB7"/>
      <circle cx="12" cy="11.5" r="1.1" fill="#009FB7"/>
      <circle cx="15" cy="11.5" r="1.1" fill="#009FB7"/>
    </svg>
  `,

  // 🧰 工具箱（Command Palette 工具預設圖示）
  toolbox: `
    <svg class="ui-icon ui-icon-toolbox" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="8" width="18" height="11.5" rx="2.5" fill="rgba(0, 159, 183, 0.14)" stroke="currentColor" stroke-width="1.9"/>
      <path d="M8.5 8V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M3 13h18" stroke="currentColor" stroke-width="1.8"/>
      <rect x="10.2" y="11.5" width="3.6" height="3" rx="0.8" fill="#FE4A49"/>
    </svg>
  `,

  // ❌ 傳送失敗（手繪錯誤圓圈叉叉）
  error: `
    <svg class="ui-icon ui-icon-error" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.2" fill="rgba(254, 74, 73, 0.14)" stroke="currentColor" stroke-width="1.9"/>
      <path d="m9 9 6 6M15 9l-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,

  // ⚠️ 網路錯誤（手繪警示三角）
  warning: `
    <svg class="ui-icon ui-icon-warning" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10.4 4.3a1.85 1.85 0 0 1 3.2 0l7.4 12.8a1.85 1.85 0 0 1-1.6 2.8H4.6a1.85 1.85 0 0 1-1.6-2.8l7.4-12.8Z" fill="rgba(245, 158, 11, 0.18)" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M12 9.2v4.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <circle cx="12" cy="16.7" r="1.05" fill="currentColor"/>
    </svg>
  `,

  // ➔ 向右箭頭（開啟工具 / 快速導覽）
  arrowRight: `
    <svg class="ui-icon ui-icon-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h13.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      <path d="m13 6.5 5.8 5.5-5.8 5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,

  // ▼ 展開收合箭頭（時間軸手風琴）
  chevronDown: `
    <svg class="ui-icon ui-icon-chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m6.5 9.5 5.5 5.5 5.5-5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `
};

export function getIcon(name) {
  return ICONS[name] || '';
}
