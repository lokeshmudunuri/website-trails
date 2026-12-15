#!/usr/bin/env node
/**
 * build-images.mjs — responsive WebP pipeline for the Kshatriya Foods storefront.
 *
 * What it does
 *   1. Copies every pristine original from public/assets/** into assets-src/**
 *      (once — never overwrites an existing source file, so the true originals
 *      stay recoverable even if this script runs many times).
 *   2. Re-encodes the in-place "master" file at a sane quality/size cap.
 *   3. Emits width-ladder variants next to it, named <name>-w<width>.webp.
 *
 * Variants only ever downscale; a ladder entry wider than the source is skipped.
 * The naming convention is consumed by `responsiveAttrs()` in public/js/app.js.
 *
 * Requires ffmpeg on PATH (libwebp encoder). ffmpeg is a build-time tool only —
 * the produced files are committed, so production deploys need nothing.
 *
 * Usage:  node tools/build-images.mjs [--dry-run]
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_ASSETS = path.join(ROOT, "public", "assets");
const SOURCE_DIR = path.join(ROOT, "assets-src");
const DRY = process.argv.includes("--dry-run");

/**
 * Per-folder policy.
 *   widths: responsive ladder (ascending). An entry >= source width is skipped.
 *   master: the cap applied to the in-place hero/master file.
 *   quality: libwebp quality for that folder.
 *
 * The master keeps the base filename (data/catalog.js points at it), so it is
 * the desktop/retina ceiling. Phones should never reach it: every <img> that
 * renders these assets carries a srcset built from `widths`.
 */
const POLICY = {
  products: { widths: [320, 480, 800], master: 800, quality: 76 },
  categories: { widths: [480, 800, 1200], master: 1200, quality: 73 },
  hero: { widths: [480, 960], master: 1200, quality: 74 },
  story: { widths: [480, 960], master: 1000, quality: 73 },
  default: { widths: [480, 960], master: 1000, quality: 74 },
};

/**
 * Per-file overrides, keyed by the path inside public/assets.
 *
 * Both of these are decorative backdrops: one sits under a sepia filter and a
 * gradient scrim, the other inside a small footer tile. At 960px their
 * photographic detail costs 250-350 KB and no phone can see the extra detail
 * through the overlay, so they stop at the 480 step.
 */
const FILE_OVERRIDES = {
  "story/footer-bridge.webp": { widths: [480], master: 800, quality: 72 },
  "story/footer-temple.webp": { widths: [480], master: 800, quality: 72 },
};

/** Brand PNGs are displayed tiny; they get dedicated targets instead of a ladder. */
const BRAND_TARGETS = [
  { from: "brand/logo-mark.png", to: "brand/logo-mark-96.png", width: 96, format: "png" },
  { from: "brand/logo-mark.png", to: "brand/logo-mark-192.png", width: 192, format: "png" },
  { from: "brand/logo-mark.png", to: "brand/logo-mark-96.webp", width: 96, format: "webp" },
  { from: "brand/logo-lockup.png", to: "brand/logo-lockup-296.webp", width: 296, format: "webp" },
  { from: "brand/logo-lockup.png", to: "brand/logo-lockup-592.webp", width: 592, format: "webp" },
];

function ffmpeg(args) {
  execFileSync("ffmpeg", ["-y", "-v", "error", ...args], { stdio: ["ignore", "ignore", "pipe"] });
}

