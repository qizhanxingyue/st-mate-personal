/*! st-mate 1.1.37 · Ayan Atelier · private mobile build. See source/ and NOTICE.md */
var me=Object.defineProperty;var g=(n,i)=>me(n,"name",{value:i,configurable:!0});import{isMoonNoteThemeName as ue}from"./companion-kit-bf8adeac.js";import{bj as O,bn as oe,q as he,bo as pe,j as K,bp as ne,T as se,bq as j,br as fe}from"./app-66d6e19e.js";import{s as be}from"./file-saver-63c77179.js";import{normalizeAssistantMessages as ge,stripThinkingBlocks as _e,removeJsonTrailingCommas as xe}from"./assistant-core-800170b7.js";import{importThemeObjectToHost as ye}from"./smart-importer-f75e5951.js";const U=Object.freeze(["main_text_color","italics_text_color","underline_text_color","quote_text_color","blur_tint_color","chat_tint_color","user_mes_blur_tint_color","bot_mes_blur_tint_color","shadow_color","border_color"]),V=Object.freeze({main_text_color:"rgba(232, 228, 222, 1)",italics_text_color:"rgba(182, 174, 165, 1)",underline_text_color:"rgba(196, 176, 148, 1)",quote_text_color:"rgba(224, 194, 148, 1)",blur_tint_color:"rgba(22, 23, 27, 0.88)",chat_tint_color:"rgba(18, 19, 23, 0.86)",user_mes_blur_tint_color:"rgba(38, 41, 50, 0.68)",bot_mes_blur_tint_color:"rgba(28, 30, 36, 0.72)",shadow_color:"rgba(0, 0, 0, 0.45)",border_color:"rgba(255, 255, 255, 0.12)"}),Te=Object.freeze({main_text_color:"rgba(46, 42, 38, 1)",italics_text_color:"rgba(116, 108, 98, 1)",underline_text_color:"rgba(164, 96, 82, 1)",quote_text_color:"rgba(124, 82, 62, 1)",blur_tint_color:"rgba(244, 240, 232, 0.94)",chat_tint_color:"rgba(250, 247, 241, 0.94)",user_mes_blur_tint_color:"rgba(238, 231, 220, 0.86)",bot_mes_blur_tint_color:"rgba(255, 253, 249, 0.88)",shadow_color:"rgba(42, 36, 28, 0.14)",border_color:"rgba(64, 56, 46, 0.18)"}),Se=Object.freeze(["按你的气质和喜好，自由挑一套最像你的风格","想要温暖一点的浅色系，带点纸感或手账味","想要你的风格，但是深色杂志风主题","想要甜一点、轻松可爱的风格"]),ke=Object.freeze([{id:"auto",label:"随角色"},{id:"light",label:"浅色"},{id:"dark",label:"深色"}]),Y="auto",Z=Object.freeze([{id:"auto",label:"随角色",shortDesc:"交给角色按世界观自由混搭（纸纹 / 双线框 / 气泡 / 手账 / 杂志等，仅内置居中防拉满护栏）",readingWidthPx:820,aiHint:"系统仅保留了隐形电脑端居中护栏，完全开放视觉设计权给你！请打破千篇一律的“深色半透圆角卡片”，从纸纹底面（方格/点阵/宣纸）、古籍双细线框（outline-offset）、杂志锐利直角、手账虚线缝边+荧光笔对白、手绘硬偏移阴影（box-shadow: 3px 3px 0）、拍立得白边头像、独立对白气泡（p.stm-q-solo > q）与居中分隔符中，挑最贴合你世界观与用户心情的一派大胆发挥！"},{id:"dialogue_bubbles",label:"独立气泡",shortDesc:"旁白无框落底 + 纯对白独立圆角气泡 + 混排句行内轻胶囊",readingWidthPx:820,aiHint:"系统骨架已铺好旁白无框落底与 p.stm-q-solo > q 独立对白气泡；请重点调校整体配色氛围、对白气泡色温、角色名气质与输入框点缀。"},{id:"ink_xuan",label:"水墨古风",shortDesc:"古籍双细线内框 + 宣纸/墨韵留白 + 居中 ◇ 分隔与印章感角色名",readingWidthPx:800,aiHint:"系统骨架已铺好古籍双细线内框（outline-offset）与居中 ◇ 分隔；请搭配温润宣纸浅色或深墨山水深色，善用朱砂/黛青/松烟点缀，保持清雅留白。"},{id:"magazine_folio",label:"杂志报刊",shortDesc:"锐利 0px 直角刊物框 + 报刊顶线与高对比社论留白",readingWidthPx:820,aiHint:"系统骨架已铺好锐利直角 0px 刊物框与社论标头；请追求高对比、克制干净的印刷质感（黑白、灰银、纸白墨黑或深炭暖白都很出彩），不要加回大圆角。"},{id:"journal_grid",label:"奶油手账",shortDesc:"纯 CSS 方格纸纹 + 虚线缝边 + 拍立得白边头像 + 荧光笔对白",readingWidthPx:820,aiHint:"系统骨架已铺好方格手账纸底纹、虚线缝边、拍立得头像与荧光笔对白；请挑选温暖柔和或清新可爱的低饱和撞色（奶油红、淡雾蓝、抹茶、焦糖等）。"},{id:"comic_window",label:"手绘漫画",shortDesc:"利落边框 + 硬边偏移阴影 (3px 3px 0) + 胶囊标签活泼质感",readingWidthPx:820,aiHint:"系统骨架已铺好利落边框与硬偏移阴影；请选用明快有辨识度的主题色与高可读底色，营造轻松俏皮的手绘/复古桌面窗口感。"},{id:"minimal_book",label:"极简书页",shortDesc:"无框双色静读 + 780px 书籍黄金版心 + 极轻细线分隔",readingWidthPx:780,aiHint:"系统骨架已铺好 780px 书籍黄金阅读宽与极简无框双色排版；请极度克制，只用 2 种主色打磨高舒适度长文阅读体验。"}]),$e=/\/\*\s*===\s*STM_LAYOUT_SKELETON_START:([a-z0-9_]+)\s*===\s*\*\/[\s\S]*?\/\*\s*===\s*STM_LAYOUT_SKELETON_END\s*===\s*\*\//i;function T(n,i,t){const o=j(n)||j(t)||{r:180,g:160,b:130},e=Math.round(Math.min(1,Math.max(0,Number(i)))*100)/100;return`rgba(${Math.round(o.r)}, ${Math.round(o.g)}, ${Math.round(o.b)}, ${e})`}g(T,"rgbaWithAlpha");function H(n,i,t=.2,o=.72){const e=j(n)||{r:22,g:24,b:28},s=j(i)||{r:196,g:164,b:124},a=Math.min(1,Math.max(0,Number(t))),r=Math.round(e.r*(1-a)+s.r*a),d=Math.round(e.g*(1-a)+s.g*a),l=Math.round(e.b*(1-a)+s.b*a),c=Math.round(Math.min(1,Math.max(0,Number(o)))*100)/100;return`rgba(${r}, ${d}, ${l}, ${c})`}g(H,"mixRgbaColors");function J(n){return Z.find(i=>i.id===n)||Z[0]}g(J,"getThemeLayoutTemplate");function we(n,i={}){const t=J(n),e=Q(i).tone==="light",s=i.chat_tint_color||(e?"rgba(250, 247, 241, 0.94)":"rgba(18, 19, 23, 0.88)"),a=i.bot_mes_blur_tint_color||s,r=i.user_mes_blur_tint_color||a,d=i.main_text_color||(e?"rgba(46, 42, 38, 1)":"rgba(232, 228, 222, 1)"),l=i.underline_text_color||i.quote_text_color||"rgba(196, 176, 148, 1)",c=i.quote_text_color||l,p=i.border_color||l,m=i.shadow_color||(e?"rgba(40, 34, 28, 0.16)":"rgba(0, 0, 0, 0.45)"),f=t.readingWidthPx||820,u=e?"rgba(255, 255, 255, 0.72)":"rgba(255, 255, 255, 0.05)",b=T(m,e?.12:.34,m),x=T(p,e?.24:.18,p),$=T(e?d:p,e?.42:.34,p),S=T(l,e?.62:.54,l),C=H(s,a,.35,e?.94:.88),M=T(p,e?.3:.24,p),A=e?H(s,l,.12,.94):H(s,l,.18,.64),_=T(c,e?.34:.3,l),y=T(l,e?.14:.16,l),w=T(c,e?.24:.22,l),k=e?H(r,l,.12,.9):H(r,l,.14,.68),N=T(l,e?.32:.26,p),L=e?H(a,s,.22,.94):H(a,s,.2,.76);T(p,e?.28:.2,p);const P=`
/* 电脑端居中舒适阅读版心（保留 100% 全屏壁纸与书架首页舒展铺开） */
@media screen and (min-width: 769px) {
  #chat:not(.jd-bookshelf-home) .mes {
    width: min(${f}px, calc(100% - 48px));
    max-width: ${f}px;
    margin-left: auto;
    margin-right: auto;
    box-sizing: border-box;
  }
  body:not(.stm-home-cloak) #form_sheld {
    width: min(${f}px, calc(100% - 48px));
    max-width: ${f}px;
    margin-left: auto;
    margin-right: auto;
  }
}

