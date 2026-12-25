#!/usr/bin/env node
/**
 * Zero-dependency validator for single-cut jigsaw puzzle SVG templates.
 * Run: node scripts/verify_svgs.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tplDir = path.resolve(__dirname, "../templates");

const EXPECTATIONS = {
  "2x2-laser-kerf-calibration-test-v1.svg": { minPaths: 2, requireInternal: true },
  "36-piece-hexagon-single-cut-v1.svg": { minPaths: 10, requireInternal: true },
  "blank-puzzle-12-piece-v1.svg": { minPaths: 5, requireInternal: true },
  "blank-puzzle-24-piece-v1.svg": { minPaths: 8, requireInternal: true },
  "blank-puzzle-48-piece-v1.svg": { minPaths: 12, requireInternal: true },
  "blank-puzzle-100-piece-v1.svg": { minPaths: 18, requireInternal: true },
  "circle-puzzle-outline-v1.svg": { minPaths: 4, requireInternal: true },
  "heart-puzzle-outline-v1.svg": { minPaths: 1, requireInternal: false },
};

const files = fs.readdirSync(tplDir).filter((f) => f.endsWith(".svg")).sort();
if (files.length !== Object.keys(EXPECTATIONS).length) {
  console.error(`Expected ${Object.keys(EXPECTATIONS).length} SVG templates, found ${files.length}`);
  process.exit(1);
}

console.log("| File | viewBox | Paths | Internal Group | Outer Group | Title |");
console.log("| --- | --- | ---: | --- | --- | --- |");

let failures = 0;
for (const file of files) {
  const raw = fs.readFileSync(path.join(tplDir, file), "utf8");
  const vb = raw.match(/viewBox="([^"]+)"/)?.[1] ?? "";
  const title = raw.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  const paths = (raw.match(/<path\b/g) ?? []).length;
  const hasInternal = raw.includes('id="internal-cutlines"');
  const hasOuter = raw.includes('id="outer-boundary"');
  const hasRaster = /<image\b|data:image\//i.test(raw);
  const exp = EXPECTATIONS[file];

  const errs = [];
  if (!raw.trim().startsWith("<svg") || !raw.trim().endsWith("</svg>")) errs.push("invalid svg envelope");
  if (!vb) errs.push("missing viewBox");
  if (!title) errs.push("missing title");
  if (paths < exp.minPaths) errs.push(`paths=${paths} < ${exp.minPaths}`);
  if (exp.requireInternal && !hasInternal) errs.push("missing #internal-cutlines");
  if (!hasOuter) errs.push("missing #outer-boundary");
  if (hasRaster) errs.push("unexpected raster image");

  console.log(`| \`${file}\` | ${vb} | ${paths} | ${hasInternal ? "yes" : "n/a"} | ${hasOuter ? "yes" : "no"} | ${title} |`);
  if (errs.length > 0) {
    failures++;
    console.error(`FAIL ${file}: ${errs.join("; ")}`);
  }
}

if (failures > 0) process.exit(1);
console.log(`\nPASS: All ${files.length} standalone SVG puzzle templates verified.`);