/** Synchronous sleep — Windows Defender can hold a lock on freshly written files. */
function sleepSync(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

/** statSync that tolerates a transient ENOENT/EACCES right after an encode. */
function statWithRetry(file, attempts = 25) {
  for (let i = 0; i < attempts; i += 1) {
    try {
      return fs.statSync(file);
    } catch (error) {
      if (i === attempts - 1) throw error;
      sleepSync(40);
    }
  }
  return null;
}

function probe(file) {
  const out = execFileSync(
    "ffprobe",
    ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,pix_fmt", "-of", "csv=p=0", file],
    { encoding: "utf8" }
  ).trim();
  const [width, height, pixFmt] = out.split(",");
  return { width: Number(width), height: Number(height), hasAlpha: String(pixFmt).includes("a") };
}

function kb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

/** Encode a still image to WebP at a target width, preserving alpha when present. */
function encodeWebp(src, dest, width, quality, hasAlpha) {
  if (DRY) return fs.existsSync(src) ? fs.statSync(src).size : 0;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  ffmpeg([
    "-i", src,
    "-vf", `scale=${width}:-2:flags=lanczos`,
    "-c:v", "libwebp",
    "-quality", String(quality),
    "-compression_level", "6",
    "-preset", "picture",
    "-pix_fmt", hasAlpha ? "yuva420p" : "yuv420p",
    dest,
  ]);
  return statWithRetry(dest).size;
}

function encodePng(src, dest, width, hasAlpha) {
  if (DRY) return fs.existsSync(src) ? fs.statSync(src).size : 0;
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  ffmpeg([
    "-i", src,
    "-vf", `scale=${width}:-2:flags=lanczos`,
    "-pix_fmt", hasAlpha ? "rgba" : "rgb24",
    dest,
  ]);
  return statWithRetry(dest).size;
}

/** Snapshot pristine originals once, before anything is overwritten. */
function backupOriginals() {
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      // Skip generated width variants and brand size derivatives — only true originals belong in assets-src/.
      else if (
        /\.(webp|png|jpe?g)$/i.test(entry.name) &&
        !/-w\d+\.webp$/i.test(entry.name) &&
        !/-\d+\.(webp|png)$/i.test(entry.name)
      )
        files.push(full);
    }
  };
  walk(PUBLIC_ASSETS);

  let copied = 0;
  for (const file of files) {
    const rel = path.relative(PUBLIC_ASSETS, file);
    const dest = path.join(SOURCE_DIR, rel);
    if (fs.existsSync(dest)) continue;
    if (!DRY) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(file, dest);
    }
    copied += 1;
  }
  console.log(`  originals snapshotted to assets-src/  (${copied} new, ${files.length} total)`);
  return files;
}

/**
 * The master is re-encoded from the pristine snapshot (not from the already
 * optimised file) so repeated runs stay lossless-ish instead of generation-lossy.
 */
function processLadder(relPath, stat) {
  const folder = relPath.split(/[\\/]/)[0];
  const key = relPath.split(/[\\/]/).join("/");
  const policy = { ...(POLICY[folder] || POLICY.default), ...(FILE_OVERRIDES[key] || {}) };
  const sourceFile = path.join(SOURCE_DIR, relPath);
  if (!fs.existsSync(sourceFile)) return null;

  const { width, height, hasAlpha } = probe(sourceFile);
  const master = path.join(PUBLIC_ASSETS, relPath);
  // "before" must be the pristine original, not a previously optimised master,
  // so the reported saving stays honest across repeated runs.
  const before = fs.statSync(sourceFile).size;
  
  const masterWidth = Math.min(policy.master, width);
  const after = encodeWebp(sourceFile, master, masterWidth, policy.quality, hasAlpha);

  const variants = [];
  for (const target of policy.widths) {
    if (target >= Math.min(policy.master, width)) continue;
    const name = path.basename(relPath, path.extname(relPath));
    const dest = path.join(path.dirname(master), `${name}-w${target}.webp`);
    const size = encodeWebp(sourceFile, dest, target, policy.quality, hasAlpha);
    variants.push({ target, size });
  }

  return { before, after, width, height, masterWidth, variants };
}

function processBrand() {
  const results = [];
  for (const target of BRAND_TARGETS) {
    const source = path.join(SOURCE_DIR, target.from);
    if (!fs.existsSync(source)) continue;
    const dest = path.join(PUBLIC_ASSETS, target.to);
    const { hasAlpha } = probe(source);
    const size =
      target.format === "png"
        ? encodePng(source, dest, target.width, hasAlpha)
        : encodeWebp(source, dest, target.width, 92, hasAlpha);
    results.push({ file: target.to, size });
  }
  return results;
}

/** Remove previously generated variants so a policy change cannot leave orphans. */
function cleanVariants() {
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/-w\d+\.webp$/i.test(entry.name) && !DRY) fs.rmSync(full);
    }
  };
  walk(PUBLIC_ASSETS);
}

console.log(`\nKSHATRIYA FOODS — image pipeline${DRY ? "  [dry run]" : ""}\n`);