#chat:not(.jd-bookshelf-home) .mes_text {
  line-height: 1.78;
}

#chat:not(.jd-bookshelf-home) .mes_text q,
#chat:not(.jd-bookshelf-home) .mes_text p.stm-q-solo {
  text-indent: 0;
}

#send_textarea {
  resize: none;
  line-height: 1.55;
}

#leftSendForm,
#rightSendForm {
  align-items: center;
}`.trim();if(t.id==="auto")return`/* === STM_LAYOUT_SKELETON_START:auto === */
${P}
/* === STM_LAYOUT_SKELETON_END === */`;let q="";if(t.id==="dialogue_bubbles")q=`
/* 风格：独立气泡流（旁白无框落底 + 纯对白独立气泡） */
#chat:not(.jd-bookshelf-home) .mes {
  margin-top: 8px;
  margin-bottom: 10px;
  padding: 14px 16px;
  border-radius: 12px;
  background: transparent;
  border: none;
  border-bottom: 1px solid ${x};
  box-shadow: none;
}

#chat:not(.jd-bookshelf-home) .mes[is_user="true"] {
  background: ${k};
  border: 1px solid ${N};
  box-shadow: 0 3px 14px ${b};
  margin-top: 12px;
  margin-bottom: 12px;
}

#chat:not(.jd-bookshelf-home) .avatar img {
  border-radius: 10px;
  border: 1px solid ${x};
}

#chat:not(.jd-bookshelf-home) .mes_text p {
  margin: 0.72em 0;
}

#chat:not(.jd-bookshelf-home) .mes_text q {
  padding: 2px 7px;
  margin: 0 2px;
  border-radius: 7px;
  background: ${y};
  border: 1px solid ${w};
  color: var(--SmartThemeQuoteColor);
  text-indent: 0;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
  quotes: none;
}

#chat:not(.jd-bookshelf-home) .mes_text p.stm-q-solo {
  text-indent: 0;
  margin: 11px 0;
}

#chat:not(.jd-bookshelf-home) .mes_text p.stm-q-solo > q {
  display: inline-block;
  max-width: 100%;
  box-sizing: border-box;
  padding: 8px 14px;
  margin: 2px 0;
  border-radius: 11px;
  background: ${A};
  border: 1px solid ${_};
  box-shadow: 0 3px 12px ${b}, inset 0 1px 0 ${u};
  color: var(--SmartThemeQuoteColor);
  text-indent: 0;
  line-height: 1.66;
  quotes: none;
}

#send_form {
  background-color: ${C};
  border: 1px solid ${M};
  border-radius: 14px;
  box-shadow: 0 4px 18px ${b};
  margin-bottom: 6px;
}`.trim();else if(t.id==="ink_xuan"){const E=T(l,e?.88:.9,l),B=T(p,e?.34:.24,p);q=`
/* 风格：水墨古风 / 宣纸折子（古籍双细线框 + 居中 ◇ 分隔） */
#chat:not(.jd-bookshelf-home) .mes {
  position: relative;
  margin-top: 14px;
  margin-bottom: 18px;
  padding: 18px 22px 24px;
  border-radius: 2px;
  background: ${L};
  border: 1px solid ${$};
  outline: 1px solid ${B};
  outline-offset: -5px;
  box-shadow: 0 4px 16px ${b};
}

#chat:not(.jd-bookshelf-home) .mes::after {
  content: "— ◇ —";
  position: absolute;
  left: 50%;
  bottom: 4px;
  transform: translateX(-50%);
  font-size: 10px;
  letter-spacing: 0.35em;
  color: ${S};
  opacity: 0.72;
  pointer-events: none;
}

#chat:not(.jd-bookshelf-home) .mes[is_user="true"] {
  background: ${k};
  border-color: ${S};
}

#chat:not(.jd-bookshelf-home) .avatar img {
  border-radius: 2px;
  padding: 2px;
  background: ${s};
  border: 1px solid ${$};
}

#chat:not(.jd-bookshelf-home) .ch_name {
  display: inline-block;
  padding: 1px 8px;
  border-left: 2.5px solid ${E};
  letter-spacing: 0.14em;
  font-weight: 600;
}

#chat:not(.jd-bookshelf-home) .mes_text {
  line-height: 1.88;
  letter-spacing: 0.03em;
}

#chat:not(.jd-bookshelf-home) .mes_text p.stm-q-solo > q {
  display: inline-block;
  padding: 5px 12px;
  border-left: 2px solid ${E};
  background: ${y};
  color: var(--SmartThemeQuoteColor);
  text-indent: 0;
  quotes: none;
}

#send_form {
  background-color: ${C};
  border: 1px solid ${$};
  outline: 1px solid ${B};
  outline-offset: -3px;
  border-radius: 2px;
  margin-bottom: 6px;
}`.trim()}else if(t.id==="magazine_folio")q=`
/* 风格：杂志报刊 / Folio 社论风（锐利直角 0px + 刊物细框） */
#chat:not(.jd-bookshelf-home) .mes {
  margin-top: 12px;
  margin-bottom: 12px;
  padding: 16px 20px;
  border-radius: 0;
  background: ${L};
  border: 1px solid ${x};
  border-top: 2px solid ${$};
  box-shadow: none;
}

#chat:not(.jd-bookshelf-home) .mes[is_user="true"] {
  background: ${k};
  border-top-color: ${S};
}

#chat:not(.jd-bookshelf-home) .avatar img {
  border-radius: 0;
  border: 1px solid ${$};
}

#chat:not(.jd-bookshelf-home) .ch_name {
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 0.9em;
  font-weight: 700;
  padding-bottom: 3px;
  border-bottom: 1px solid ${x};
}

#chat:not(.jd-bookshelf-home) .mes_text p {
  margin: 0.72em 0;
}

#chat:not(.jd-bookshelf-home) .mes_text p.stm-q-solo > q {
  display: inline-block;
  padding: 6px 14px;
  border-left: 3px solid ${S};
  background: ${y};
  border-radius: 0;
  color: var(--SmartThemeQuoteColor);
  text-indent: 0;
  quotes: none;
}

#send_form {
  background-color: ${C};
  border: 1px solid ${$};
  border-radius: 0;
  box-shadow: none;
  margin-bottom: 6px;
}`.trim();else if(t.id==="journal_grid"){const E=T(e?d:p,e?.06:.07,p),B=T(l,e?.28:.24,l);q=`
/* 风格：奶油手账 / 方格拼贴（纯 CSS 网格纸纹 + 虚线缝边 + 拍立得头像 + 荧光笔对白） */
#chat:not(.jd-bookshelf-home) {
  background-image:
    linear-gradient(${E} 1px, transparent 1px),
    linear-gradient(90deg, ${E} 1px, transparent 1px);
  background-size: 24px 24px;
}

#chat:not(.jd-bookshelf-home) .mes {
  margin-top: 12px;
  margin-bottom: 14px;
  padding: 15px 18px;
  border-radius: 14px;
  background: ${L};
  border: 1.5px dashed ${N};
  box-shadow: 0 3px 12px ${b};
}

#chat:not(.jd-bookshelf-home) .mes[is_user="true"] {
  background: ${k};
  border-style: dashed;
  border-color: ${S};
}

#chat:not(.jd-bookshelf-home) .avatar img {
  border-radius: 4px;
  padding: 3px 3px 8px;
  background: ${e?"rgba(255, 255, 255, 0.96)":"rgba(242, 238, 232, 0.92)"};
  border: 1px solid ${x};
  box-shadow: 0 3px 8px ${b};
}

#chat:not(.jd-bookshelf-home) .mes_text q {
  padding: 1px 4px;
  border-radius: 4px;
  background: linear-gradient(transparent 54%, ${B} 54%);
  color: var(--SmartThemeQuoteColor);
  text-indent: 0;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
  quotes: none;
}

#chat:not(.jd-bookshelf-home) .mes_text p.stm-q-solo > q {
  display: inline-block;
  padding: 7px 14px;
  border-radius: 12px;
  background: ${A};
  border: 1px dashed ${_};
  color: var(--SmartThemeQuoteColor);
  text-indent: 0;
  quotes: none;
}

