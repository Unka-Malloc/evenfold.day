#!/usr/bin/env node
// Writes every page from src/ and content/ into the folder that is published as it is.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "../src/config.mjs";
import { homePage } from "../src/home.mjs";
import { colophon, document, escape, languages, masthead, path as address } from "../src/shell.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const write = (file, text) => {
  const target = path.join(root, file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, text);
};
const folder = (lang, page) => path.join(...[lang === "zh" ? "zh" : "", page, "index.html"].filter(Boolean));

// The Markdown the legal texts are written in: headings, paragraphs, lists, bold, code and links.
function inline(text) {
  return escape(text)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/`(.+?)`/g, "<code>$1</code>")
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .replace(/(^|[\s(（])(https:\/\/evenfold\.day[\w/-]*)/g, '$1<a href="$2">$2</a>')
    .replace(/(^|[\s>:：])([\w.]+@evenfold\.day)(?=<|\s|。|\.|$)/g, '$1<a href="mailto:$2">$2</a>');
}
function prose(source) {
  const [first, ...rest] = source.trim().split(/\n{2,}/);
  const title = first.replace(/^# /, "");
  const html = rest.map((block) => {
    if (block.startsWith("## ")) return `<h2>${inline(block.slice(3))}</h2>`;
    if (block.startsWith("- ")) return `<ul>${block.split("\n").map((line) => `<li>${inline(line.slice(2))}</li>`).join("")}</ul>`;
    return `<p${/^\*\*(Effective|生效)/.test(block) ? ' class="meta"' : ""}>${inline(block.replaceAll("\n", " "))}</p>`;
  }).join("\n");
  return { title, html };
}

const described = {
  privacy: { en: "What EvenFold sends to the model provider you designate, what is stored on your device, and how to delete it.", zh: "晨昏报发送给模型供应商的内容、保存在设备上的内容，以及管理与删除数据的方式。" },
  terms: { en: "The terms for using EvenFold.", zh: "使用晨昏报的条款。" },
  support: { en: "How to install EvenFold, choose a model, turn on sources and put things in.", zh: "怎样安装晨昏报、选模型、打开来源和放东西进来。" }
};
const headings = {
  privacy: { en: "Privacy", zh: "隐私说明" }, terms: { en: "Terms of use", zh: "使用条款" }, support: { en: "Help", zh: "帮助" }
};

for (const lang of languages) {
  write(folder(lang, ""), homePage(lang));
  for (const page of Object.keys(described)) {
    const source = readFileSync(path.join(root, "content", `${page}.${lang}.md`), "utf8")
      .replaceAll("@privacy@", address(lang, "privacy")).replaceAll("@contact@", config.contact);
    const { html } = prose(source), heading = headings[page][lang];
    write(folder(lang, page), document({
      lang, page, title: lang === "zh" ? `${heading}：晨昏报` : `${heading}: EvenFold`, description: described[page][lang],
      body: `${masthead(lang)}
<main id="main">
<section class="paper petrol title"><div class="in"><h1 class="banner">${heading}</h1></div></section>
<section class="paper white text"><div class="in">
${html}
</div></section>
</main>
<div class="paper deep foot"><div class="in">${colophon(lang)}</div></div>`
    }));
  }
}

write("404.html", document({
  lang: "en", title: "Not found: EvenFold 晨昏报", description: "", indexed: false,
  body: `${masthead("en")}
<main id="main"><section class="paper petrol title lost"><div class="in">
<h1 class="banner">This page<br>was not printed</h1><p><a href="/">Back to the front page</a></p>
<h2 lang="zh-Hans">这一页没有印出来</h2><p lang="zh-Hans"><a href="/zh/" hreflang="zh-Hans">回到首页</a></p>
</div></section></main>`
}));

write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["", ...Object.keys(described)].flatMap((page) => languages.map((lang) => `<url><loc>${config.origin}${address(lang, page)}</loc></url>`)).join("\n")}
</urlset>
`);
console.log("Wrote the pages.");
