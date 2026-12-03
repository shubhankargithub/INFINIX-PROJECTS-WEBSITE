import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const ROOT = process.cwd();
const log = JSON.parse(await fs.readFile("_source/download-log.json", "utf8"));
const problems = [];

// 1. Originals unchanged since download
for (const e of log.images) {
  if (!e.originalFile) continue;
  const buf = await fs.readFile(e.originalFile);
  const h = crypto.createHash("sha256").update(buf).digest("hex");
  if (h !== e.sha256) problems.push(`HASH MISMATCH ${e.originalFile}`);
}
console.log(`Originals checked: ${log.images.filter((e) => e.originalFile).length}`);

// 2. Every derivative decodes, and pair exists
const pub = "public/assets/projects";
const files = [];
async function walk(d) {
  for (const f of await fs.readdir(d)) {
    const p = path.join(d, f);
    if ((await fs.stat(p)).isDirectory()) await walk(p);
    else files.push(p.replace(/\\/g, "/"));
  }
}
await walk(pub);
const imgs = files.filter((f) => /\.(webp|avif)$/i.test(f));
for (const f of imgs) {
  try {
    const m = await sharp(f).metadata();
    if (!m.width || !m.height) problems.push(`NO DIMENSIONS ${f}`);
  } catch (e) {
    problems.push(`DECODE FAIL ${f}: ${e.message}`);
  }
}
const stems = new Map();
for (const f of imgs) {
  const stem = f.replace(/\.(webp|avif)$/, "");
  stems.set(stem, (stems.get(stem) || []).concat(path.extname(f)));
}
for (const [stem, exts] of stems) {
  if (!exts.includes(".webp") || !exts.includes(".avif")) problems.push(`PAIR INCOMPLETE ${stem}`);
}
console.log(`Derivatives checked: ${imgs.length} (${stems.size} pairs)`);

// 3. Review HTML references resolve
const html = await fs.readFile("review/contact-sheets/index.html", "utf8");
const srcs = [...html.matchAll(/src="([^"]+)"/g)].map((m) => m[1]);
for (const s of srcs) {
  const p = path.join("review/contact-sheets", s);
  if (!(await fs.stat(p).catch(() => null))) problems.push(`BROKEN HTML REF ${s}`);
}
console.log(`Review HTML images resolved: ${srcs.length - problems.filter((p) => p.startsWith("BROKEN")).length}/${srcs.length}`);

// 4. No redundant physical copies (identical bytes across public assets)
const byHash = new Map();
for (const f of imgs) {
  const h = crypto.createHash("sha256").update(await fs.readFile(f)).digest("hex");
  byHash.set(h, (byHash.get(h) || []).concat(f));
}
for (const [, group] of byHash) {
  if (group.length > 1) problems.push(`DUPLICATE BYTES:\n  ${group.join("\n  ")}`);
}
console.log(`Unique binaries: ${byHash.size} of ${imgs.length}`);

// 5. Every asset filename referenced in the manifest exists somewhere in public/
const manifest = await fs.readFile("ASSET-MANIFEST.md", "utf8");
const refLines = manifest.split(/\r?\n/).filter((l) => !/examples:/.test(l));
const refs = refLines.flatMap((l) => [...l.matchAll(/`([a-z0-9-]+\.(?:webp|avif))`/g)].map((m) => m[1]));
const flat = new Set(imgs.map((f) => path.basename(f)));
const missing = [...new Set(refs)].filter((r) => !flat.has(r));
if (missing.length) problems.push(`MANIFEST REFS MISSING: ${missing.join(", ")}`);
console.log(`Manifest file references resolved: ${new Set(refs).size - missing.length}/${new Set(refs).size}`);

// 6. Gallery folders must contain no image files
for (const p of ["infinix-square", "infinix-pearl", "infinix-palladium"]) {
  const g = `public/assets/projects/${p}/gallery`;
  const entries = await fs.readdir(g).catch(() => []);
  const stray = entries.filter((f) => /\.(webp|avif|jpe?g|png)$/i.test(f));
  if (stray.length) problems.push(`GALLERY NOT EMPTY ${g}: ${stray.join(", ")}`);
}
console.log("Gallery folders clean: yes");

console.log(problems.length ? "\nPROBLEMS:\n" + problems.join("\n") : "\nAll checks passed.");

