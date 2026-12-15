#!/usr/bin/env node
/**
 * build-fonts.mjs — self-host the Google Fonts used by the storefront.
 *
 * Why: the page loaded four families from fonts.googleapis.com. On a phone that
 * costs two extra DNS lookups, two TLS handshakes and a render-blocking CSS
 * request before any text can paint. Self-hosting removes all of it and lets us
 * preload the two faces the hero actually needs.
 *
 * What it does
 *   1. Requests the same css2 URL the page used, with a modern UA so Google
 *      returns woff2.
 *   2. Keeps the subsets the site actually renders (latin, latin-ext, telugu)
 *      and drops the rest (vietnamese).
 *   3. Downloads each woff2 into public/fonts/ and writes public/css/fonts.css
 *      with identical unicode-range blocks.
 *
 * All four families are SIL Open Font License, so self-hosting is permitted.
 *
 * Usage:  node tools/build-fonts.mjs
 */

import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FONT_DIR = path.join(ROOT, "public", "fonts");
const OUT_CSS = path.join(ROOT, "public", "css", "fonts.css");

const CSS_URL =
  "https://fonts.googleapis.com/css2" +
  "?family=Anton" +
  "&family=Archivo:wght@400;500;600;700;800" +
  "&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500" +
  "&family=Noto+Serif+Telugu:wght@400;500;600" +
  "&display=swap";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

/** Subsets worth shipping. Vietnamese never appears on this site. */
const KEEP_SUBSETS = new Set(["latin", "latin-ext", "telugu"]);

/** Fonts the hero must paint with immediately — these get a preload. */
const PRELOAD = [
  { family: "Anton", subset: "latin", weight: "400" },
  { family: "Archivo", subset: "latin", weight: "400" },
];

function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/**
 * Every face Google serves here is a variable font. Without a clamp the file
 * carries instances from wght 100 to 900 — outlines the site never uses. The
 * stylesheet only ever asks for 400-800, so the rest is dead weight.
 *
 * The range is deliberately not narrowed to the exact weights in use: doing so
 * saves a further few KB per file but would silently clamp any future bold
 * amendment to a neighbouring weight.
 */
const WEIGHT_RANGE = [400, 800];

function clampWeights(files) {
  if (!files.length) return new Map();
  const script = [
    "import json, os, sys",
    "from fontTools.ttLib import TTFont",
    "from fontTools.varLib import instancer",
    "lo, hi = int(sys.argv[1]), int(sys.argv[2])",
    "out = {}",
    "for path in sys.argv[3:]:",
    "    font = TTFont(path)",
    "    fvar = font.get('fvar')",
    "    if not fvar or 'wght' not in [a.axisTag for a in fvar.axes]:",
    "        continue",
    "    before = os.path.getsize(path)",
    "    instancer.instantiateVariableFont(font, {'wght': (lo, hi)}, inplace=True)",
    "    font.flavor = 'woff2'",
    "    font.save(path + '.clamped')",
    "    os.replace(path + '.clamped', path)",
    "    out[os.path.basename(path)] = {'before': before, 'after': os.path.getsize(path)}",
    "print(json.dumps(out))",
  ].join("\n");

  try {
    const raw = execFileSync("python", ["-c", script, String(WEIGHT_RANGE[0]), String(WEIGHT_RANGE[1]), ...files], {
      stdio: ["ignore", "pipe", "pipe"],
      encoding: "utf8",
      maxBuffer: 8 * 1024 * 1024,
    });
    const parsed = JSON.parse(String(raw).trim() || "{}");
    return new Map(Object.entries(parsed));
  } catch {
    return new Map();
  }
}

/**
 * The Telugu face arrives at 97 KB because Google ships it with Latin, Greek,
 * Cyrillic and the whole Deseret of unused OpenType plumbing attached.
 *
 * It is cut down to the complete Telugu block rather than to the characters
 * currently in the copy. Cutting to the exact characters saves nothing extra
 * (the Indic shaping tables dominate the file either way) and it would render
 * a tofu box the day somebody adds a Telugu product name. The block subset is
 * lossless for any Telugu copy.
 *
 * If Python/fontTools is unavailable the full face is kept (no breakage).
 */