#send_form {
  background-color: ${C};
  border: 1.5px dashed ${M};
  border-radius: 16px;
  box-shadow: 0 3px 12px ${b};
  margin-bottom: 6px;
}`.trim()}else if(t.id==="comic_window"){const E=T(e?d:l,e?.72:.62,p),B=T(e?d:m,e?.24:.58,m);q=`
/* 风格：手绘漫画 / 复古窗口（利落细框 + 硬边偏移阴影 3px 3px 0） */
#chat:not(.jd-bookshelf-home) .mes {
  margin-top: 12px;
  margin-bottom: 14px;
  padding: 14px 18px;
  border-radius: 10px;
  background: ${L};
  border: 1.5px solid ${E};
  box-shadow: 3px 3px 0 ${B};
}

#chat:not(.jd-bookshelf-home) .mes[is_user="true"] {
  background: ${k};
  border-color: ${S};
  box-shadow: 3px 3px 0 ${T(l,.32,B)};
}

#chat:not(.jd-bookshelf-home) .avatar img {
  border-radius: 8px;
  border: 1.5px solid ${E};
  box-shadow: 2px 2px 0 ${B};
}

#chat:not(.jd-bookshelf-home) .ch_name {
  display: inline-block;
  padding: 1px 9px;
  border-radius: 999px;
  border: 1.5px solid ${E};
  background: ${y};
  font-weight: 700;
  font-size: 0.9em;
}

#chat:not(.jd-bookshelf-home) .mes_text p.stm-q-solo > q {
  display: inline-block;
  padding: 7px 13px;
  border-radius: 10px;
  background: ${A};
  border: 1.5px solid ${E};
  box-shadow: 2px 2px 0 ${B};
  color: var(--SmartThemeQuoteColor);
  text-indent: 0;
  quotes: none;
}

#send_form {
  background-color: ${C};
  border: 1.5px solid ${E};
  border-radius: 10px;
  box-shadow: 3px 3px 0 ${B};
  margin-bottom: 8px;
}`.trim()}else t.id==="minimal_book"&&(q=`
/* 风格：极简书页 / 双色静读 */
#chat:not(.jd-bookshelf-home) .mes {
  margin-top: 6px;
  margin-bottom: 6px;
  padding: 16px 18px;
  border-radius: 4px;
  background: transparent;
  border: none;
  border-bottom: 1px solid ${x};
  box-shadow: none;
}

#chat:not(.jd-bookshelf-home) .mes[is_user="true"] {
  background: ${T(r,e?.5:.34,r)};
  border-radius: 8px;
  border-bottom-color: transparent;
}

#chat:not(.jd-bookshelf-home) .avatar img {
  border-radius: 50%;
  border: 1px solid ${x};
}

#chat:not(.jd-bookshelf-home) .mes_text {
  line-height: 1.84;
}

#chat:not(.jd-bookshelf-home) .mes_text p {
  margin: 0.78em 0;
}

#send_form {
  background-color: ${C};
  border: 1px solid ${M};
  border-radius: 10px;
  box-shadow: none;
  margin-bottom: 6px;
}`.trim());const F=[q,P].filter(Boolean).join(`

`);return`/* === STM_LAYOUT_SKELETON_START:${t.id} === */
${F}
/* === STM_LAYOUT_SKELETON_END === */`}g(we,"buildLayoutSkeletonCss");function re(n=""){return String(n||"").replace($e,"").trim()}g(re,"stripLayoutSkeletonCss");function ie(n,i=Y){if(!n||typeof n!="object")return n;const t=J(i),o=re(n.custom_css||""),e=we(t.id,n),s=o?`${e}

