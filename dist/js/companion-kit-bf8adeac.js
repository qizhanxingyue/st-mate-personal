/*! st-mate 1.1.37 · Ayan Atelier · private mobile build. See source/ and NOTICE.md */
var V=Object.defineProperty;var g=(t,s)=>V(t,"name",{value:s,configurable:!0});import{bR as S,br as j}from"./app-66d6e19e.js";export{bm as applySessionThemeObjectToHost,bZ as clearSessionImportedThemeCache,bE as ensureNativeThemeSelectSessionBridge,bk as getSessionImportedTheme,bl as isSessionThemeRegisteredInHost,b_ as listSessionImportedThemes,b$ as markSessionThemeRegisteredInHost,bF as registerSessionImportedTheme,bp as unregisterSessionImportedTheme}from"./app-66d6e19e.js";const T="伴侣主题 · 静夜",$="伴侣主题 · 浅昼",M="观月札记 · 跟随系统 (WWW)",O="观月札记 · 浅昼 (WWW)",E="观月札记 · 静夜 (WWW)",Y="☾ 月色会记得，我们在此相遇 ☽",z="故事还在继续…",I=/(--nt-hint\s*:\s*)"☾ 月色会记得，我们在此相遇 ☽"\s*;/,R=/\/\*\s*\r?\n(\s*--nt-cover-dark\s*:\s*url\([^)]*月相风格头图-深色\.png[^)]*\)\s*;\s*\r?\n\s*--nt-cover-edge-dark\s*:\s*#191918\s*;)\s*\r?\n\s*\*\//,U=Object.freeze({title:"观月札记",version:"V1.1.3",author:"WWW",license:"CC-BY-NC-SA-4.0",creditLine:"作者：WWW · 已获授权"}),A=Object.freeze([{id:"auto",name:M,shortLabel:"跟随系统",sub:"随设备明暗自动切换",recommended:!1},{id:"day",name:O,shortLabel:"浅昼 · 日间",sub:"暖白纸面 · 日间护眼",recommended:!1},{id:"night",name:E,shortLabel:"静夜 · 夜间",sub:"柔和炭灰 · 夜间沉浸",recommended:!0}]),J=Object.freeze({main_text_color:"rgba(55, 53, 47, 1)",italics_text_color:"rgba(104, 103, 98, 1)",underline_text_color:"rgba(135, 88, 94, 1)",quote_text_color:"rgba(82, 108, 120, 1)",blur_tint_color:"rgba(244, 242, 237, 1)",chat_tint_color:"rgba(250, 249, 246, 1)",user_mes_blur_tint_color:"rgba(0, 0, 0, 0)",bot_mes_blur_tint_color:"rgba(0, 0, 0, 0)",shadow_color:"rgba(35, 35, 30, 0.09)",border_color:"rgba(228, 224, 216, 1)"}),K=Object.freeze({main_text_color:"rgba(230, 228, 223, 1)",italics_text_color:"rgba(178, 175, 168, 1)",underline_text_color:"rgba(208, 161, 168, 1)",quote_text_color:"rgba(165, 183, 191, 1)",blur_tint_color:"rgba(32, 32, 32, 1)",chat_tint_color:"rgba(25, 25, 25, 1)",user_mes_blur_tint_color:"rgba(0, 0, 0, 0)",bot_mes_blur_tint_color:"rgba(0, 0, 0, 0)",shadow_color:"rgba(0, 0, 0, 0.25)",border_color:"rgba(65, 65, 62, 1)"});let H=null;function N(t){const s=typeof t=="string"?t.trim():"";return s?s===M||s===O||s===E||s.startsWith("观月札记"):!1}g(N,"isMoonNoteThemeName");function D(t,s="auto",{preferDark:i=!1}={}){if(!t||typeof t!="object")throw new Error("缺少《观月札记》基础主题数据");const n=s==="day"?"day":s==="night"?"night":"auto",l=A.find(d=>d.id===n)||A[0];let e=String(t.custom_css||"");e=e.replace(I,`$1"${z}";`),e=e.replace(R,"$1");const o=/(\/\*\s*固定浅色\s*\*\/\s*\r?\n)(?:\/\*\s*\r?\n)?(html:root\s*\{[\s\S]*?--nt-user-background-shade:0;\s*\r?\n\})(?:\s*\r?\n\*\/)?/,c=/(\/\*\s*固定深色\s*\*\/\s*\r?\n)(?:\/\*\s*\r?\n)?(html:root\s*\{[\s\S]*?--nt-user-background-shade:var\(--nt-dark-background-shade\);\s*\r?\n\})(?:\s*\r?\n\*\/)?/;return n==="day"?(e=e.replace(o,"$1$2"),e=e.replace(c,`$1/*
$2
*/`)):n==="night"?(e=e.replace(o,`$1/*
$2
*/`),e=e.replace(c,"$1$2")):(e=e.replace(o,`$1/*
$2
*/`),e=e.replace(c,`$1/*
$2
*/`)),{...t,...n==="night"||n==="auto"&&!!i?K:J,hotswap_enabled:!1,name:l.name,custom_css:e}}g(D,"buildMoonNoteThemeVariant");function p(t,s=1.55){return`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='${s}' stroke-linecap='round' stroke-linejoin='round'>${t}</svg>`.replace(/%/g,"%25").replace(/#/g,"%23").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/"/g,"'")}")`}g(p,"svgMask");const a=Object.freeze({bars:p("<line x1='4' y1='7' x2='20' y2='7'/><line x1='4' y1='12' x2='15.5' y2='12'/><line x1='4' y1='17' x2='20' y2='17'/>"),spark:p("<path d='M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2-5.2-1.8 5.2-1.8L12 3.5z'/><path d='M18.5 16.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z'/>"),send:p("<line x1='20.5' y1='3.5' x2='10' y2='14'/><polygon points='20.5 3.5 14.2 20.5 10 14 3.5 9.8 20.5 3.5'/>"),stop:p("<rect x='6.5' y='6.5' width='11' height='11' rx='2.2'/>"),cont:p("<line x1='5' y1='12' x2='19' y2='12'/><polyline points='13 6 19 12 13 18'/>"),sliders:p("<line x1='4' y1='6' x2='13' y2='6'/><line x1='17' y1='6' x2='20' y2='6'/><circle cx='15' cy='6' r='2'/><line x1='4' y1='12' x2='7' y2='12'/><line x1='11' y1='12' x2='20' y2='12'/><circle cx='9' cy='12' r='2'/><line x1='4' y1='18' x2='14' y2='18'/><line x1='18' y1='18' x2='20' y2='18'/><circle cx='16' cy='18' r='2'/>"),plug:p("<line x1='9' y1='3' x2='9' y2='7.5'/><line x1='15' y1='3' x2='15' y2='7.5'/><path d='M6.5 7.5h11v3.8a5.5 5.5 0 0 1-11 0V7.5z'/><line x1='12' y1='16.8' x2='12' y2='21'/>"),typography:p("<path d='M3.8 18.5L8 6l4.2 12.5'/><line x1='5.3' y1='14.2' x2='10.7' y2='14.2'/><path d='M15 11.6a2.6 2.6 0 0 1 4.8 1.4v5.5'/><path d='M19.8 14.9h-2.7a2 2 0 0 0 0 3.6h2.7'/>"),globe:p("<circle cx='12' cy='12' r='8.8'/><line x1='3.2' y1='12' x2='20.8' y2='12'/><path d='M12 3.2a14.2 14.2 0 0 1 0 17.6 14.2 14.2 0 0 1 0-17.6z'/>"),settings:p("<line x1='4' y1='8' x2='10' y2='8'/><line x1='14' y1='8' x2='20' y2='8'/><circle cx='12' cy='8' r='2'/><line x1='4' y1='16' x2='8' y2='16'/><line x1='12' y1='16' x2='20' y2='16'/><circle cx='10' cy='16' r='2'/>"),image:p("<rect x='3.5' y='4.5' width='17' height='15' rx='2'/><circle cx='8.8' cy='9.5' r='1.4'/><path d='M20.5 16l-4.8-4.5L7 19.5'/>"),palette:p("<circle cx='12' cy='12' r='8.5'/><circle cx='9' cy='10' r='1.1' fill='black' stroke='none'/><circle cx='12.5' cy='8.5' r='1.1' fill='black' stroke='none'/><circle cx='15.5' cy='11' r='1.1' fill='black' stroke='none'/>"),grid:p("<rect x='3.5' y='3.5' width='7' height='7' rx='1.5'/><rect x='13.5' y='3.5' width='7' height='7' rx='1.5'/><rect x='3.5' y='13.5' width='7' height='7' rx='1.5'/><rect x='13.5' y='13.5' width='7' height='7' rx='1.5'/>"),user:p("<circle cx='12' cy='8' r='3.6'/><path d='M5.2 19.8c1.5-3.1 4-4.6 6.8-4.6s5.3 1.5 6.8 4.6'/>"),idcard:p("<rect x='3' y='5' width='18' height='14' rx='2'/><circle cx='8.5' cy='10.8' r='2.1'/><path d='M5.8 16.2c.7-1.4 1.7-2 2.7-2s2 .6 2.7 2'/><line x1='13.5' y1='9.5' x2='18' y2='9.5'/><line x1='13.5' y1='13.5' x2='17' y2='13.5'/>"),dots:p("<circle cx='6' cy='12' r='1.25' fill='black' stroke='none'/><circle cx='12' cy='12' r='1.25' fill='black' stroke='none'/><circle cx='18' cy='12' r='1.25' fill='black' stroke='none'/>"),edit:p("<path d='M15.8 4.2a2.1 2.1 0 0 1 3 3L8 18l-4.2 1.2L5 15l10.8-10.8z'/>")});function F(t){return`/*
 * ${t.name} · SillyTavern 伴侣官方配套主题
 * 对称居中版心 · 零算力光学微透玻璃 · 克制钛银灰层级 · 全屏 1.5px 线性图标统一
 */
:root {
  color-scheme: ${t.scheme};
  --yt-input-hint: "故事还在继续…";

  /* 同步锁死酒馆底层 SmartTheme 变量，跨手机/电脑双端切换绝不发白串色 */
  --SmartThemeBodyColor: ${t.smartBody} !important;
  --SmartThemeEmColor: ${t.smartEm} !important;
  --SmartThemeUnderlineColor: ${t.smartUnderline} !important;
  --SmartThemeQuoteColor: ${t.smartQuote} !important;
  --SmartThemeBlurTintColor: ${t.smartBlurTint} !important;
  --SmartThemeChatTintColor: ${t.smartChatTint} !important;
  --SmartThemeUserMesBlurTintColor: ${t.smartUserTint} !important;
  --SmartThemeBotMesBlurTintColor: ${t.smartBotTint} !important;
  --SmartThemeBorderColor: ${t.smartBorder} !important;

  --yt-canvas: ${t.canvas};
  --yt-glass-bar: ${t.glassBar};
  --yt-glass-drawer: ${t.glassDrawer};
  --yt-glass-card-bot: ${t.glassCardBot};
  --yt-glass-card-user: ${t.glassCardUser};
  --yt-glass-Rim: ${t.glassRim};
  --yt-elevated: ${t.elevated};
  --yt-inset: ${t.inset};
  --yt-ink: ${t.ink};
  --yt-muted: ${t.muted};
  --yt-faint: ${t.faint};
  --yt-em: ${t.em};
  --yt-quote: ${t.quote};
  --yt-line: ${t.line};
  --yt-line-strong: ${t.lineStrong};
  --yt-accent: ${t.accent};
  --yt-accent-soft: ${t.accentSoft};
  --yt-card-shadow: ${t.cardShadow};
  --yt-pop-shadow: ${t.popShadow};
  --yt-ui-font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "HarmonyOS Sans SC", "Noto Sans SC", "Microsoft YaHei UI", system-ui, sans-serif;
  --yt-mono-font: "SF Mono", "Cascadia Code", Consolas, monospace;
  --yt-radius-card: 13px;
  --yt-radius-ctrl: 8px;
  --yt-avatar: 28px;
  --topBarBlockSize: 44px;
}

html, body {
  color: var(--yt-ink);
  font-family: var(--yt-ui-font);
  -webkit-font-smoothing: antialiased;
}
body {
  background: var(--yt-canvas);
}
body, #chat, #sheld, #form_sheld {
  background-image: none;
}

* {
  scrollbar-width: thin;
  scrollbar-color: var(--yt-line-strong) transparent;
}
::-webkit-scrollbar { width: 5px; height: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--yt-line-strong); border-radius: 999px; }
::selection { color: var(--yt-ink); background: var(--yt-accent-soft); }
hr { height: 1px; margin: 12px 0; border: 0; background: var(--yt-line); }

/* ==========================================================================
   1. 顶栏与角色书架首页零算力光学微透玻璃光泽
   ========================================================================== */
#stm-topbar .stm-topbar-inner {
  background: var(--yt-glass-bar) !important;
  border-bottom: 1px solid var(--yt-line) !important;
  box-shadow: inset 0 1px 0 var(--yt-glass-Rim), 0 4px 18px rgba(0, 0, 0, 0.16) !important;
}

.jd-bookshelf .jd-input,
.jd-shelf-dialog .jd-input {
  background: var(--yt-glass-bar);
  border-color: var(--yt-line-strong);
  border-radius: 10px;
  box-shadow: inset 0 1px 0 var(--yt-glass-Rim);
}
.jd-bookshelf .jd-story-card {
  background: var(--yt-glass-card-bot);
  border-color: var(--yt-line);
  border-radius: 10px;
  box-shadow: inset 0 1px 0 var(--yt-glass-Rim), var(--yt-card-shadow) !important;
}
.jd-bookshelf .jd-save-count {
  background: var(--yt-glass-bar);
  border-color: var(--yt-line-strong);
  border-radius: 6px;
}
.jd-shelf-dialog {
  background: var(--yt-glass-drawer);
  border-color: var(--yt-line-strong);
  border-radius: 13px;
}

/* ==========================================================================
   2. 原版顶栏精修（切回「原版顶栏」或「原生酒馆」时同样呈极简 1.5px 线性美学）
   ========================================================================== */
#top-settings-holder {
  min-height: 44px;
  padding-inline: 8px;
  align-items: center;
  background: var(--yt-glass-bar);
  border: 0;
  border-bottom: 1px solid var(--yt-line);
  border-radius: 0;
  box-shadow: inset 0 1px 0 var(--yt-glass-Rim), 0 4px 16px rgba(0, 0, 0, 0.14);
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
#top-bar {
  height: var(--topBarBlockSize);
  background: transparent;
  border: 0;
  box-shadow: none;
}
@media screen and (min-width: 1001px) {
  body:not(.stm-shell-active) #top-settings-holder,
  body.stm-native-topbar #top-settings-holder {
    justify-content: center;
    gap: 10px;
  }
}
#top-settings-holder > .drawer > .drawer-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 34px;
  height: 34px;
  border-radius: 8px;
  transition: background-color 0.15s ease;
}
#top-settings-holder > .drawer > .drawer-toggle:hover {
  background: var(--yt-inset);
}
#top-settings-holder > :is(
  #ai-config-button,
  #sys-settings-button,
  #advanced-formatting-button,
  #WI-SP-button,
  #user-settings-button,
  #backgrounds-button,
  #stm-native-reader-button,
  #extensions-settings-button,
  #persona-management-button,
  #rightNavHolder
) > .drawer-toggle > .drawer-icon {
  position: relative;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 22px !important;
  height: 22px !important;
  font-size: 0 !important;
  color: var(--yt-muted);
  opacity: 0.92;
  filter: none !important;
  text-shadow: none !important;
  transition: color 0.15s ease, opacity 0.15s ease;
}
#top-settings-holder > :is(
  #ai-config-button,
  #sys-settings-button,
  #advanced-formatting-button,
  #WI-SP-button,
  #user-settings-button,
  #backgrounds-button,
  #stm-native-reader-button,
  #extensions-settings-button,
  #persona-management-button,
  #rightNavHolder
) > .drawer-toggle > .drawer-icon::before {
  content: "" !important;
  display: block;
  width: 19px;
  height: 19px;
  background-color: currentColor;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: contain;
  mask-size: contain;
}
#top-settings-holder > .drawer > .drawer-toggle:hover > .drawer-icon,
#top-settings-holder > .drawer > .drawer-toggle.stm-native-icon-active > .drawer-icon,
#top-settings-holder > .drawer > .drawer-toggle > .drawer-icon.openIcon {
  color: var(--yt-ink);
  opacity: 1;
}
#top-settings-holder > #ai-config-button > .drawer-toggle > .drawer-icon::before { -webkit-mask-image: ${a.sliders}; mask-image: ${a.sliders}; }
#top-settings-holder > #sys-settings-button > .drawer-toggle > .drawer-icon::before { -webkit-mask-image: ${a.plug}; mask-image: ${a.plug}; }
#top-settings-holder > #advanced-formatting-button > .drawer-toggle > .drawer-icon::before { -webkit-mask-image: ${a.typography}; mask-image: ${a.typography}; }
#top-settings-holder > #WI-SP-button > .drawer-toggle > .drawer-icon::before { -webkit-mask-image: ${a.globe}; mask-image: ${a.globe}; }
#top-settings-holder > #user-settings-button > .drawer-toggle > .drawer-icon::before { -webkit-mask-image: ${a.settings}; mask-image: ${a.settings}; }
#top-settings-holder > #backgrounds-button > .drawer-toggle > .drawer-icon::before { -webkit-mask-image: ${a.image}; mask-image: ${a.image}; }
#top-settings-holder > #stm-native-reader-button > .drawer-toggle > .drawer-icon::before { -webkit-mask-image: ${a.palette}; mask-image: ${a.palette}; }
#top-settings-holder > #extensions-settings-button > .drawer-toggle > .drawer-icon::before { -webkit-mask-image: ${a.grid}; mask-image: ${a.grid}; }
#top-settings-holder > #persona-management-button > .drawer-toggle > .drawer-icon::before { -webkit-mask-image: ${a.user}; mask-image: ${a.user}; }
#top-settings-holder > #rightNavHolder > .drawer-toggle > .drawer-icon::before { -webkit-mask-image: ${a.idcard}; mask-image: ${a.idcard}; }

/* ==========================================================================
   3. 光学微透玻璃抽屉、弹出菜单与原生控件
   ========================================================================== */
.drawer-content,
.options-content,
#extensionsMenu,
.popup,
.popup-content,
.modal-content {
  color: var(--yt-ink);
  background: var(--yt-glass-drawer);
  border: 1px solid var(--yt-line-strong);
  border-radius: var(--yt-radius-card);
  box-shadow: inset 0 1px 0 var(--yt-glass-Rim), var(--yt-pop-shadow);
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
.options-content a,
#extensionsMenu .list-group-item {
  border-radius: 8px;
  color: var(--yt-ink);
  transition: background-color 0.14s ease;
}
.options-content a:hover,
#extensionsMenu .list-group-item:hover {
  background: var(--yt-inset);
}
.inline-drawer {
  margin-bottom: 7px;
  border: 1px solid var(--yt-line);
  border-radius: 10px;
  background: var(--yt-inset);
  overflow: hidden;
}
#character_popup > .inline-drawer {
  flex: 0 0 auto;
}
.inline-drawer-header,
.inline-drawer > .inline-drawer-toggle,
summary.inline-drawer-toggle {
  min-height: 36px;
  padding: 7px 12px;
  color: var(--yt-ink);
  background: transparent;
  border: 0;
  box-shadow: none;
  font-size: 13px;
  font-weight: 600;
}
.inline-drawer-content {
  padding: 12px;
  color: var(--yt-ink);
  background: rgba(0, 0, 0, 0.08);
  border-top: 1px solid var(--yt-line);
}

input[type="text"],
input[type="number"],
input[type="password"],
input[type="search"],
input[type="url"],
textarea:not(#send_textarea),
select {
  color: var(--yt-ink);
  background: var(--yt-elevated);
  border: 1px solid var(--yt-line-strong);
  border-radius: var(--yt-radius-ctrl);
  box-shadow: inset 0 1px 0 var(--yt-glass-Rim);
  font-family: var(--yt-ui-font);
  outline: none;
}
input[type="text"]:focus,
input[type="number"]:focus,
input[type="password"]:focus,
input[type="search"]:focus,
input[type="url"]:focus,
textarea:not(#send_textarea):focus,
select:focus {
  border-color: var(--yt-accent);
  box-shadow: 0 0 0 2px var(--yt-accent-soft);
}
.menu_button:not([id="send_but"]):not([id="mes_stop"]):not(.fa-solid):not(.fa-regular):not(.fa-brands) {
  color: var(--yt-ink);
  background: var(--yt-elevated);
  border: 1px solid var(--yt-line-strong);
  border-radius: 8px;
  box-shadow: inset 0 1px 0 var(--yt-glass-Rim);
  font-family: var(--yt-ui-font);
  transition: border-color 0.15s ease, background-color 0.15s ease;
}
.menu_button:not([id="send_but"]):not([id="mes_stop"]):not(.fa-solid):not(.fa-regular):not(.fa-brands):hover {
  border-color: var(--yt-accent);
  background: var(--yt-inset);
}
input:checked + .slider { background: var(--yt-accent); }
input[type="range"] { accent-color: var(--yt-accent); }

/* 保护原生抽屉内普通 Font Awesome 按钮不乱码 */
button.fa-solid, button.fa-solid::before,
.menu_button.fa-solid, .menu_button.fa-solid::before {
  font-family: "Font Awesome 6 Free" !important;
  font-style: normal !important;
  font-weight: 900 !important;
}
button.fa-regular, button.fa-regular::before,
.menu_button.fa-regular, .menu_button.fa-regular::before {
  font-family: "Font Awesome 6 Free" !important;
  font-style: normal !important;
  font-weight: 400 !important;
}
button.fa-brands, button.fa-brands::before,
.menu_button.fa-brands, .menu_button.fa-brands::before {
  font-family: "Font Awesome 6 Brands" !important;
  font-style: normal !important;
  font-weight: 400 !important;
}

/* ==========================================================================
   4. 对话主画布 · 100% 正中对称光学微透卡片流（消除左侧头像列挤占偏移）
   ========================================================================== */
#chat:not(.jd-bookshelf-home) {
  padding: 14px clamp(10px, 2.2vw, 22px) 28px;
  background: var(--yt-canvas);
  box-sizing: border-box;
}

#chat:not(.jd-bookshelf-home) .mes:not(.smallSysMes) {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: min(100%, 900px) !important;
  max-width: 900px !important;
  margin: 0 auto 12px !important;
  padding: 13px 16px 14px !important;
  box-sizing: border-box;
  color: var(--yt-ink);
  background: var(--yt-glass-card-bot);
  border: 1px solid var(--yt-line);
  border-radius: var(--yt-radius-card);
  box-shadow: inset 0 1px 0 var(--yt-glass-Rim), var(--yt-card-shadow);
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

#chat:not(.jd-bookshelf-home) .mes[is_user="true"]:not(.smallSysMes) {
  background: var(--yt-glass-card-user);
  border-color: var(--yt-line-strong);
}

/* 头像精确锚定卡片左上角与角色名同行；统计数字归于卡片右下角，正文中轴线 100% 零偏移！ */
#chat:not(.jd-bookshelf-home) .mes:not(.smallSysMes) > .mesAvatarWrapper {
  position: static !important;
  order: 99;
  width: 100% !important;
  min-width: 0 !important;
  max-width: none !important;
  margin: 6px 0 0 !important;
  padding: 0 !important;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  background: transparent;
}
#chat:not(.jd-bookshelf-home) .mes:not(.smallSysMes) > .mesAvatarWrapper > .avatar {
  position: absolute !important;
  top: 12px;
  left: 16px;
  width: var(--yt-avatar) !important;
  min-width: var(--yt-avatar) !important;
  height: var(--yt-avatar) !important;
  margin: 0 !important;
  z-index: 2;
}
#chat:not(.jd-bookshelf-home) .mes:not(.smallSysMes) > .mesAvatarWrapper > .avatar img {
  width: var(--yt-avatar) !important;
  height: var(--yt-avatar) !important;
  object-fit: cover;
  border-radius: 50% !important;
  border: 1px solid var(--yt-line-strong);
  box-shadow: none;
}
body.hideChatAvatars #chat:not(.jd-bookshelf-home) .mes:not(.smallSysMes) > .mesAvatarWrapper > .avatar {
  display: none !important;
}

#chat:not(.jd-bookshelf-home) .mes:not(.smallSysMes) > .mes_block {
  order: 1;
  width: 100% !important;
  max-width: 100% !important;
  min-width: 0 !important;
  padding: 0 !important;
  margin: 0 !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
}
#chat:not(.jd-bookshelf-home) .mes:not(.smallSysMes) > .mes_block > .ch_name {
  min-height: var(--yt-avatar);
  padding-left: calc(var(--yt-avatar) + 10px);
  margin: 0 0 8px !important;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
body.hideChatAvatars #chat:not(.jd-bookshelf-home) .mes:not(.smallSysMes) > .mes_block > .ch_name {
  padding-left: 0;
}

.mes .ch_name,
.mes .name_text,
.mes .mes_name {
  color: var(--yt-ink);
  font-family: var(--yt-ui-font);
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
  text-align: left !important;
}
.mes .mesIDDisplay,
.mes .mes_timer,
.mes .tokenCounterDisplay,
.mes .timestamp {
  position: static;
  display: inline-block;
  width: auto !important;
  margin: 0 !important;
  padding: 0;
  color: var(--yt-faint);
  background: transparent;
  border: 0;
  font-family: var(--yt-ui-font);
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
  line-height: 1.3;
  white-space: nowrap;
}
.mes .mesIDDisplay:empty,
.mes .mes_timer:empty,
.mes .tokenCounterDisplay:empty,
.mes .timestamp:empty {
  display: none !important;
}

/* 正文全宽对称阅读区 */
.mes .mes_text {
  width: 100% !important;
  max-width: 100% !important;
  padding: 2px 0 0 !important;
  margin: 0 !important;
  color: var(--yt-ink);
  font-size: calc(var(--mainFontSize) * 1.03);
  line-height: 1.82;
  letter-spacing: 0.012em;
  text-align: left;
  overflow-wrap: anywhere;
  box-sizing: border-box;
}
.mes .mes_text p { margin: 0.56em 0; }
.mes .mes_text p:first-child { margin-top: 0; }
.mes .mes_text p:last-child { margin-bottom: 0; }
.mes_text strong { color: var(--yt-ink); font-weight: 650; }
.mes_text em { color: var(--yt-em); font-style: italic; }
.mes_text q { color: var(--yt-quote); background: transparent; font-style: normal; }
.mes_text blockquote {
  margin: 0.7em 0;
  padding: 0.48em 0.88em;
  color: var(--yt-muted);
  background: var(--yt-inset);
  border: 0;
  border-left: 2px solid var(--yt-accent);
  border-radius: 0 8px 8px 0;
}
.mes_text blockquote::before { display: none; }
.mes_text :not(pre) > code {
  padding: 1px 5px;
  color: var(--yt-ink);
  background: var(--yt-accent-soft);
  border: 1px solid var(--yt-line);
  border-radius: 4px;
  font-family: var(--yt-mono-font);
  font-size: 0.88em;
}
.mes_text pre {
  margin: 0.75em 0;
  padding: 11px 13px;
  color: var(--yt-ink);
  background: var(--yt-inset);
  border: 1px solid var(--yt-line);
  border-radius: 8px;
  overflow-x: auto;
}
.mes_text pre code {
  color: inherit;
  background: transparent;
  border: 0;
  font-family: var(--yt-mono-font);
  font-size: 0.86em;
}

/* 楼层右上角「更多 · 编辑」统一为 1.5px 细线图标 */
.mes_buttons {
  align-items: center;
  gap: 3px;
}
.mes_buttons > .mes_button {
  min-width: 26px;
  min-height: 26px;
  padding: 0 5px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--yt-faint);
  background: transparent;
  border: 1px solid transparent;
  border-radius: 6px;
  box-shadow: none;
  filter: none;
  text-shadow: none;
  opacity: 0.85;
  transition: color 0.14s ease, background-color 0.14s ease;
}
.mes_buttons > .mes_button:hover {
  color: var(--yt-ink);
  background: var(--yt-inset);
  border-color: var(--yt-line);
  opacity: 1;
}
.mes_buttons > .mes_button.extraMesButtonsHint,
.mes_buttons > .mes_button.mes_edit {
  font-size: 0 !important;
  width: 26px;
  height: 26px;
  padding: 0;
}
.mes_buttons > .mes_button.extraMesButtonsHint::before,
.mes_buttons > .mes_button.mes_edit::before {
  content: "" !important;
  display: block;
  width: 15px;
  height: 15px;
  background-color: currentColor;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: contain;
  mask-size: contain;
}
.mes_buttons > .mes_button.extraMesButtonsHint::before { -webkit-mask-image: ${a.dots}; mask-image: ${a.dots}; }
.mes_buttons > .mes_button.mes_edit::before { -webkit-mask-image: ${a.edit}; mask-image: ${a.edit}; }

.extraMesButtons {
  background: var(--yt-glass-drawer);
  border: 1px solid var(--yt-line-strong);
  border-radius: 10px;
  box-shadow: inset 0 1px 0 var(--yt-glass-Rim), var(--yt-pop-shadow);
}

/* 思考过程 (<think>) · 极净微透胶囊卡 */
.mes_reasoning_details {
  width: 100%;
  margin: 4px 0 8px;
  overflow: hidden;
  color: var(--yt-muted);
  background: var(--yt-inset);
  border: 1px solid var(--yt-line);
  border-radius: 9px;
  box-shadow: none;
  box-sizing: border-box;
}
.mes_reasoning_details .mes_reasoning_summary {
  min-height: 34px;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: stretch;
  color: var(--yt-muted);
  background: transparent;
  border: 0;
  list-style: none;
}
.mes_reasoning_details[open] .mes_reasoning_summary {
  border-bottom: 1px solid var(--yt-line);
}
.mes_reasoning_summary::-webkit-details-marker { display: none; }
.mes_reasoning_header {
  width: 100%;
  min-height: 34px;
  margin: 0;
  padding: 7px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: inherit;
  background: transparent;
  border: 0;
  box-shadow: none;
  cursor: pointer;
}
.mes_reasoning_summary:hover { color: var(--yt-ink); }
.mes_reasoning {
  margin: 0;
  padding: 11px 14px 12px;
  color: var(--yt-muted);
  background: transparent;
  border: 0;
  box-shadow: none;
  font-size: calc(var(--mainFontSize) * 0.9);
  line-height: 1.72;
}

/* ==========================================================================
   5. 底部输入胶囊栏：光学玻璃 + 1.5px 线性三图标 + 「故事还在继续…」
   ========================================================================== */
#form_sheld {
  padding-inline: clamp(8px, 2vw, 18px);
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  box-sizing: border-box;
}
#send_form {
  width: min(100%, 900px) !important;
  max-width: 900px !important;
  margin: 0 auto 6px !important;
  padding: 5px 8px !important;
  background: var(--yt-glass-bar) !important;
  border: 1px solid var(--yt-line-strong) !important;
  border-radius: 14px !important;
  box-shadow: inset 0 1px 0 var(--yt-glass-Rim), 0 -4px 22px rgba(0, 0, 0, 0.18) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  box-sizing: border-box;
  transition: border-color 0.16s ease;
}
#send_form:focus-within {
  border-color: var(--yt-accent) !important;
}

#nonQRFormItems {
  position: relative;
  display: flex !important;
  flex-direction: row;
  align-items: center;
  gap: 6px;
  width: 100%;
}
#leftSendForm {
  display: inline-flex !important;
  align-items: center;
  flex-shrink: 0;
  gap: 2px;
  margin: 0 !important;
  padding: 0 !important;
}
#rightSendForm {
  display: inline-flex !important;
  align-items: center;
  flex-shrink: 0;
  gap: 2px;
  margin: 0 !important;
  padding: 0 !important;
}
#send_textarea {
  flex: 1 1 auto;
  min-width: 0;
  width: 100% !important;
  min-height: 34px;
  padding: 6px 8px;
  margin: 0 !important;
  color: var(--yt-ink);
  background: transparent !important;
  border: 0 !important;
  border-radius: 0;
  box-shadow: none !important;
  font-family: var(--yt-ui-font);
  font-size: var(--mainFontSize);
  line-height: 1.56;
  outline: none;
}

/* 「故事还在继续…」优雅全屏中轴线居中空白提示（点击输入时自动隐退零遮挡，未连 API 时保留原生断连提醒） */
#send_textarea:not(:disabled):not([placeholder*="Not connected"]):not([placeholder*="未连接"])::placeholder {
  color: transparent !important;
}
#nonQRFormItems:has(#send_textarea:placeholder-shown:not(:focus):not(:disabled):not([placeholder*="Not connected"]):not([placeholder*="未连接"]))::after {
  content: var(--yt-input-hint);
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  max-width: calc(100% - 160px);
  padding: 0 4px;
  color: var(--yt-faint);
  font-family: var(--yt-ui-font);
  font-size: 13.5px;
  font-weight: 400;
  letter-spacing: 0.04em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
  z-index: 1;
}
#send_textarea::placeholder {
  color: var(--yt-faint);
  opacity: 1;
}

/* 底栏左二（三横 + 魔法棒）与右侧（发送 / 续写 / 停止）统一升级为 1.5px 纤细线性图标 */
#options_button,
#extensionsMenuButton,
#send_but,
#mes_continue {
  position: relative;
  width: 34px !important;
  min-width: 34px !important;
  height: 34px !important;
  min-height: 34px !important;
  margin: 0 !important;
  padding: 0 !important;
  align-items: center;
  justify-content: center;
  font-size: 0 !important;
  color: var(--yt-muted) !important;
  background: transparent !important;
  border: 0 !important;
  border-radius: 9px;
  box-shadow: none !important;
  text-shadow: none !important;
  filter: none !important;
  opacity: 0.9;
  transition: color 0.15s ease, background-color 0.15s ease, opacity 0.15s ease;
}
#options_button:not(.displayNone),
#send_but:not(.displayNone),
#mes_continue:not(.displayNone) {
  display: inline-flex !important;
}
#options_button:hover,
#extensionsMenuButton:hover,
#mes_continue:hover {
  color: var(--yt-ink) !important;
  background: var(--yt-inset) !important;
  opacity: 1;
}
#send_but {
  color: var(--yt-accent) !important;
  background: var(--yt-inset) !important;
  border-radius: 50%;
}
#send_but:hover {
  color: var(--yt-ink) !important;
  background: var(--yt-accent-soft) !important;
  opacity: 1;
}
#options_button::before,
#extensionsMenuButton::before,
#send_but::before,
#mes_continue::before {
  content: "" !important;
  display: block;
  width: 18px;
  height: 18px;
  margin: auto;
  background-color: currentColor;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: contain;
  mask-size: contain;
}
#options_button::before { -webkit-mask-image: ${a.bars}; mask-image: ${a.bars}; }
#extensionsMenuButton::before { -webkit-mask-image: ${a.spark}; mask-image: ${a.spark}; }
#send_but::before { width: 17px; height: 17px; -webkit-mask-image: ${a.send}; mask-image: ${a.send}; }
#mes_continue::before { -webkit-mask-image: ${a.cont}; mask-image: ${a.cont}; }

#mes_stop {
  width: 34px !important;
  min-width: 34px !important;
  height: 34px !important;
  margin: 0 !important;
  padding: 0 !important;
  border-radius: 50%;
  color: var(--yt-ink) !important;
  background: var(--yt-inset) !important;
  border: 1px solid var(--yt-line-strong) !important;
  align-items: center;
  justify-content: center;
}
#mes_stop i {
  font-size: 0 !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
#mes_stop i::before {
  content: "" !important;
  display: block;
  width: 16px;
  height: 16px;
  background-color: currentColor;
  -webkit-mask: ${a.stop} no-repeat center / contain;
  mask: ${a.stop} no-repeat center / contain;
}

/* 原生列表条目与加载更多胶囊 */
.world_entry,
.lorebook-entry,
.character_select,
.completion_prompt_manager_prompt,
.regex-script-label.flex-container,
.flex-container .script-item {
  color: var(--yt-ink);
  background: var(--yt-elevated);
  border: 1px solid var(--yt-line);
  border-radius: 9px;
  box-shadow: inset 0 1px 0 var(--yt-glass-Rim);
}
#show_more_messages {
  display: block;
  width: fit-content;
  margin: 12px auto;
  padding: 5px 14px;
  color: var(--yt-muted);
  background: var(--yt-glass-bar);
  border: 1px solid var(--yt-line-strong);
  border-radius: 999px;
  box-shadow: inset 0 1px 0 var(--yt-glass-Rim);
  font-size: 12px;
}
#show_more_messages:hover {
  color: var(--yt-ink);
  border-color: var(--yt-accent);
}

/* 手机窄屏精细调优 */
@media screen and (max-width: 768px) {
  :root { --yt-avatar: 26px; }
  #chat:not(.jd-bookshelf-home) { padding-left: 8px; padding-right: 8px; }
  #chat:not(.jd-bookshelf-home) .mes:not(.smallSysMes) {
    padding: 11px 12px 12px !important;
    margin-bottom: 10px !important;
    border-radius: 12px;
  }
  #chat:not(.jd-bookshelf-home) .mes:not(.smallSysMes) > .mesAvatarWrapper > .avatar {
    top: 10px;
    left: 12px;
  }
  #chat:not(.jd-bookshelf-home) .mes:not(.smallSysMes) > .mes_block > .ch_name {
    padding-left: calc(var(--yt-avatar) + 8px);
    margin-bottom: 6px !important;
  }
  .mes .mes_text { font-size: var(--mainFontSize); line-height: 1.78; }
  #top-settings-holder { padding-inline: 4px; }
  #top-settings-holder > .drawer { flex: 1 1 0; min-width: 0; }
  #top-settings-holder > .drawer > .drawer-toggle { width: 100%; min-width: 0; }
  #form_sheld { padding-inline: 6px; }
  #send_form { margin-bottom: 4px !important; border-radius: 13px !important; padding: 4px 6px !important; }
}

/* 移动端关闭「紧凑输入区」时恢复左右图标单列竖叠、为输入区让出双倍高度与更宽打字空间 */
@media screen and (max-width: 1000px) {
  #send_form:not(.compact) #nonQRFormItems:not(.stm-composer-expanded) {
    align-items: stretch;
  }
  #send_form:not(.compact) #nonQRFormItems:not(.stm-composer-expanded) > #leftSendForm,
  #send_form:not(.compact) #nonQRFormItems:not(.stm-composer-expanded) > #rightSendForm {
    flex-direction: column !important;
    flex-wrap: nowrap !important;
    justify-content: center;
    align-items: center;
    width: auto !important;
    height: auto !important;
    position: relative;
    z-index: 2;
  }
  #send_form:not(.compact) #nonQRFormItems:not(.stm-composer-expanded) > #send_textarea {
    align-self: stretch;
    min-height: 70px;
  }
}

/* 尊重角色卡/正则内联状态栏预格式文本 */
.mes_text pre[style*="color:"]:not([style*="background"]) {
  padding: 0 !important;
  background: transparent !important;
  border: 0 !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  overflow: visible;
}
`}g(F,"buildAppleOpticalGlassCss");const v=Object.freeze({night:Object.freeze({id:"night",shortLabel:"静夜（深色微透玻璃）",theme:Object.freeze({name:T,blur_strength:0,main_text_color:"rgba(235, 237, 242, 1)",italics_text_color:"rgba(176, 182, 194, 1)",underline_text_color:"rgba(196, 201, 212, 0.92)",quote_text_color:"rgba(218, 222, 230, 1)",blur_tint_color:"rgba(22, 23, 28, 0.96)",chat_tint_color:"rgba(15, 16, 19, 0.92)",user_mes_blur_tint_color:"rgba(34, 36, 43, 0.86)",bot_mes_blur_tint_color:"rgba(24, 25, 30, 0.82)",shadow_color:"rgba(0, 0, 0, 0.28)",shadow_width:0,border_color:"rgba(255, 255, 255, 0.10)",font_scale:1,fast_ui_mode:!0,waifuMode:!1,avatar_style:0,chat_display:0,toastr_position:"toast-top-center",noShadows:!0,chat_width:100,timer_enabled:!0,timestamps_enabled:!1,timestamp_model_icon:!1,mesIDDisplay_enabled:!0,hideChatAvatars_enabled:!1,message_token_count_enabled:!0,expand_message_actions:!1,enableZenSliders:!1,enableLabMode:!0,hotswap_enabled:!1,bogus_folders:!0,zoomed_avatar_magnification:"",reduced_motion:!1,compact_input_area:!0,show_swipe_num_all_messages:!0,click_to_edit:!1,media_display:"list",custom_css:F({name:T,scheme:"dark",smartBody:"rgba(235, 237, 242, 1)",smartEm:"rgba(176, 182, 194, 1)",smartUnderline:"rgba(196, 201, 212, 0.92)",smartQuote:"rgba(218, 222, 230, 1)",smartBlurTint:"rgba(22, 23, 28, 0.96)",smartChatTint:"rgba(15, 16, 19, 0.92)",smartUserTint:"rgba(34, 36, 43, 0.86)",smartBotTint:"rgba(24, 25, 30, 0.82)",smartBorder:"rgba(255, 255, 255, 0.10)",canvas:"#0f1013",glassBar:"linear-gradient(180deg, rgba(28, 30, 36, 0.85) 0%, rgba(19, 20, 25, 0.90) 100%)",glassDrawer:"linear-gradient(180deg, rgba(27, 29, 35, 0.95) 0%, rgba(19, 20, 25, 0.97) 100%)",glassCardBot:"linear-gradient(180deg, rgba(26, 28, 34, 0.74) 0%, rgba(19, 20, 25, 0.80) 100%)",glassCardUser:"linear-gradient(180deg, rgba(36, 39, 47, 0.78) 0%, rgba(27, 29, 36, 0.84) 100%)",glassRim:"rgba(255, 255, 255, 0.08)",elevated:"rgba(34, 36, 43, 0.9)",inset:"rgba(255, 255, 255, 0.05)",ink:"#ebedf2",muted:"#989ca8",faint:"#6f7380",em:"#b0b6c2",quote:"#dadce4",line:"rgba(255, 255, 255, 0.08)",lineStrong:"rgba(255, 255, 255, 0.13)",accent:"#c4c9d4",accentSoft:"rgba(196, 201, 212, 0.15)",cardShadow:"0 6px 22px rgba(0, 0, 0, 0.22)",popShadow:"0 16px 40px rgba(0, 0, 0, 0.42)"})})}),day:Object.freeze({id:"day",shortLabel:"浅昼（浅色微透玻璃）",theme:Object.freeze({name:$,blur_strength:0,main_text_color:"rgba(28, 29, 32, 1)",italics_text_color:"rgba(98, 102, 112, 1)",underline_text_color:"rgba(84, 88, 98, 0.92)",quote_text_color:"rgba(54, 58, 66, 1)",blur_tint_color:"rgba(252, 252, 253, 0.96)",chat_tint_color:"rgba(243, 244, 246, 0.95)",user_mes_blur_tint_color:"rgba(246, 247, 249, 0.92)",bot_mes_blur_tint_color:"rgba(255, 255, 255, 0.90)",shadow_color:"rgba(0, 0, 0, 0.06)",shadow_width:0,border_color:"rgba(24, 25, 30, 0.10)",font_scale:1,fast_ui_mode:!0,waifuMode:!1,avatar_style:0,chat_display:0,toastr_position:"toast-top-center",noShadows:!0,chat_width:100,timer_enabled:!0,timestamps_enabled:!1,timestamp_model_icon:!1,mesIDDisplay_enabled:!0,hideChatAvatars_enabled:!1,message_token_count_enabled:!0,expand_message_actions:!1,enableZenSliders:!1,enableLabMode:!0,hotswap_enabled:!1,bogus_folders:!0,zoomed_avatar_magnification:"",reduced_motion:!1,compact_input_area:!0,show_swipe_num_all_messages:!0,click_to_edit:!1,media_display:"list",custom_css:F({name:$,scheme:"light",smartBody:"rgba(28, 29, 32, 1)",smartEm:"rgba(98, 102, 112, 1)",smartUnderline:"rgba(84, 88, 98, 0.92)",smartQuote:"rgba(54, 58, 66, 1)",smartBlurTint:"rgba(252, 252, 253, 0.96)",smartChatTint:"rgba(243, 244, 246, 0.95)",smartUserTint:"rgba(246, 247, 249, 0.92)",smartBotTint:"rgba(255, 255, 255, 0.90)",smartBorder:"rgba(24, 25, 30, 0.10)",canvas:"#f2f3f6",glassBar:"linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(248, 249, 251, 0.95) 100%)",glassDrawer:"linear-gradient(180deg, rgba(255, 255, 255, 0.97) 0%, rgba(248, 249, 251, 0.98) 100%)",glassCardBot:"linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(252, 252, 254, 0.92) 100%)",glassCardUser:"linear-gradient(180deg, rgba(244, 245, 248, 0.90) 0%, rgba(239, 241, 245, 0.94) 100%)",glassRim:"rgba(255, 255, 255, 0.95)",elevated:"rgba(255, 255, 255, 0.94)",inset:"rgba(24, 25, 30, 0.045)",ink:"#1c1d20",muted:"#686c76",faint:"#8c909a",em:"#5d626e",quote:"#343842",line:"rgba(24, 25, 30, 0.08)",lineStrong:"rgba(24, 25, 30, 0.13)",accent:"#545862",accentSoft:"rgba(84, 88, 98, 0.12)",cardShadow:"0 3px 14px rgba(15, 18, 24, 0.045)",popShadow:"0 14px 36px rgba(15, 18, 24, 0.12)"})})})});function C(t){return t?t.options?[...t.options]:[...t.children||[]]:[]}g(C,"getThemeSelectOptions");function L(t,s=""){if(!t)return!1;const i=C(t),n=new Set;let l=null;for(const e of i){const o=String(e?.value??"");if(n.has(o)){e.remove?.();continue}n.add(o),s&&o===s&&(l=e)}return l&&(l.selected=!0,t.value=s),!!l}g(L,"dedupeThemeSelectOptions");function W({doc:t=globalThis.document,getContext:s}={}){const i=[],n=new Set,l=g(o=>{const c=typeof o=="string"?o.trim():"";!c||n.has(c)||!N(c)||(n.add(c),i.push(c))},"pushIfMoon"),e=t?.getElementById?.("themes");for(const o of C(e))l(o?.value||o?.textContent||"");return l(S({getContext:s,doc:t})),i}g(W,"listSavedMoonNoteThemes");async function Z({getContext:t,fetchImpl:s=globalThis.fetch,doc:i=globalThis.document,powerUserModule:n=null}={}){const l=t?.(),e=W({doc:i,getContext:t}).filter(f=>N(f));if(e.length===0)return{ok:!0,removedNames:[],failedNames:[],switchedTo:"",message:"酒馆主题库中没有已保存的观月札记主题"};const o=i?.baseURI||globalThis.location?.origin||"http://localhost/",c={"Content-Type":"application/json",...typeof l?.getRequestHeaders=="function"?l.getRequestHeaders():{}},m=S({getContext:t,doc:i}),r=[],d=[];for(const f of e){let y=!0;if(typeof s=="function")try{const h=await s(new URL("api/themes/delete",o).href,{method:"POST",headers:c,body:JSON.stringify({name:f})});y=!!(h?.ok||h?.status===404)}catch{y=!1}y?r.push(f):d.push(f)}const b=new Set(r),u=i?.getElementById?.("themes");if(u&&b.size>0)for(const f of C(u)){const y=String(f?.value||f?.textContent||"").trim();b.has(y)&&f.remove?.()}let x="";if(!!(m&&b.has(m))){const y=C(u).filter(_=>{const w=String(_?.value||"").trim();return w&&!N(w)})[0]||null;if(x=y?String(y.value).trim():"",u)if(y){y.selected=!0,u.value=x;const _=globalThis.jQuery||globalThis.$||null;let w=!1;if(typeof _=="function")try{_(u).val(x).trigger("change"),w=!0}catch{w=!1}!w&&typeof globalThis.Event=="function"&&u.dispatchEvent?.(new globalThis.Event("change",{bubbles:!0}))}else u.value="";l?.powerUserSettings&&typeof l.powerUserSettings=="object"&&(l.powerUserSettings.theme=x);let h=null;try{const _=i?.baseURI||globalThis.location?.origin||"";h=n||(_?await import(new URL("scripts/power-user.js",_).href):null),h?.power_user&&typeof h.power_user=="object"&&(h.power_user.theme=x)}catch{}const B=i?.getElementById?.("custom-style")||null,k=i?.getElementById?.("customCSS")||null,P=String(l?.powerUserSettings?.custom_css||h?.power_user?.custom_css||B?.textContent||k?.value||"");/\/\*\s*观月札记/i.test(P)&&(l?.powerUserSettings&&typeof l.powerUserSettings=="object"&&(l.powerUserSettings.custom_css=""),h?.power_user&&typeof h.power_user=="object"&&(h.power_user.custom_css=""),B&&(B.textContent=""),k&&"value"in k&&(k.value="")),l?.saveSettingsDebounced?.()}const Q=r.length>0&&d.length===0,G=r.length===0?"移除观月札记主题失败，请刷新后重试":x?`已安全移除 ${r.length} 个观月札记主题，并切回「${x}」`:`已安全移除 ${r.length} 个观月札记主题（未影响其他美化）`;return{ok:Q,removedNames:r,failedNames:d,switchedTo:x,message:G}}g(Z,"removeSavedMoonNoteThemes");async function q(t,{getContext:s,fetchImpl:i=globalThis.fetch,doc:n=globalThis.document,powerUserModule:l=null}={}){const e=s?.();if(typeof i=="function"){const r=n?.baseURI||globalThis.location?.origin||"http://localhost/",d={"Content-Type":"application/json",...typeof e?.getRequestHeaders=="function"?e.getRequestHeaders():{}},b=await i(new URL("api/themes/save",r).href,{method:"POST",headers:d,body:JSON.stringify(t)});if(!b?.ok)throw new Error(`保存主题失败 (HTTP ${b?.status||0})`)}const o=n?.getElementById?.("themes");let c=!1;if(o){if(c=L(o,t.name),!c&&n?.createElement){const r=n.createElement("option");r.value=t.name,r.textContent=t.name,r.selected=!0,o.appendChild?.(r)||o.append?.(r)}o.value=t.name}if(e?.powerUserSettings&&typeof e.powerUserSettings=="object"){const{name:r,...d}=t;Object.assign(e.powerUserSettings,d,{theme:r})}let m=null;try{const r=n?.baseURI||globalThis.location?.origin||"";if(m=l||(r?await import(new URL("scripts/power-user.js",r).href):null),m?.power_user&&typeof m.power_user=="object"){const{name:d,...b}=t;Object.assign(m.power_user,b,{theme:d})}typeof m?.applyPowerUserSettings=="function"&&m.applyPowerUserSettings()}catch{}if(!c&&m?.power_user?.theme===t.name){const r=n?.getElementById?.("ui-preset-update-button");if(r&&typeof r.click=="function")try{if(r.click(),o&&typeof setTimeout=="function"){const d=g(()=>{const b=o.value===t.name?t.name:"";L(o,b)},"sweepDupes");setTimeout(d,350),setTimeout(d,1200)}}catch{}}if(typeof t.hotswap_enabled=="boolean"){n?.body?.classList?.toggle?.("no-hotswap",!t.hotswap_enabled);const r=n?.getElementById?.("hotswapEnabled");r&&"checked"in r&&(r.checked=t.hotswap_enabled)}return j(n,t),typeof globalThis.CustomEvent=="function"&&globalThis.dispatchEvent?.(new globalThis.CustomEvent("resize")),e?.saveSettingsDebounced?.(),t.name}g(q,"persistAndActivateHostTheme");async function X(t="auto",{getContext:s,fetchImpl:i=globalThis.fetch,doc:n=globalThis.document,powerUserModule:l=null,rawThemeData:e=null}={}){let o=e||H;if(!o){if(typeof i!="function")throw new Error("当前环境无法读取内置《观月札记》主题资源");const b=new URL("../../assets/themes/观月札记V1.1.3.json",import.meta.url).href,u=await i(b,{method:"GET",cache:"no-store"});if(!u?.ok)throw new Error(`读取内置《观月札记》资源失败 (HTTP ${u?.status||0})`);o=await u.json(),H=o}const c=!!globalThis.matchMedia?.("(prefers-color-scheme: dark)")?.matches,m=t==="day"?"day":t==="night"?"night":"auto",r=D(o,m,{preferDark:c});return{ok:!0,name:await q(r,{getContext:s,fetchImpl:i,doc:n,powerUserModule:l}),modeId:m,author:U.author,license:U.license}}g(X,"applyMoonNoteTheme");async function tt(t="night",{getContext:s,fetchImpl:i=globalThis.fetch,doc:n=globalThis.document,powerUserModule:l=null}={}){const e=v[t]||v.night,o={...e.theme};return{ok:!0,name:await q(o,{getContext:s,fetchImpl:i,doc:n,powerUserModule:l}),modeId:e.id}}g(tt,"applyCompanionTheme");function et({getContext:t,doc:s=globalThis.document}={}){const i=S({getContext:t,doc:s}),n=i===T?v.night:i===$?v.day:null;if(n){j(s,n.theme);const e=t?.();if(e?.powerUserSettings&&typeof e.powerUserSettings=="object"&&e.powerUserSettings.custom_css!==n.theme.custom_css){const{name:c,...m}=n.theme,r=typeof e.powerUserSettings.compact_input_area=="boolean"?e.powerUserSettings.compact_input_area:void 0;Object.assign(e.powerUserSettings,m,{theme:c}),typeof r=="boolean"&&(e.powerUserSettings.compact_input_area=r),e.saveSettingsDebounced?.()}return!0}if(i===M||i===O||i===E){const e=t?.(),o=e?.powerUserSettings,c=s?.getElementById?.("custom-style")||null,m=s?.getElementById?.("customCSS")||null,r=String(o?.custom_css||c?.textContent||"");let d=r;if(I.test(d)&&(d=d.replace(I,`$1"${z}";`)),R.test(d)&&(d=d.replace(R,"$1")),d!==r)return o&&typeof o=="object"&&(o.custom_css=d),c&&(c.textContent=d),m&&"value"in m&&(m.value=d),e?.saveSettingsDebounced?.(),!0}return!1}g(et,"syncActiveCompanionThemeOnBoot");export{v as COMPANION_THEMES,$ as COMPANION_THEME_DAY_NAME,T as COMPANION_THEME_NIGHT_NAME,z as MOON_NOTE_DEFAULT_INPUT_HINT,Y as MOON_NOTE_ORIGINAL_INPUT_HINT,M as MOON_NOTE_THEME_AUTO_NAME,O as MOON_NOTE_THEME_DAY_NAME,U as MOON_NOTE_THEME_META,A as MOON_NOTE_THEME_MODES,E as MOON_NOTE_THEME_NIGHT_NAME,tt as applyCompanionTheme,X as applyMoonNoteTheme,j as applySmartThemeVarsImmediate,D as buildMoonNoteThemeVariant,S as getActiveHostThemeName,N as isMoonNoteThemeName,W as listSavedMoonNoteThemes,Z as removeSavedMoonNoteThemes,et as syncActiveCompanionThemeOnBoot};
