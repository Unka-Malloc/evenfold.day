#!/usr/bin/env node
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import "./build-pages.mjs";
import { config } from "../src/config.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

const PUBLIC_ENTRIES = [
  "index.html",
  "404.html",
  "_headers",
  "robots.txt",
  "sitemap.xml",
  "favicon.png",
  "apple-touch-icon.png",
  "assets",
  "zh",
  "privacy",
  "terms",
  "support"
];

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const entry of PUBLIC_ENTRIES) {
  const src = path.join(root, entry);
  if (!existsSync(src)) {
    throw new Error(`Missing required public entry: ${entry}`);
  }
  const dest = path.join(dist, entry);
  cpSync(src, dest, {
    recursive: true,
    filter: (sourcePath) => path.basename(sourcePath) !== ".DS_Store"
  });
}

// The installer is not in the repository. A deployment without it would take the published one away.
if (config.macDownload.startsWith("/")) {
  const installer = path.join(root, config.macDownload);
  if (!existsSync(installer)) throw new Error(`Put the published installer at .${config.macDownload} before staging.`);
  const target = path.join(dist, config.macDownload);
  mkdirSync(path.dirname(target), { recursive: true });
  cpSync(installer, target);
  const sum = createHash("sha256").update(readFileSync(installer)).digest("hex");
  writeFileSync(`${target}.sha256`, `${sum}  ${path.basename(installer)}\n`);
}

console.log(`Staged ${PUBLIC_ENTRIES.length} public entries to dist/`);