${o}`:e;return{...n,chat_width:100,custom_css:s}}g(ie,"applyLayoutTemplateToTheme");function X(n,i=globalThis.document){const t=String(n||"").replace(/^\/+/,""),o=[i?.baseURI,globalThis.location?.href];for(const e of o)if(typeof e=="string"&&/^(?:https?|tauri|capacitor|app):\/\//i.test(e))try{return new URL(t,e).href}catch{}return`/${t}`}g(X,"resolveEndpointHref");function I(n,i="未命名美化"){return String(n||"").trim().replace(/\.json$/i,"").replace(/[\\/:*?"<>|]/g,"_").replace(/\s+/g," ").slice(0,110).trim()||i}g(I,"cleanThemeFileName");function D(n,i="rgba(232, 228, 222, 1)"){const t=j(n);if(!t)return i;const o=Math.min(255,Math.max(0,Math.round(t.r))),e=Math.min(255,Math.max(0,Math.round(t.g))),s=Math.min(255,Math.max(0,Math.round(t.b))),a=Number.isFinite(t.a)?Math.min(1,Math.max(0,t.a)):1,r=Math.round(a*100)/100;return`rgba(${o}, ${e}, ${s}, ${r})`}g(D,"normalizeColorToRgba");function Q(n){if(!n||typeof n!="object")return{tone:"unknown",toneLabel:"未加载",swatches:[]};const i=[{key:"chat_tint_color",label:"聊天底色"},{key:"bot_mes_blur_tint_color",label:"角色气泡"},{key:"main_text_color",label:"正文色"},{key:"quote_text_color",label:"对白色"},{key:"italics_text_color",label:"斜体色"}],t=[];for(const a of i){const r=String(n[a.key]||"").trim(),d=j(r);d&&t.push({key:a.key,label:a.label,color:D(r),rgba:d})}const o=j(n.chat_tint_color)||j(n.blur_tint_color)||j(n.bot_mes_blur_tint_color),e=j(n.main_text_color);let s="unknown";return o&&o.a>=.25?s=(.299*o.r+.587*o.g+.114*o.b)/255>=.55?"light":"dark":e&&(s=(.299*e.r+.587*e.g+.114*e.b)/255<.45?"light":"dark"),{tone:s,toneLabel:s==="light"?"浅色系":s==="dark"?"深色系":"混合色调",swatches:t.slice(0,5)}}g(Q,"extractThemeColorSwatches");function ve(n,i=""){const t=String(n||"").replace(/^\uFEFF/,"").trim();if(!t)return{ok:!1,error:"文件内容为空，请重新选择美化主题 .json 文件"};let o;try{o=JSON.parse(t)}catch{return{ok:!1,error:"JSON 语法格式损坏，无法解析这份文件"}}if(!o||typeof o!="object"||Array.isArray(o))return{ok:!1,error:"这份文件不是标准的酒馆美化主题对象"};if(Array.isArray(o.prompts)||Array.isArray(o.prompt_order))return{ok:!1,error:"这看起来是一份「对话预设」文件，请前往「预设馆」导入"};if(o.spec==="chara_card_v2"||o.spec==="chara_card_v3"||"first_mes"in o)return{ok:!1,error:"这看起来是一张「角色卡」文件，请从书架或角色卡库导入"};if(o.entries&&typeof o.entries=="object"&&!("custom_css"in o))return{ok:!1,error:"这看起来是一本「世界书」文件，请前往「世界书」导入"};if(o.type==="script"&&typeof o.content=="string")return{ok:!1,error:"这是「酒馆助手脚本」文件，请先导入到酒馆助手，再在主题卡片里点击链条绑定联动"};if(typeof o.scriptName=="string"&&("findRegex"in o||"replaceString"in o))return{ok:!1,error:"这是一条「正则脚本」，请先导入到酒馆正则，再在主题卡片里点击链条绑定联动"};if(!("main_text_color"in o&&"blur_tint_color"in o||"chat_tint_color"in o&&"user_mes_blur_tint_color"in o||typeof o.custom_css=="string"&&("blur_strength"in o||"main_text_color"in o||"quote_text_color"in o||"fast_ui_mode"in o||"name"in o)))return{ok:!1,error:"未检测到酒馆美化主题的配色或样式字段，请确认选择的是正确的主题 .json"};const s=I(i,"导入美化"),a=I(o.name||s,s),r={...o,name:a,custom_css:typeof o.custom_css=="string"?o.custom_css:""};for(const d of U)typeof r[d]=="string"&&r[d].trim()&&(r[d]=D(r[d],V[d]));return{ok:!0,theme:r}}g(ve,"parseThemeJsonFileText");function ae({getContext:n,doc:i=globalThis.document}={}){const o=(typeof n=="function"?n():null)?.powerUserSettings,e=K({getContext:n,doc:i}),s=String(e.activeTheme||o?.theme||"").trim();if(!s)return null;const a=i?.getElementById?.("custom-style"),r=typeof o?.custom_css=="string"?o.custom_css:typeof a?.textContent=="string"?a.textContent:"",d={name:s,custom_css:r};if(o&&typeof o=="object"){const l=[...U,"blur_strength","shadow_width","font_scale","fast_ui_mode","waifuMode","avatar_style","chat_display","toastr_position","noShadows","chat_width","timer_enabled","timestamps_enabled","timestamp_model_icon","mesIDDisplay_enabled","hideChatAvatars_enabled","message_token_count_enabled","expand_message_actions","enableZenSliders","enableLabMode","hotswap_enabled","bogus_folders","zoomed_avatar_magnification","reduced_motion","compact_input_area","show_swipe_num_all_messages","click_to_edit","media_display"];for(const c of l)o[c]!==void 0&&(d[c]=o[c])}return d}g(ae,"buildActiveThemeSnapshotFromContext");async function Ce({getContext:n,fetchImpl:i=globalThis.fetch,doc:t=globalThis.document}={}){const o=typeof n=="function"?n():null,e=K({getContext:n,doc:t}),s=new Map;let a=!1;if(typeof i=="function")try{const c={"Content-Type":"application/json",...typeof o?.getRequestHeaders=="function"?o.getRequestHeaders():{}},p=await i(X("api/settings/get",t),{method:"POST",headers:c,body:JSON.stringify({})});if(p?.ok){const m=await p.json(),f=Array.isArray(m?.themes)?m.themes:[];for(const u of f){if(!u||typeof u!="object")continue;const b=String(u.name||"").trim();b&&s.set(b,{...u,name:b,custom_css:typeof u.custom_css=="string"?u.custom_css:""})}a=!0}}catch{}const r=ae({getContext:n,doc:t});if(r?.name){const c=s.get(r.name);s.set(r.name,c?{...c,...r}:r)}const d=[],l=new Set;for(const c of e.themeNames){const p=String(c||"").trim();!p||l.has(p)||(l.add(p),d.push(p))}for(const c of s.keys())l.has(c)||(l.add(c),d.push(c));return{activeTheme:e.activeTheme||r?.name||"",themeNames:d,themesByName:s,fetchedFromServer:a}}g(Ce,"fetchHostThemeCatalog");function Ee(n,i,t=null){const o=O(n),e=String(i||"").trim();if(!e)return[];const s=Array.isArray(t?.characters)?t.characters:[],a=Array.isArray(t?.groups)?t.groups:[],r=oe(t),d=[];for(const[l,c]of Object.entries(o.charBindings||{})){if(!c||c.theme!==e)continue;let p=l;if(l.startsWith("char:")){const m=l.slice(5);if(m.startsWith("#")){const f=s[Number(m.slice(1))];p=String(f?.name||m).trim()}else{const f=s.find(u=>String(u?.avatar||"").trim()===m);p=String(f?.name||m.replace(/\.[^.]+$/,"")).trim()}}else if(l.startsWith("group:")){const m=l.slice(6),f=a.find(u=>String(u?.id||"").trim()===m);p=String(f?.name||`群聊 ${m}`).trim()}d.push({entityKey:l,label:p||"未知角色",isCurrentActive:!!(r&&r===l)})}return d.sort((l,c)=>Number(c.isCurrentActive)-Number(l.isCurrentActive)),d}g(Ee,"listBoundEntitiesForTheme");function Me(n,{getContext:i,store:t,doc:o=globalThis.document,baselineTracker:e=null}={}){const s=String(n||"").trim();if(!s||!t)return{ok:!1};const a=typeof i=="function"?i():null,r=oe(a);if(r&&r===s)return he({getContext:i,store:t,doc:o,baselineTracker:e,themeName:""});const d=O(t.get().appearanceStudio),l=d.charBindings[s];if(!l||!l.theme)return{ok:!0,unchanged:!0};const c={...d.charBindings};return l.vibe?c[s]={theme:"",vibe:l.vibe}:delete c[s],t.update({appearanceStudio:O({...d,charBindings:c})},{silent:!0}),{ok:!0,entityKey:s}}g(Me,"unbindThemeFromEntityKey");function ce(n,i,t=""){const o=O(n),e=String(i||"").trim(),s=String(t||"").trim();if(!e||e===s)return o;const a=o.themeGroups.map(m=>{const f=[],u=new Set;for(const b of m.themes){const x=b===e?s:b;!x||u.has(x)||(u.add(x),f.push(x))}return{...m,themes:f}}),r=[],d=new Set;for(const m of o.favoriteThemes){const f=m===e?s:m;!f||d.has(f)||(d.add(f),r.push(f))}const l={...o.themeCompanions};l[e]&&(s&&!l[s]&&(l[s]=l[e]),delete l[e]);const c={};for(const[m,f]of Object.entries(o.charBindings))f?.theme===e?s?c[m]={...f,theme:s}:f.vibe&&(c[m]={theme:"",vibe:f.vibe}):c[m]=f;const p=o.defaultTheme===e?s:o.defaultTheme;return O({...o,defaultTheme:p,themeGroups:a,favoriteThemes:r,themeCompanions:l,charBindings:c})}g(ce,"migrateAppearanceStudioThemeName");async function le(n,{getContext:i,fetchImpl:t=globalThis.fetch,doc:o=globalThis.document,powerUserModule:e=null,activate:s=!0}={}){const a=I(n?.name,"自定义美化"),r={...n,name:a,custom_css:typeof n?.custom_css=="string"?n.custom_css:""};for(const d of U)typeof r[d]=="string"&&r[d].trim()&&(r[d]=D(r[d],V[d]));return ye(r,a,{getContext:i,fetchImpl:t,doc:o,powerUserModule:e,activate:s})}g(le,"saveThemeToHost");async function Be(n,i,{themeObj:t,existingNames:o=[],getContext:e,store:s,fetchImpl:a=globalThis.fetch,doc:r=globalThis.document}={}){const d=String(n||"").trim(),l=I(i,"");if(!d)return{ok:!1,error:"原主题名称无效"};if(!l)return{ok:!1,error:"请输入新的主题名称"};if(d===l)return{ok:!0,name:l,unchanged:!0};if((Array.isArray(o)?o:[]).some(b=>String(b||"").trim().toLowerCase()===l.toLowerCase()))return{ok:!1,error:`主题「${l}」已存在，请换一个名称`};if(!t||typeof t!="object")return{ok:!1,error:"尚未读取到该主题的完整数据，请刷新列表后重试"};const m=K({getContext:e,doc:r}).activeTheme===d;await le({...t,name:l},{getContext:e,fetchImpl:a,doc:r,activate:m});const f=typeof e=="function"?e():null;if(typeof a=="function"){const b={"Content-Type":"application/json",...typeof f?.getRequestHeaders=="function"?f.getRequestHeaders():{}},x=await a(X("api/themes/delete",r),{method:"POST",headers:b,body:JSON.stringify({name:d})});if(!x?.ok&&x?.status!==404)return{ok:!1,error:`新主题已保存，但清理旧文件「${d}」失败 (HTTP ${x?.status||0})`}}const u=r?.getElementById?.("themes");if(u){const b=u.options?[...u.options]:[...u.children||[]];for(const x of b)String(x?.value??"").trim()===d&&x.remove?.();m&&(u.value=l)}if(f?.powerUserSettings&&typeof f.powerUserSettings=="object"&&String(f.powerUserSettings.theme_fallback||"").trim()===d&&(f.powerUserSettings.theme_fallback=l),s){const b=ce(s.get().appearanceStudio,d,l);s.update({appearanceStudio:b},{silent:!0})}return ne(d),f?.saveSettingsDebounced?.(),{ok:!0,oldName:d,name:l,wasActive:m}}g(Be,"renameThemeInHost");async function Ae(n,{fallbackThemes:i=[],getContext:t,store:o,fetchImpl:e=globalThis.fetch,doc:s=globalThis.document}={}){const a=String(n||"").trim();if(!a)return{ok:!1,error:"无效的主题名称"};const r=K({getContext:t,doc:s}),l=[...new Set([...r.themeNames,...i].filter(Boolean))].filter(u=>u!==a);if(l.length===0)return{ok:!1,error:"至少保留一套酒馆主题，无法删除最后一套"};const c=typeof t=="function"?t():null;if(typeof e=="function"){const u={"Content-Type":"application/json",...typeof c?.getRequestHeaders=="function"?c.getRequestHeaders():{}},b=await e(X("api/themes/delete",s),{method:"POST",headers:u,body:JSON.stringify({name:a})});if(!b?.ok&&b?.status!==404)return{ok:!1,error:`删除主题失败 (HTTP ${b?.status||0})`}}ne(a);const p=r.activeTheme===a,m=s?.getElementById?.("themes");if(m){const u=m.options?[...m.options]:[...m.children||[]];for(const b of u)String(b?.value??"").trim()===a&&b.remove?.()}let f="";if(p&&l.length>0){const u=l[0];se(u,{getContext:t,doc:s,force:!0})?.ok&&(f=u)}if(c?.powerUserSettings&&typeof c.powerUserSettings=="object"&&String(c.powerUserSettings.theme_fallback||"").trim()===a){const u=f||(String(c.powerUserSettings.theme||"").trim()!==a?String(c.powerUserSettings.theme||"").trim():"")||l[0]||"";c.powerUserSettings.theme_fallback=u}if(o){const u=ce(o.get().appearanceStudio,a,"");o.update({appearanceStudio:u},{silent:!0})}return c?.saveSettingsDebounced?.(),{ok:!0,deleted:a,wasActive:p,switchedTo:f}}g(Ae,"deleteThemeFromHost");async function Ne(n,{root:i=globalThis,doc:t=globalThis.document}={}){if(!n||typeof n!="object")return{ok:!1,error:"暂无可导出的主题数据"};const o=I(n.name,"theme"),e=JSON.stringify({...n,name:o},null,2),s=new Blob([e],{type:"application/json;charset=utf-8"});return be(s,`${o}.json`,{root:i,doc:t,textContent:e})}g(Ne,"exportThemeToFile");function qe({getContext:n,doc:i=globalThis.document}={}){const t=i?.documentElement?.style,o={},e=["--SmartThemeBodyColor","--SmartThemeEmColor","--SmartThemeUnderlineColor","--SmartThemeQuoteColor","--SmartThemeBlurTintColor","--SmartThemeChatTintColor","--SmartThemeUserMesBlurTintColor","--SmartThemeBotMesBlurTintColor","--SmartThemeShadowColor","--SmartThemeBorderColor","--blurStrength","--shadowWidth"];if(t&&typeof t.getPropertyValue=="function")for(const d of e)o[d]=t.getPropertyValue(d)||"";const s=i?.getElementById?.("custom-style"),a=i?.getElementById?.("customCSS");return{themeName:K({getContext:n,doc:i}).activeTheme||"",cssVars:o,customStyleText:typeof s?.textContent=="string"?s.textContent:"",customCssBoxValue:a&&typeof a.value=="string"?a.value:"",capturedAt:Date.now()}}g(qe,"captureLiveThemeSnapshot");function je(n,{doc:i=globalThis.document}={}){if(!n||typeof n!="object"||!i)return!1;const t={...n};for(const e of U)typeof t[e]=="string"&&t[e].trim()&&(t[e]=D(t[e],V[e]));fe(i,t);const o=i?.documentElement?.style;return o&&(Number.isFinite(Number(t.blur_strength))&&o.setProperty?.("--blurStrength",String(Number(t.blur_strength))),Number.isFinite(Number(t.shadow_width))&&o.setProperty?.("--shadowWidth",String(Number(t.shadow_width)))),typeof globalThis.CustomEvent=="function"&&globalThis.dispatchEvent?.(new globalThis.CustomEvent("resize")),!0}g(je,"applyTemporaryThemePreview");function Le(n,{getContext:i,doc:t=globalThis.document}={}){if(!n||typeof n!="object"||!t)return!1;const o=t?.documentElement?.style;if(o&&n.cssVars)for(const[a,r]of Object.entries(n.cssVars))r?o.setProperty?.(a,r):o.removeProperty?.(a);const e=t?.getElementById?.("custom-style");e&&(e.textContent=n.customStyleText||"");const s=t?.getElementById?.("customCSS");return s&&"value"in s&&(s.value=n.customCssBoxValue||""),n.themeName&&se(n.themeName,{getContext:i,doc:t,force:!1}),typeof globalThis.CustomEvent=="function"&&globalThis.dispatchEvent?.(new globalThis.CustomEvent("resize")),!0}g(Le,"restoreLiveThemeSnapshot");function Re(n=""){return String(n||"").replace(/\/\*[\s\S]*?\*\//g," ")}g(Re,"stripCssComments");function ze(n=""){const i=[],t=String(n||""),o=t.length;let e=0;function s(r){for(e+=1;e<o;){if(t[e]==="\\"){e+=2;continue}if(t[e]===r){e+=1;break}e+=1}}g(s,"skipString");function a(r){let d=e;for(;e<r;){const l=t[e];if(l==='"'||l==="'"){s(l);continue}if(l===";"){e+=1,d=e;continue}if(l==="{"){const c=t.slice(d,e).trim(),p=e+1;let m=1;for(e+=1;e<r&&m>0;){const u=t[e];if(u==='"'||u==="'"){s(u);continue}u==="{"?m+=1:u==="}"&&(m-=1),e+=1}const f=e-1;if(/^@(?:media|supports|layer|container|document)\b/i.test(c)){const u=e;e=p,a(f),e=u}else c&&!c.startsWith("@")&&i.push({selector:c,body:t.slice(p,f)});d=e;continue}e+=1}}return g(a,"walkBlock"),a(o),i}g(ze,"extractCssRuleBlocks");function He({getContext:n,store:i,root:t=globalThis,doc:o=globalThis.document}={}){const e=i?.get?.()||{},s=typeof n=="function"?n():null,a=pe(t),r=new Set(Array.isArray(s?.extensionSettings?.disabledExtensions)?s.extensionSettings.disabledExtensions.map(c=>String(c||"").toLowerCase()):[]),d=[],l=[{id:"Extension-TopInfoBar",label:"TopInfoBar 顶栏扩展",present:g(()=>!!o?.getElementById?.("extensionTopBar"),"present")},{id:"SillyTavern-ThemeEditor",label:"ThemeEditor 美化编辑器",present:g(()=>!!o?.querySelector?.('[id*="theme_editor"], [class*="theme-editor"]'),"present")},{id:"ZDM_ST-UI-Theme",label:"第三方 UI 主题壳子",present:g(()=>!!o?.querySelector?.('[id*="zdm-"], [class*="zdm-theme"]'),"present")}];for(const c of l)!r.has(c.id.toLowerCase())&&c.present()&&d.push(c.label);return{topbarMode:e.topbarMode==="rp"?"rp":"native",bookshelfEnabled:e.modules?.bookshelf!==!1,turboEnabled:e.modules?.perfEngine!==!1,isTauri:!!a?.isTauri,isMobile:!!(a?.isMobile||t?.innerWidth&&t.innerWidth<=768),detectedPlugins:d}}g(He,"collectRuntimeConflictEnv");function G(n=""){const i=[],t=String(n||"");let o=0,e=0,s=0;for(let r=0;r<t.length;r+=1){const d=t[r];if(d==="(")o+=1;else if(d===")"&&o>0)o-=1;else if(d==="[")e+=1;else if(d==="]"&&e>0)e-=1;else if(d===","&&o===0&&e===0){const l=t.slice(s,r).trim();l&&i.push(l),s=r+1}}const a=t.slice(s).trim();return a&&i.push(a),i}g(G,"splitTopLevelSelectors");function de(n,i={}){const t={topbarMode:i.topbarMode==="rp"?"rp":"native",bookshelfEnabled:i.bookshelfEnabled!==!1,turboEnabled:i.turboEnabled!==!1,isTauri:!!i.isTauri,isMobile:!!i.isMobile,detectedPlugins:Array.isArray(i.detectedPlugins)?i.detectedPlugins:[]},o=typeof n?.custom_css=="string"?n.custom_css:"",e=Re(o),s=ze(e),a=Q(n),r=!!(ue(n?.name)||/^伴侣主题\b/.test(String(n?.name||"").trim())),d=[],l=new Set,c=g(h=>{!h||l.has(h.id)||(l.add(h.id),d.push(h))},"pushFinding"),p=s.find(h=>/fullscreen/i.test(h.selector)||!G(h.selector).some(R=>!(!/(^|[\s+~>])#(?:top-bar|top-settings-holder)\b/i.test(R)||/(?:::before|::after|\.stm-|\.drawer-content|#top-bar(?:\s|>)\S|#top-settings-holder(?:\s|>)\S)/i.test(R)))?!1:/(?:display\s*:\s*none|visibility\s*:\s*hidden|height\s*:\s*0(?:px|%|vh|rem)?\s*(?:!important)?\s*(?:;|$))/i.test(h.body));p&&c({id:"topbar_hidden",level:"danger",title:"会把顶栏隐藏掉",summary:"这套美化里把酒馆顶栏设成了隐藏或 0 高度，可能导致伴侣顶栏或原生菜单找不到入口。",suggestion:"装完如果顶部按钮消失，可以直接在伴侣设置里切回「安全模式」或换回上一套主题。",detail:p.selector});const m=s.find(h=>{const v=h.selector,R=/#(?:top-bar|top-settings-holder)\b/i.test(v)&&(/(?:flex-direction\s*:\s*column|writing-mode\s*:\s*vertical)/i.test(h.body)||/(?:position\s*:\s*fixed[^;]*;[\s\S]*?(?:height\s*:\s*100(?:vh|dvh|%)|bottom\s*:\s*0))/i.test(h.body)),W=/(^|[\s,+~>])#sheld\b/i.test(v)&&!/::before|::after/i.test(v)&&/position\s*:\s*fixed/i.test(h.body)&&/top\s*:\s*0(?:\D|$)/i.test(h.body);return R||W});if(m){const h=t.topbarMode==="rp";c({id:"sidebar_layout",level:h?"warn":"info",title:"自带侧边栏 / 重排顶栏结构",summary:h?"这套美化把顶栏或聊天主窗口改成了独立侧栏/全高布局，和你现在开的「伴侣顶栏」容易互相挤占。":"这套美化自带侧边栏或自定义顶栏排版；你当前正好用着「原版顶栏」，通常能自然兼容。",suggestion:h?"如果装完后觉得顶栏重叠或被遮挡，在伴侣「体验优化 → 顶栏风格」切到「原版顶栏」就会顺很多。":"如遇到左侧栏轻微压住抽屉，可以留意伴侣面板是否可拖动或收起侧栏。",detail:m.selector})}const f=s.find(h=>/:has\([^)]*\.openIcon[^)]*\)/i.test(h.selector)&&/(?:display\s*:\s*none|visibility\s*:\s*hidden|opacity\s*:\s*0(?:\D|$))/i.test(h.body));f&&c({id:"has_open_icon_hide",level:"warn",title:"打开菜单时会隐藏聊天区",summary:"检测到抽屉联动隐藏规则（:has(.openIcon)），打开酒馆顶栏抽屉或伴侣面板时可能导致聊天区突然变黑或消失。",suggestion:"这属于该美化的交互设计，如果觉得切面板时黑屏不习惯，可以随时换回其他美化。",detail:f.selector});const u=s.find(h=>{if(/(?:modal|popup|dialog|toast|stm-|zoomed_avatar|lightbox|tooltip|popover|context-menu|fullscreen)/i.test(h.selector))return!1;const v=h.body.match(/z-index\s*:\s*(\d+)/i);return!!(v&&Number(v[1])>=9999)});if(u){const h=u.body.match(/z-index\s*:\s*(\d+)/i);c({id:"ultra_high_zindex",level:"danger",title:"局部层级过高，可能挡住弹窗或浮球",summary:`有普通界面元素被设成了超高层级（z-index: ${h?.[1]||"9999+"}），可能会盖住伴侣抽屉、楼层菜单或悬浮翻楼球。`,suggestion:"导入后如果发现某块按钮压在伴侣面板上面，点开右上角关闭即可切回原主题。",detail:u.selector})}const b=s.find(h=>!/!important/i.test(h.body)||/:not\([^)]*stm-/i.test(h.selector)?!1:G(h.selector).some(z=>/^input\s*\[\s*type\s*=\s*["']?(?:range|checkbox|radio)["']?\s*\]/i.test(z)?!1:/^(\*|button|input|select|textarea|label|dialog)\b/i.test(z)?!/[#.]/.test(z.split(/[\s>+~]/)[0]):!1));b&&c({id:"bare_global_important",level:"danger",title:"存在全页通配样式，容易把弹窗按钮冲花",summary:"这份美化对全页所有的按钮/输入框加了强行覆盖（!important），可能会把伴侣抽屉、设置开关或人设馆里的控件洗白或变透明。",suggestion:"伴侣「设置 → 面板配色」里可以切「深色 / 浅色」独立护盾，减少被外部美化冲花的影响。",detail:b.selector});const x=s.find(h=>/#chat\s*>\s*\.mes\b/i.test(h.selector));x&&c({id:"tt_direct_mes_child",level:r?"info":t.isTauri?"warn":"info",title:r?"伴侣已内置深度兼容适配":t.isTauri?"TauriTavern 虚拟化下气泡排版可能失效":"含 TT 虚拟化敏感写法（#chat > .mes）",summary:r?"这套主题已由 SillyTavern 伴侣内置专门兼容与版心校准，桌面端与手机/TT 端均可放心使用。":t.isTauri?"你当前在 TauriTavern (TT) 中运行，这套美化写死了 `#chat > .mes`，在 TT 虚拟化聊天容器下可能会让气泡边距或版心不生效。":"这套美化使用了 `#chat > .mes` 直接子代选择器；普通浏览器完全正常，但在 TauriTavern (TT) 开启聊天虚拟化时气泡排版可能失效。",suggestion:r?"无需额外调整，直接切换使用即可。":t.isTauri?"若装完发现气泡没生效，可在 TT 设置里关闭聊天虚拟化，或换用兼容 TT 的美化。":"如果你只在电脑或普通手机浏览器用，这条可以直接忽略。",detail:x.selector});const $=s.find(h=>G(h.selector).some(R=>/^(?:html|body)$/i.test(R)?!0:/\.mes_text(?::[a-z-]+(?:\([^)]*\))?)*(?:\s*(?:>\s*)?(?:p|q|em|i|span))?$/i.test(R))?/(?:font-family|font-size|line-height|color)\s*:[^;]*!important/i.test(h.body):!1);$&&c({id:"locks_typography",level:"warn",title:"强锁正文字体/字色，可能盖过 Aa 排版微调",summary:"这套美化用 !important 锁死了正文颜色或字体字号，切换后 Aa 面板里的部分字号、字体或对白改色可能不会生效。",suggestion:"如果喜欢这套美化的原装字体配色，直接用就行；想用 Aa 自由改字体时留意这一点。",detail:$.selector});const S=e.match(/backdrop-filter\s*:\s*blur\s*\(/gi)||[],C=Number(n?.blur_strength||0),M=s.some(h=>/(^|,)\s*\*\s*(?=$|,)/.test(h.selector)&&/transition\s*:/i.test(h.body)),A=(e.match(/@keyframes\b/gi)||[]).length;if(S.length>=4||C>=14||M||A>=4){const h=[];(S.length>=4||C>=14)&&h.push(`较多毛玻璃模糊（${Math.max(S.length,1)} 处）`),M&&h.push("全页通配过渡动画"),A>=4&&h.push(`${A} 组持续动画`),c({id:"heavy_gpu_effects",level:t.isMobile||t.isTauri?"warn":"info",title:"特效偏重，手机端可能稍耗电或掉帧",summary:`检测到${h.join("、")}，在手机浏览器或 TauriTavern 聊长文时可能容易发烫。`,suggestion:t.turboEnabled?"你已开启伴侣「流畅加速引擎」，会自动帮忙卸载一部分离屏重特效。":"如果切上后觉得滑动发涩，建议开启伴侣「流畅加速引擎」。",detail:h.join(" / ")})}const _=e.match(/@import\b[^;]+/gi)||[];if(_.length>0&&c({id:"external_imports",level:"info",title:`包含 ${_.length} 条外链字体 / 样式`,summary:"这份美化通过网络链接加载了外部字体或样式表，国内直连时首次打开可能会稍慢，或遇到外链失效导致字体回退。",suggestion:"属于常见做法，通常不影响功能；若字体没加载出来，可以在 Aa 里改选伴侣内置云端字体。",detail:_[0].slice(0,120)}),t.bookshelfEnabled){const h=s.find(v=>G(v.selector).some(W=>/(^|[\s+~>])#chat\b/i.test(W)&&!/:not\([^)]*jd-bookshelf/i.test(W)&&!/#chat(?:\s|>|\+|~)/i.test(W))&&/(?:max-width|width)\s*:\s*(?:\d{2,3}px|[2-6]\d%)/i.test(v.body));h&&c({id:"bookshelf_narrow_chat",level:"info",title:"对 #chat 设了固定窄宽度",summary:"这份美化限制了聊天区宽度且未排除书架首页；伴侣已内置首页防变瘦护栏，正常情况下会自动兜底铺开。",suggestion:"回到书架首页如果仍觉得偏窄，再反馈排查即可。",detail:h.selector})}const y=e.trim().length;y<60&&c({id:"minimal_css_companion_hint",level:"info",title:"以纯配色为主（自定义 CSS 很轻）",summary:"这份主题文件几乎只有酒馆配色参数、自定义样式极少——干净省电！但如果原作者预览图里有特殊顶栏或小组件，记得确认是否还有配套的《酒馆助手》脚本或全局正则需要一起装。",suggestion:"导入后可以点主题卡片上的链条按钮，把配套脚本/正则和背景图绑在一起自动开关。",detail:`custom_css 长度 ${y} 字符`}),t.detectedPlugins.length>0&&(m||y>1200)&&c({id:"other_ui_plugins_active",level:"info",title:"检测到已开启其他界面美化类扩展",summary:`当前同时启用了：${t.detectedPlugins.join("、")}。和复杂美化叠加使用时，偶尔会出现多余快捷条或样式重影。`,suggestion:"装完如果看到多出来的陌生浮条，先去扩展列表对照关掉对应扩展就能立刻清爽。",detail:t.detectedPlugins.join(", ")});const w={danger:0,warn:1,info:2};d.sort((h,v)=>(w[h.level]??9)-(w[v.level]??9));const k=d.filter(h=>h.level==="danger").length,N=d.filter(h=>h.level==="warn").length,L=d.filter(h=>h.level==="info").length;let P="safe",q="很稳 · 放心用",F="未发现和 SillyTavern 伴侣或常用功能明显打架的写法，可以放心使用。";k>0?(P="conflict",q="容易打架",F=`发现 ${k} 项高风险样式冲突${N?`与 ${N} 项注意项`:""}，建议先看下方说明再决定是否启用。`):N>0?(P="caution",q="轻微注意",F=`整体可用，但有 ${N} 处需要留意的兼容细节，点开看一眼心里更有底。`):L>0&&(F=`未见明显冲突，仅附带 ${L} 条常规小提示，可以安心尝试。`);const E=o?new TextEncoder().encode(o).length:0,B=o?o.split(/\r?\n/).length:0;return{level:P,badgeLabel:q,summaryLine:F,dangerCount:k,warnCount:N,infoCount:L,findings:d,stats:{cssBytes:E,cssLines:B,importCount:_.length,blurCount:S.length,tone:a.tone,toneLabel:a.toneLabel}}}g(de,"scanThemeConflicts");function Ie(n){const i=Array.isArray(n?.characters)?n.characters:[],t=n?.characterId!==void 0&&n?.characterId!==null&&n?.characterId!==""?Number(n.characterId):-1,o=[];for(let e=0;e<i.length;e+=1){const s=i[e];if(!s||typeof s!="object")continue;const a=String(s.name||s.data?.name||"").trim(),r=String(s.avatar||"").trim();if(!a&&!r)continue;const d=String(s.description||s.data?.description||"").trim(),l=String(s.personality||s.data?.personality||"").trim(),c=String(s.first_mes||s.data?.first_mes||"").trim(),p=r?`characters/${encodeURIComponent(r)}`:"";o.push({id:r?`char:${r}`:`char:#${e}`,index:e,name:a||r.replace(/\.[^.]+$/,""),avatar:r,avatarUrl:p,isActive:e===t,description:d,personality:l,firstMes:c})}return o.sort((e,s)=>e.isActive&&!s.isActive?-1:!e.isActive&&s.isActive?1:e.name.localeCompare(s.name,"zh-CN")),o.push({id:"__companion_designer__",index:-1,name:"伴侣视觉设计师",avatar:"",avatarUrl:"",isActive:!1,description:"温柔克制、懂排版与护眼阅读体验的界面视觉设计师，说话自然利落。",personality:"温和、细致、有审美眼光，擅长用低饱和高级配色与恰到好处的留白营造沉浸阅读氛围。",firstMes:"",isFallbackDesigner:!0}),o}g(Ie,"listAvailableThemeCharacters");async function Pe(n,{doc:i=globalThis.document}={}){if(!n||!i||typeof globalThis.Image!="function")return[];try{const t=await new Promise((c,p)=>{const m=new globalThis.Image;m.crossOrigin="anonymous",m.onload=()=>c(m),m.onerror=()=>p(new Error("load failed")),m.src=n}),o=i.createElement("canvas"),e=24;o.width=e,o.height=e;const s=o.getContext?.("2d");if(!s)return[];s.drawImage(t,0,0,e,e);const a=s.getImageData(0,0,e,e).data,r=new Map;for(let c=0;c<a.length;c+=4){if(a[c+3]<180)continue;const m=a[c],f=a[c+1],u=a[c+2],b=Math.max(m,f,u),x=Math.min(m,f,u);if(b<24||x>238)continue;const $=Math.round(m/32)*32,S=Math.round(f/32)*32,C=Math.round(u/32)*32,M=`${$},${S},${C}`,A=b-x,_=r.get(M)||{rSum:0,gSum:0,bSum:0,count:0,score:0};_.rSum+=m,_.gSum+=f,_.bSum+=u,_.count+=1,_.score+=1+A/96,r.set(M,_)}const d=[...r.values()].sort((c,p)=>p.score-c.score),l=[];for(const c of d){const p=Math.round(c.rSum/c.count),m=Math.round(c.gSum/c.count),f=Math.round(c.bSum/c.count);if(!l.some(b=>Math.abs(b.r-p)+Math.abs(b.g-m)+Math.abs(b.b-f)<75)&&(l.push({r:p,g:m,b:f}),l.length>=3))break}return l.map(c=>`rgb(${c.r}, ${c.g}, ${c.b})`)}catch{return[]}}g(Pe,"extractAvatarPaletteColors");function Fe({character:n,userName:i="你",currentThemeName:t="",avatarPalette:o=[],layoutId:e=Y,tonePref:s="auto"}={}){const a=String(n?.name||"伴侣视觉设计师").trim(),r=!!(n&&!n.isFallbackDesigner),d=J(e),l=s==="light"?"【基调指定：护眼浅色系】请务必设计浅色底面（如暖米宣纸、淡雾蓝、奶油白、浅羊皮纸）配深墨高对比文字，绝不要做成暗黑灰底。":s==="dark"?"【基调指定：沉浸深色系】请设计深色氛围底面（如深墨、夜蓝、墨绿、黑金、暗酒红）配柔亮护眼正文。":"【基调自由】请根据你的角色世界观与用户描述大胆决定浅色护眼纸感或深色氛围——千万不要盲目默认做成千篇一律的“深灰半透 + 暗金边”！",c=String(n?.description||"").trim().slice(0,900),p=String(n?.personality||"").trim().slice(0,400),m=String(n?.firstMes||"").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim().slice(0,320);return`${r?[`你现在扮演角色「${a}」，正在陪用户（${i}）一起为 SillyTavern 聊天界面挑选并定制一套专属美化主题。`,c?`【角色设定摘录】
${c}`:"",p?`【性格与气质】
${p}`:"",m?`【说话口吻参考】
${m}`:"",o.length>0?`【角色封面提取参考色】${o.join("、")}（可作为氛围点缀灵感，不必生搬硬套，务必保证正文阅读对比度舒适）`:"",`要求：在 reply 字段里用「${a}」本人自然、鲜活的口吻回应用户（2~4 句话，说明你为什么挑了这套色调与气质，绝对不要用机器人/客服腔！）。`].filter(Boolean).join(`
`):["你是一位温柔克制、审美高级的 SillyTavern 界面视觉设计师，擅长打造耐看护眼的阅读主题。","在 reply 字段里用自然亲切的中文简要介绍这套美化的配色灵感与细节（2~3 句话）。"].join(`
`)}

【输出格式硬要求】
请只输出一个合法 JSON 对象（不要在 JSON 外面再写多余解释，也不要使用尾随逗号）：
{
  "reply": "你用角色口吻说给用户的 2~4 句话",
  "theme": {
    "name": "给这套主题起一个简短好听的名字（如：${a}·夜雨旧笺）",
    "main_text_color": "rgba(r, g, b, 1)",
    "italics_text_color": "rgba(r, g, b, 1)",
    "underline_text_color": "rgba(r, g, b, 1)",
    "quote_text_color": "rgba(r, g, b, 1)",
    "blur_tint_color": "rgba(r, g, b, 0.88)",
    "chat_tint_color": "rgba(r, g, b, 0.86)",
    "user_mes_blur_tint_color": "rgba(r, g, b, 0.72)",
    "bot_mes_blur_tint_color": "rgba(r, g, b, 0.76)",
    "shadow_color": "rgba(r, g, b, 0.35)",
    "border_color": "rgba(r, g, b, 0.16)",
    "blur_strength": 4,
    "shadow_width": 2,
    "custom_css": "精致、安全、克制的自定义 CSS 字符串（可 20~70 行）"
  }
}

【当前所选风格流派：${d.label}】
- ${d.aiHint}
- ${l}
- 可自由使用的纯 CSS 美学技法工具箱（零外链、高辨识度）：
  · 纯 CSS 纸纹底面：方格本 linear-gradient 网格 / 点阵纸 radial-gradient / 护眼宣纸暖白或深墨；
  · 多样边框性格：古籍双细线框 (border + outline-offset: -5px)、杂志锐利直角 (border-radius: 0)、手账虚线缝边 (1.5px dashed)、手绘漫画硬偏移阴影 (box-shadow: 3px 3px 0)；
  · 多样头像与角色名：拍立得白边相框、正圆黑胶环、细线方章、印章色左饰条、大写刊物标头；
  · 多样对白表达：纯对白段 p.stm-q-solo > q 可做独立气泡/引语卡，行内 q 可做荧光笔涂色 (linear-gradient(transparent 55%, ... 55%)) 或轻胶囊，记得对 q 保持 text-indent: 0；
  · 精致楼层分隔：.mes::after 居中极轻符号（如 "— ◇ —" / "· ✦ ·"）。
- 请不要在 custom_css 里对 #chat .mes 写宽边距 margin-left/margin-right 或固定 width，以免破坏电脑端居中版心（上下间距请用 margin-top / margin-bottom）。

【美学与防冲突硬护栏（必须 100% 遵守）】
1. 全部 10 个颜色字段必须写成合法的 rgba(r, g, b, a) 格式，保证正文文字与聊天底色/气泡背景之间有清晰舒适的阅读对比度（深色底配柔亮字，浅色底配深墨字）；对白 quote_text_color 应柔和点亮且不刺眼，斜体 italics_text_color 略有区分度。
2. custom_css 只修饰安全的视觉层：#chat .mes、#chat .mes_block、#chat .mes_text、#chat .mes_text q、#chat .mes_text em、#chat .ch_name、#chat .avatar img、#send_form、#send_textarea（如圆角、柔和边框、微弱阴影、卡片留白、分隔感、输入框质感）。
3. 严禁写直接子代 #chat > .mes，必须写 #chat .mes（兼容 TauriTavern 虚拟化）。
4. 严禁写无作用域的全局裸标签 !important（禁止 button / input / select / textarea / * 带 !important），严禁触碰 .stm-* / #stm-* / .jd-* 容器。
5. 严禁隐藏或改造 #top-bar / #top-settings-holder，严禁把 #sheld 设为 position: fixed; top: 0，严禁写 :has(.openIcon) 隐藏聊天区，严禁 z-index 大于 100。
6. 严禁写 @import 外部网络链接；blur_strength 保持在 0~8 之间，避免大面积重毛玻璃导致手机发烫。
7. 避免对 .mes_text 写 font-family !important 或 font-size !important，把字号与字体的微调空间留给用户。
${t?`（参考：用户当前正在使用主题「${t}」。）`:""}`}g(Fe,"buildCharacterThemeWriterSystemPrompt");function Ue({systemPrompt:n,historyTurns:i=[],latestDraftTheme:t=null,userPrompt:o=""}={}){const e=[];n&&e.push({role:"system",content:n});const s=Array.isArray(i)?i.slice(-6):[];for(const r of s){if(!r)continue;r.userText&&e.push({role:"user",content:String(r.userText).trim()});const d=[];r.reply&&d.push(String(r.reply).trim().slice(0,320)),r.theme?.name&&d.push(`[已生成草稿「${r.theme.name}」: 底色=${r.theme.chat_tint_color||""}, 正文=${r.theme.main_text_color||""}, 对白=${r.theme.quote_text_color||""}]`),d.length>0&&e.push({role:"assistant",content:d.join(`
`)})}const a=t&&typeof t=="object"?`【上一版美化草稿参考（可在此基础上继续微调）】
名称：${t.name||""}
配色：${JSON.stringify(Object.fromEntries(U.map(r=>[r,t[r]]).filter(([,r])=>!!r)))}
当前补充装饰 CSS（节选）：
${re(t.custom_css||"").slice(0,1600)}

`:"";return e.push({role:"user",content:`${a}【用户的本轮要求】
${String(o||"").trim()}`}),ge(e)}g(Ue,"buildCharacterThemeWriterMessages");function De(n=""){let i=String(n||"").trim();const t=[];return i?(/#chat\s*>\s*\.mes\b/i.test(i)&&(i=i.replace(/#chat\s*>\s*\.mes\b/gi,"#chat .mes"),t.push("已自动将 #chat > .mes 转为兼容 TT 的 #chat .mes")),/@import\b[^;]+;?/i.test(i)&&(i=i.replace(/@import\b[^;]+;?/gi,""),t.push("已自动剔除外链 @import 规则防断联")),/z-index\s*:\s*(\d{4,})/i.test(i)&&(i=i.replace(/z-index\s*:\s*(\d{4,})/gi,(o,e)=>Number(e)>=9999?"z-index: 50":`z-index: ${e}`),t.push("已自动将超高 z-index 压回安全层级")),{css:i.trim(),autoFixes:t}):{css:"",autoFixes:t}}g(De,"sanitizeGeneratedThemeCss");function ee(n){const i=String(n||"").trim();if(!i)return null;try{return JSON.parse(i)}catch{try{return JSON.parse(xe(i))}catch{return null}}}g(ee,"tryParseJsonLenient");function We(n){const i=[];let t=0,o=-1,e=!1,s=!1;for(let a=0;a<n.length;a+=1){const r=n[a];if(e){s?s=!1:r==="\\"?s=!0:r==='"'&&(e=!1);continue}if(r==='"'){e=!0;continue}r==="{"?(t===0&&(o=a),t+=1):r==="}"&&t>0&&(t-=1,t===0&&o>=0&&(i.push({start:o,end:a+1,raw:n.slice(o,a+1)}),o=-1))}return i}g(We,"findBalancedJsonObjects");function te(n){return!n||typeof n!="object"||Array.isArray(n)?!1:!!(n.theme&&typeof n.theme=="object"||"main_text_color"in n&&("chat_tint_color"in n||"blur_tint_color"in n))}g(te,"looksLikeWriterPayload");function Oe(n,{fallbackName:i="角色定制美化",baseTheme:t=null,runtimeEnv:o={},layoutId:e=Y,tonePref:s="auto"}={}){const{cleanText:a}=_e(n);if(!a)return{ok:!1,reply:"刚刚没有收到有效回复，可以再试一次。",hasTheme:!1,theme:null,scan:null,autoFixes:[]};let r=null,d="";const l=ee(a);if(te(l)&&(r=l),!r){const _=/```(?:json|jsonc)?\s*([\s\S]*?)```/gi,y=[];let w=_.exec(a);for(;w!==null;)y.push({inner:w[1],start:w.index,end:w.index+w[0].length}),w=_.exec(a);for(let k=y.length-1;k>=0;k-=1){const N=ee(y[k].inner);if(te(N)){r=N,d=`${a.slice(0,y[k].start)}
${a.slice(y[k].end)}`.trim();break}}}if(!r){const _=We(a);for(let y=_.length-1;y>=0;y-=1){const w=ee(_[y].raw);if(te(w)){r=w,d=`${a.slice(0,_[y].start)}
${a.slice(_[y].end)}`.trim();break}}}if(!r)return{ok:!0,reply:a,hasTheme:!1,theme:null,scan:null,autoFixes:[]};const c=r.theme&&typeof r.theme=="object"?r.theme:r,p=String(r.reply||r.message||d||"").trim()||"这套美化已经为你配好啦，可以先点下面预览看看感觉。",m=Q(c),u=m.tone==="light"||m.tone==="unknown"&&s==="light"?Te:V,b={...t&&typeof t=="object"?t:{},...u};for(const _ of U){const y=c[_];typeof y=="string"&&y.trim()?b[_]=D(y,u[_]):b[_]&&(b[_]=D(b[_],u[_]))}const x=Number(c.blur_strength);b.blur_strength=Number.isFinite(x)?Math.min(10,Math.max(0,Math.round(x))):4;const $=Number(c.shadow_width);b.shadow_width=Number.isFinite($)?Math.min(6,Math.max(0,Math.round($))):2;const{css:S,autoFixes:C}=De(c.custom_css||"");b.custom_css=S,b.chat_width=100,b.name=I(c.name||i,i);const M=ie(b,e),A=de(M,o);return{ok:!0,reply:p,hasTheme:!0,layoutId:J(e).id,theme:M,scan:A,autoFixes:C}}g(Oe,"parseCharacterThemeWriterResponse");export{Se as C,Y as D,Z as T,Ee as a,ae as b,He as c,Ae as d,Ne as e,Ce as f,de as g,ie as h,I as i,Q as j,ke as k,Ie as l,J as m,Pe as n,Fe as o,ve as p,Ue as q,Be as r,le as s,Oe as t,Me as u,qe as v,je as w,Le as x};
