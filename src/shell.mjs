import { config } from "./config.mjs";

export const languages = ["en", "zh"];
export const home = (lang) => (lang === "zh" ? "/zh/" : "/");
export const path = (lang, page) => home(lang) + (page ? `${page}/` : "");

export const escape = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

export const bird = `<svg class="bird" viewBox="0 0 384 384" aria-hidden="true"><path class="bird-body" d="M152 132C152 89 188 54 231 54s79 35 79 78v58c0 78-54 130-128 130-66 0-122-33-151-88-4-8 5-15 12-9 14 12 28 18 44 18 39 0 65-29 65-69z"/><path class="bird-wing" d="M208 160c36 0 62 29 62 66 0 38-30 64-66 64-28 0-54-10-71-26 48-5 79-45 75-104z"/><circle class="bird-wing" cx="249" cy="120" r="10"/><path class="bird-beak" d="M304 124l44 19c5 2 5 9 0 11l-44 18z"/></svg>`;

export function masthead(lang) {
  const t = (zh, en) => (lang === "zh" ? zh : en);
  return `<header class="bar">
  <a class="brand" href="${home(lang)}">${bird}<span>${t("晨昏报", "EvenFold")}</span></a>
  <nav aria-label="${t("网站", "Site")}">
    <a href="${home(lang)}#download">${t("下载", "Download")}</a>
    <a class="wide" href="${path(lang, "privacy")}">${t("隐私", "Privacy")}</a>
    <a class="wide" href="${path(lang, "support")}">${t("帮助", "Help")}</a>
    <a data-lang="${t("en", "zh")}" href="@other@" lang="${t("en", "zh-Hans")}" hreflang="${t("en", "zh-Hans")}">${t("English", "中文")}</a>
  </nav>
</header>`;
}

export function colophon(lang, note = "") {
  const t = (zh, en) => (lang === "zh" ? zh : en);
  return `<footer class="colophon">
  <nav aria-label="${t("页脚", "Footer")}">
    <a href="${path(lang, "privacy")}">${t("隐私说明", "Privacy")}</a>
    <a href="${path(lang, "terms")}">${t("使用条款", "Terms")}</a>
    <a href="${path(lang, "support")}">${t("帮助", "Help")}</a>
    <a href="mailto:${config.contact}">${config.contact}</a>
  </nav>
  ${note ? `<p>${note}</p>` : ""}
</footer>`;
}

export function document({ lang, page = "", title, description, body, script = "", indexed = true }) {
  const other = lang === "zh" ? "en" : "zh";
  const url = (code) => config.origin + path(code, page);
  // The English addresses are the ones printed in the app and elsewhere, so a Chinese reader is taken on from them once.
  const greet = lang === "en"
    ? `<script>try{var l=localStorage.getItem("evenfold-lang");if(l==="zh"||(!l&&(navigator.language||"").toLowerCase().indexOf("zh")===0))location.replace("${indexed ? path("zh", page) : ""}"+location.hash)}catch(e){}</script>`
    : "";
  return `<!doctype html>
<html lang="${lang === "zh" ? "zh-Hans" : "en"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#145261">
${indexed ? `<link rel="canonical" href="${url(lang)}">
<link rel="alternate" hreflang="en" href="${url("en")}">
<link rel="alternate" hreflang="zh-Hans" href="${url("zh")}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url(lang)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${config.origin}/assets/${lang === "zh" ? "og-image-zh.png" : "og-image.png"}">
<meta name="twitter:card" content="summary_large_image">
${greet}` : `<meta name="robots" content="noindex">`}
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/evenfold-serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<script src="/assets/site.js" defer></script>${script}
</head>
<body>
<a class="skip" href="#main">${lang === "zh" ? "跳到正文" : "Skip to content"}</a>
${body.replaceAll("@other@", indexed ? path(other, page) : home(other))}
</body>
</html>
`;
}