const TELUGU_UNICODES = "U+0C00-0C7F,U+200C-200D,U+25CC";

function subsetTelugu(filePath) {
  const script = [
    "import sys",
    "from fontTools import subset",
    "src, dst, unicodes = sys.argv[1], sys.argv[2], sys.argv[3]",
    "opts = subset.Options()",
    "opts.flavor = 'woff2'",
    "opts.layout_features = ['*']",
    "opts.notdef_outline = True",
    "font = subset.load_font(src, opts)",
    "sub = subset.Subsetter(options=opts)",
    "sub.populate(unicodes=subset.parse_unicodes(unicodes))",
    "sub.subset(font)",
    "subset.save_font(font, dst, opts)",
    "print(len(font.getBestCmap()))",
  ].join("\n");

  try {
    const out = execFileSync("python", ["-c", script, filePath, `${filePath}.sub`, TELUGU_UNICODES], {
      stdio: ["ignore", "pipe", "pipe"],
      encoding: "utf8",
    });
    const before = fs.statSync(filePath).size;
    const after = statWithRetry(`${filePath}.sub`).size;
    fs.rmSync(filePath);
    fs.renameSync(`${filePath}.sub`, filePath);
    return { before, after, glyphs: Number(String(out).trim()) || 0 };
  } catch {
    for (const leftover of [`${filePath}.sub`]) if (fs.existsSync(leftover)) fs.rmSync(leftover);
    return null;
  }
}