const originals = backupOriginals();
cleanVariants();

let beforeTotal = 0;
let afterTotal = 0;
let variantTotal = 0;
const rows = [];

for (const file of originals) {
  const rel = path.relative(PUBLIC_ASSETS, file);
  if (rel.split(/[\\/]/)[0] === "brand") continue;
  const stat = fs.statSync(file);
  const result = processLadder(rel, stat);
  if (!result) continue;
  beforeTotal += result.before;
  afterTotal += result.after;
  for (const v of result.variants) variantTotal += v.size;
  rows.push({ rel, ...result });
}

const brandResults = processBrand();
const brandBefore = brandResults.reduce((sum, r) => sum + 0, 0);

console.log("  file                                   before      master    variants");
for (const row of rows) {
  const variants = row.variants.map((v) => `${v.target}w:${Math.round(v.size / 1024)}KB`).join(" ");
  console.log(
    `  ${row.rel.replace(/\\/g, "/").padEnd(38)} ${kb(row.before).padStart(9)} ${kb(row.after).padStart(10)}   ${variants}`
  );
}

if (brandResults.length) {
  console.log("\n  brand images");
  for (const r of brandResults) console.log(`  ${r.file.padEnd(38)} ${kb(r.size).padStart(20)}`);
}

const totalSaved = beforeTotal - afterTotal;
console.log("\n  ---------------------------------------------------------------");
console.log(`  bitmaps in public/assets (excl. brand)   ${kb(beforeTotal)}  ->  ${kb(afterTotal)}  (master files)`);
console.log(`  responsive variants generated                      ${kb(variantTotal)} across ${rows.reduce((n, r) => n + r.variants.length, 0)} files`);
console.log(`  master-file saving                                 ${kb(totalSaved)} (${((totalSaved / beforeTotal) * 100).toFixed(0)}%)`);
console.log("\n  A phone now pulls the 480w variant instead of the full master.\n");

/* ---------------------------------------------------------------------------
   Manifest: which variants actually exist for each source path.
   Inlined into index.html so srcset() never advertises a missing file.
   --------------------------------------------------------------------------- */

const manifest = {};
for (const row of rows) {
  const key = `/assets/${row.rel.replace(/\\/g, "/")}`;
  const widths = row.variants.map((v) => v.target).sort((a, b) => a - b);
  if (widths.length) manifest[key] = widths;
}

const INDEX = path.join(ROOT, "public", "index.html");
const START = "<!-- image-variants:start -->";
const END = "<!-- image-variants:end -->";
const html = fs.readFileSync(INDEX, "utf8");
const from = html.indexOf(START);
const to = html.indexOf(END);

if (from >= 0 && to > from && !DRY) {
  const payload = JSON.stringify(manifest);
  const block = `${START}\n  <script type="application/json" id="imageVariants">${payload}</script>\n  ${END}`;
  fs.writeFileSync(INDEX, html.slice(0, from) + block + html.slice(to + END.length), "utf8");
  console.log(`  image manifest inlined into index.html (${Object.keys(manifest).length} sources, ${payload.length} B)\n`);
} else if (DRY) {
  console.log(`  [dry run] manifest would cover ${Object.keys(manifest).length} sources\n`);
}

/* ---------------------------------------------------------------------------
   Guard: every URL advertised in a static srcset must exist on disk.
   A missing candidate fails silently in the browser, so catch it here instead.
   --------------------------------------------------------------------------- */

const staticSrcset = [...html.matchAll(/srcset="([^"]+)"/g)].flatMap((match) =>
  match[1]
    .split(",")
    .map((part) => part.trim().split(/\s+/)[0])
    .filter((url) => url.startsWith("/assets/"))
);

const missing = staticSrcset.filter((url) => !fs.existsSync(path.join(ROOT, "public", url.replace(/^\//, ""))));
if (missing.length) {
  console.error("\n  FAILED — static srcset references files that do not exist:");
  for (const url of missing) console.error(`    ${url}`);
  console.error("  Re-run the pipeline, or correct the srcset in public/index.html.\n");
  process.exitCode = 1;
} else if (staticSrcset.length) {
  console.log(`  verified ${staticSrcset.length} static srcset candidates exist on disk\n`);
}