function sleepSync(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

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

function parseFaces(css) {
  const faces = [];
  // Google emits:  /* latin */\n@font-face { ... }
  const pattern = /\/\*\s*([a-z0-9-]+)\s*\*\/\s*@font-face\s*\{([^}]+)\}/g;
  let match;
  while ((match = pattern.exec(css))) {
    const [, subset, body] = match;
    const read = (prop) => {
      const found = new RegExp(`${prop}\\s*:\\s*([^;]+);`).exec(body);
      return found ? found[1].trim() : "";
    };
    const urlMatch = /url\((https:\/\/[^)]+\.woff2)\)/.exec(body);
    if (!urlMatch) continue;
    faces.push({
      subset,
      family: read("font-family").replace(/["']/g, ""),
      style: read("font-style") || "normal",
      weight: read("font-weight") || "400",
      stretch: read("font-stretch"),
      display: read("font-display") || "swap",
      range: read("unicode-range"),
      url: urlMatch[1],
    });
  }
  return faces;
}

async function main() {
  console.log("\nKSHATRIYA FOODS — font pipeline\n");

  const response = await fetch(CSS_URL, { headers: { "User-Agent": UA } });
  if (!response.ok) throw new Error(`Google Fonts responded ${response.status}`);
  const css = await response.text();

  const faces = parseFaces(css).filter((face) => KEEP_SUBSETS.has(face.subset));
  console.log(`  parsed ${parseFaces(css).length} faces, keeping ${faces.length} (latin, latin-ext, telugu)`);

  fs.mkdirSync(FONT_DIR, { recursive: true });
  // Clear previous output so a changed request cannot leave orphans behind.
  for (const file of fs.readdirSync(FONT_DIR)) {
    if (file.endsWith(".woff2")) fs.rmSync(path.join(FONT_DIR, file));
  }

  let total = 0;
  const blocks = [];
  const byHash = new Map(); // content hash -> on-disk filename
  const downloaded = [];

  for (const face of faces) {
    const binary = await fetch(face.url, { headers: { "User-Agent": UA } });
    if (!binary.ok) throw new Error(`Failed to download ${face.url}`);
    const buffer = Buffer.from(await binary.arrayBuffer());
    const hash = crypto.createHash("sha256").update(buffer).digest("hex");

    // Google serves the SAME variable font file for every weight in a family.
    // Storing it once and pointing every declaration at it keeps the deploy
    // artifact honest without changing what the browser receives.
    let name = byHash.get(hash);
    if (!name) {
      const suffix = face.style === "italic" ? "-italic" : "";
      name = `${slug(face.family)}${suffix}-${face.subset}.woff2`;
      byHash.set(hash, name);
      const dest = path.join(FONT_DIR, name);
      fs.writeFileSync(dest, buffer);
      total += buffer.length;
      downloaded.push({ name, bytes: buffer.length, faces: 1 });
    } else {
      const entry = downloaded.find((item) => item.name === name);
      if (entry) entry.faces += 1;
    }

    const lines = [
      "@font-face {",
      `  font-family: "${face.family}";`,
      `  font-style: ${face.style};`,
      `  font-weight: ${face.weight};`,
      ...(face.stretch ? [`  font-stretch: ${face.stretch};`] : []),
      `  font-display: ${face.display};`,
      `  src: url("/fonts/${name}") format("woff2");`,
      ...(face.range ? [`  unicode-range: ${face.range};`] : []),
      "}",
    ];
    blocks.push({ face, name, css: lines.join("\n") });
  }

  // Telugu is the one subset big enough that carrying the whole script is waste.
  // Only the file whose unicode-range IS the Telugu block is subset; the same
  // family's latin/latin-ext faces must keep their Latin coverage intact.
  for (const item of downloaded) {
    if (!item.name.endsWith("-telugu.woff2")) continue;
    const result = subsetTelugu(path.join(FONT_DIR, item.name));
    if (!result) {
      console.log(`  note: fontTools unavailable — ${item.name} kept at full size (${(item.bytes / 1024).toFixed(0)} KB)`);
      continue;
    }
    total -= result.before - result.after;
    item.bytes = result.after;
    item.subsetNote = `${(result.before / 1024).toFixed(1)} KB -> ${(result.after / 1024).toFixed(1)} KB (complete Telugu block, ${result.glyphs} glyphs)`;
  }

  // Trim the unused weight axis. Everything the stylesheet asks for survives.
  const clamped = clampWeights(downloaded.map((item) => path.join(FONT_DIR, item.name)));
  if (!clamped.size) {
    console.log("  note: fontTools unavailable — variable weight axes left at 100-900");
  } else {
    for (const item of downloaded) {
      const change = clamped.get(item.name);
      if (!change) continue;
      total -= change.before - change.after;
      item.bytes = change.after;
      item.axisNote = `wght ${WEIGHT_RANGE[0]}-${WEIGHT_RANGE[1]} only`;
    }
  }

  for (const item of downloaded) {
    const notes = [item.subsetNote, item.axisNote].filter(Boolean);
    console.log(
      `  ${item.name.padEnd(38)} ${(item.bytes / 1024).toFixed(1).padStart(6)} KB  (${item.faces} weight${item.faces === 1 ? "" : "s"})${notes.length ? "  · " + notes.join(" · ") : ""}`
    );
  }

  const deduped = faces.length - downloaded.length;
  if (deduped > 0) {
    console.log(`\n  ${deduped} duplicate weight files collapsed — same bytes, one file.`);
  }

  const header = [
    "/* ------------------------------------------------------------------",
    "   Self-hosted webfonts — generated by tools/build-fonts.mjs",
    "   Anton, Archivo, Fraunces, Noto Serif Telugu (all SIL OFL 1.1).",
    "   Do not edit by hand: re-run the script instead.",
    "   ------------------------------------------------------------------ */",
    "",
  ].join("\n");

  fs.mkdirSync(path.dirname(OUT_CSS), { recursive: true });
  fs.writeFileSync(OUT_CSS, header + blocks.map((b) => b.css).join("\n\n") + "\n", "utf8");

  const preloads = PRELOAD.map((want) => {
    const hit = blocks.find(
      (b) => b.face.family === want.family && b.face.subset === want.subset && String(b.face.weight) === want.weight
    );
    return hit
      ? `  <link rel="preload" as="font" type="font/woff2" href="/fonts/${hit.name}" crossorigin>`
      : "";
  }).filter(Boolean);

  console.log(`\n  total on disk : ${(total / 1024).toFixed(1)} KB across ${downloaded.length} files`);
  console.log(`  written       : public/css/fonts.css`);
  console.log("\n  Preload tags for index.html <head>:\n");
  console.log(preloads.join("\n"));
  console.log("");
}

main().catch((error) => {
  console.error("Font build failed:", error.message);
  process.exit(1);
});
