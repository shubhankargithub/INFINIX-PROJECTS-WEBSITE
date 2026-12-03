import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(process.cwd());
const ORIG = path.join(ROOT, "_source", "originals");
const PUB = path.join(ROOT, "public", "assets", "projects");
const REVIEW = path.join(ROOT, "review", "contact-sheets");

const PROJECTS = {
  "infinix-square": { name: "Infinix Square", location: "HAL Industrial Estate, Bengaluru" },
  "infinix-pearl": { name: "Infinix Pearl", location: "Koramangala, Bengaluru" },
  "infinix-palladium": { name: "Infinix Palladium", location: "Whitefield, Bengaluru" },
};

const CATEGORY_COLORS = {
  "Exterior photograph": "#2f81f7",
  "Interior photograph": "#3fb950",
  "Office/workspace photograph": "#a371f7",
  "Architectural rendering": "#d29922",
  "Other reference visual": "#8b949e",
};

const REVIEW_DATE = "2026-12-02";

// Five independent status fields. A visual review does NOT grant ownership,
// identity certainty, or reuse rights.
const STATUS = {
  permission: "Not granted — written permission required",
  approval: "HOLD — not approved for publication",
};

const SQUARE_SOURCE =
  "Reachable — HTTP 200 (after decoding the ImageKit transform; supplied encoded form returned 404). Served from Office Hub's ImageKit/S3 CDN.";
const PEARL_SOURCE =
  "Reachable — HTTP 200. Served from myHQ's Cloudinary CDN; path is property-scoped (`workspaces/infinix-pearl-koramangala/commercial-leasing`).";
const WEWORK_SOURCE =
  "Reachable — HTTP 200. Served from WeWork India's CloudFront CDN; appears in the WeWork Infinix Palladium gallery with alt text `Infinix Palladium N`.";
const WINMARK_SOURCE =
  "Reachable — HTTP 200. Served from winmarkprojects.com; only alt text is `Images`.";

const CLASSIFICATION = {
  "sq-01": {
    category: "Office/workspace photograph",
    folder: "interiors",
    token: "workspace",
    subject: "serviced-office-classic",
    variant: "01",
    visual: "Serviced-office interior",
    source: SQUARE_SOURCE,
    identity:
      "Unconfirmed — Office Hub lists a 150-person private/serviced office at HAL Industrial Estate; images are not tied to a specific unit, floor, or address.",
    note: "Retained in interiors/ and the gallery set; not an exterior photograph.",
  },
  "sq-02": {
    category: "Office/workspace photograph",
    folder: "interiors",
    token: "workspace",
    subject: "serviced-office-classic",
    variant: "02",
    visual: "Serviced-office interior",
    source: SQUARE_SOURCE,
    identity: "Unconfirmed — same listing/series as sq-01; no unit-level identification.",
    note: null,
  },
  "sq-03": {
    category: "Office/workspace photograph",
    folder: "interiors",
    token: "workspace",
    subject: "serviced-office-classic",
    variant: "03",
    visual: "Serviced-office interior",
    source: SQUARE_SOURCE,
    identity: "Unconfirmed — same listing/series as sq-01; no unit-level identification.",
    note: null,
  },
  "pe-01": {
    category: "Exterior photograph",
    folder: "exterior",
    token: "exterior",
    subject: "koramangala-facade",
    variant: "01",
    visual: "Exterior facade with Toshiba signage",
    source: PEARL_SOURCE,
    identity:
      "Probable — property-scoped myHQ path and Toshiba signage support the match, but exact facade and full-resolution provenance still require confirmation.",
    note: "Full-resolution and exact-facade identity verification outstanding.",
  },
  "pa-01": {
    category: "Interior photograph",
    folder: "interiors",
    token: "interior",
    subject: "reception-lobby",
    variant: "01",
    visual: "Interior — reception / lobby",
    source: WEWORK_SOURCE,
    identity: "Probable — primary image of the official WeWork Infinix Palladium page.",
    note: "Corrected after client review: interior reception/lobby, not an exterior. Previously mislabelled as a possible hero exterior.",
  },
  "pa-02": {
    category: "Interior photograph",
    folder: "interiors",
    token: "interior",
    subject: "wework-facility",
    variant: "02",
    visual: "Interior / workspace facility",
    source: WEWORK_SOURCE,
    identity: "Probable — WeWork Infinix Palladium gallery image.",
    note: null,
  },
  "pa-03": {
    category: "Interior photograph",
    folder: "interiors",
    token: "interior",
    subject: "wework-facility",
    variant: "03",
    visual: "Interior / workspace facility",
    source: WEWORK_SOURCE,
    identity: "Probable — WeWork Infinix Palladium gallery image.",
    note: null,
  },
  "pa-04": {
    category: "Interior photograph",
    folder: "interiors",
    token: "interior",
    subject: "wework-facility",
    variant: "04",
    visual: "Interior / workspace facility",
    source: WEWORK_SOURCE,
    identity: "Probable — WeWork Infinix Palladium gallery image.",
    note: null,
  },
  "pa-05": {
    category: "Interior photograph",
    folder: "interiors",
    token: "interior",
    subject: "wework-facility",
    variant: "05",
    visual: "Interior / workspace facility",
    source: WEWORK_SOURCE,
    identity: "Probable — WeWork Infinix Palladium gallery image.",
    note: null,
  },
  "pa-06": {
    category: "Interior photograph",
    folder: "interiors",
    token: "interior",
    subject: "wework-facility",
    variant: "06",
    visual: "Interior / workspace facility",
    source: WEWORK_SOURCE,
    identity: "Probable — WeWork Infinix Palladium gallery image.",
    note: null,
  },
  "pa-07": {
    category: "Interior photograph",
    folder: "interiors",
    token: "interior",
    subject: "wework-facility",
    variant: "07",
    visual: "Interior / workspace facility",
    source: WEWORK_SOURCE,
    identity: "Probable — WeWork Infinix Palladium gallery image.",
    note: null,
  },
  "pa-08": {
    category: "Architectural rendering",
    folder: "renders",
    token: "rendering",
    subject: "exterior",
    variant: "01",
    visual: "Architectural exterior rendering",
    source: WINMARK_SOURCE,
    identity:
      "Unconfirmed — Winmark page does not state that this visual depicts Infinix Palladium or its exact elevation.",
    note: "Kept in renders/, separate from photographs.",
  },
};

const LICENSE_BY_PROJECT = {
  "infinix-square":
    "UNCONFIRMED. Office Hub ImageKit/S3 CDN. No licence, credit, or reuse grant located. Written permission from Office Hub / the workspace operator required before commercial publication.",
  "infinix-pearl":
    "UNCONFIRMED. myHQ Cloudinary CDN. No licence or reuse grant located. Written permission from myHQ required before commercial publication.",
  "infinix-palladium":
    "UNCONFIRMED. Depends on the asset: WeWork India CloudFront (pa-01–07) or winmarkprojects.com (pa-08). No licence or reuse grant located; standard copyright applies.",
};

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function detectSourceFiles() {
  const map = new Map();
  for (const project of await fs.readdir(ORIG)) {
    const dir = path.join(ORIG, project);
    if (!(await fs.stat(dir)).isDirectory()) continue;
    for (const f of await fs.readdir(dir)) {
      const id = f.split("-").slice(0, 2).join("-");
      map.set(id, path.join(dir, f));
    }
  }
  return map;
}

async function cleanStale(expected) {
  const projects = await fs.readdir(PUB).catch(() => []);
  for (const project of projects) {
    const pdir = path.join(PUB, project);
    if (!(await fs.stat(pdir).catch(() => null))?.isDirectory()) continue;
    for (const sub of await fs.readdir(pdir)) {
      const dir = path.join(pdir, sub);
      if (!(await fs.stat(dir)).isDirectory()) continue;
      for (const f of await fs.readdir(dir)) {
        if (!/\.(webp|avif)$/i.test(f)) continue;
        const rel = path.relative(ROOT, path.join(dir, f)).replace(/\\/g, "/");
        if (!expected.has(rel)) {
          await fs.unlink(path.join(dir, f));
          console.log(`CLEAN ${rel}`);
        }
      }
    }
  }
}

async function buildDerivatives() {
  const sources = await detectSourceFiles();
  const results = [];

  for (const id of Object.keys(CLASSIFICATION).sort()) {
    const cls = CLASSIFICATION[id];
    const src = sources.get(id);
    if (!src) {
      results.push({ id, error: "original missing" });
      continue;
    }
    const meta = await sharp(src).metadata();
    const project = id.startsWith("sq") ? "infinix-square" : id.startsWith("pe") ? "infinix-pearl" : "infinix-palladium";
    const base = `${project}-${cls.token}-${cls.subject}-${cls.variant}`;
    const outDir = path.join(PUB, project, cls.folder);
    await fs.mkdir(outDir, { recursive: true });

    const webpPath = path.join(outDir, `${base}.webp`);
    const avifPath = path.join(outDir, `${base}.avif`);

    await sharp(src).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(webpPath);
    await sharp(src).resize({ width: 1920, withoutEnlargement: true }).avif({ quality: 55, effort: 5 }).toFile(avifPath);

    // Gallery is a virtual set: it references the canonical file in interiors/.
    // No physical duplicate is written to gallery/.
    const galleryRef = project === "infinix-square" ? path.relative(ROOT, webpPath).replace(/\\/g, "/") : null;

    const wMeta = await sharp(webpPath).metadata();
    const wStat = await fs.stat(webpPath);
    const aStat = await fs.stat(avifPath);
    const origStat = await fs.stat(src);

    results.push({
      id,
      project,
      category: cls.category,
      folder: cls.folder,
      visual: cls.visual,
      source: cls.source,
      identity: cls.identity,
      note: cls.note,
      sourceFile: path.relative(ROOT, src).replace(/\\/g, "/"),
      originalDims: `${meta.width}x${meta.height}`,
      originalFormat: meta.format,
      originalBytes: origStat.size,
      base,
      webp: path.relative(ROOT, webpPath).replace(/\\/g, "/"),
      avif: path.relative(ROOT, avifPath).replace(/\\/g, "/"),
      galleryRef,
      outputDims: `${wMeta.width}x${wMeta.height}`,
      webpBytes: wStat.size,
      avifBytes: aStat.size,
    });
    console.log(`OPT   ${id}  ${meta.width}x${meta.height} -> ${wMeta.width}x${wMeta.height}  webp ${(wStat.size / 1024).toFixed(0)}KB avif ${(aStat.size / 1024).toFixed(0)}KB`);
  }
  return results;
}

async function contactSheet(project, items) {
  await fs.mkdir(REVIEW, { recursive: true });
  const cols = Math.min(3, items.length);
  const cellW = 500;
  const thumbW = 460;
  const thumbH = 260;
  const labelH = 132;
  const pad = 20;
  const headerH = 96;
  const rows = Math.ceil(items.length / cols);
  const W = pad + cols * (cellW + pad);
  const H = headerH + rows * (thumbH + labelH + pad) + pad;

  const composites = [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const c = i % cols;
    const r = Math.floor(i / cols);
    const x = pad + c * (cellW + pad);
    const y = headerH + r * (thumbH + labelH + pad);

    const thumb = await sharp(it.sourceFile)
      .resize(thumbW, thumbH, { fit: "cover", position: "attention" })
      .png()
      .toBuffer();
    composites.push({ input: thumb, left: x, top: y });

    const color = CATEGORY_COLORS[it.category] || "#8b949e";
    const label = `<svg width="${thumbW}" height="${labelH}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${thumbW}" height="${labelH}" fill="#161b22"/>
        <rect width="6" height="${labelH}" fill="${color}"/>
        <text x="18" y="26" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="bold" fill="#e6edf3">${esc(it.base)}</text>
        <text x="18" y="48" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="${color}">${esc(it.category)}</text>
        <text x="18" y="70" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="#c9d1d9">Visual: ${esc(it.visual)}</text>
        <text x="18" y="92" font-family="Segoe UI, Arial, sans-serif" font-size="13" fill="#8b949e">${esc(it.originalDims)} ${esc(it.originalFormat)} · visually reviewed ${REVIEW_DATE}</text>
        <text x="18" y="114" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="bold" fill="#f85149">PUBLICATION: HOLD — permission unconfirmed</text>
    </svg>`;
    const labelPng = await sharp(Buffer.from(label)).png().toBuffer();
    composites.push({ input: labelPng, left: x, top: y + thumbH });
  }

  const header = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${W}" height="${H}" fill="#0d1117"/>
      <text x="${pad}" y="44" font-family="Segoe UI, Arial, sans-serif" font-size="29" font-weight="bold" fill="#e6edf3">${esc(PROJECTS[project].name)} — Asset Contact Sheet (rev. 2)</text>
      <text x="${pad}" y="70" font-family="Segoe UI, Arial, sans-serif" font-size="15" fill="#8b949e">${esc(PROJECTS[project].location)} · ${items.length} assets · visually reviewed ${REVIEW_DATE} · identity &amp; rights unconfirmed</text>
    </svg>`;

  const base = await sharp(Buffer.from(header)).png().toBuffer();
  const out = path.join(REVIEW, `${project}-contact-sheet.png`);
  await sharp(base).composite(composites).png().toFile(out);
  console.log(`SHEET ${path.relative(ROOT, out)}`);
}

async function writeHtmlReview(all) {
  const groups = {};
  for (const it of all) (groups[it.project] ||= []).push(it);

  const cards = (items) =>
    items
      .map(
        (it) => `<figure class="card">
      <img src="../../${it.webp}" alt="${esc(it.base)}" loading="lazy">
      <figcaption>
        <strong>${esc(it.base)}</strong>
        <span class="badge" style="--c:${CATEGORY_COLORS[it.category] || "#8b949e"}">${esc(it.category)}</span>
        <span class="meta">${esc(it.originalDims)} · ${esc(it.originalFormat)} · ${(it.originalBytes / 1024).toFixed(0)} KB</span>
        <span class="meta"><b>Visual:</b> ${esc(it.visual)} <em>(reviewed ${REVIEW_DATE})</em></span>
        <span class="meta"><b>Source:</b> ${esc(it.source)}</span>
        <span class="meta"><b>Identity:</b> ${esc(it.identity)}</span>
        <span class="meta"><b>Permission:</b> Not granted</span>
        <span class="meta hold"><b>Publication:</b> HOLD — not approved</span>
      </figcaption>
    </figure>`
      )
      .join("\n");

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>INFINIX — Asset Review</title>
<style>
body{background:#0d1117;color:#e6edf3;font:15px/1.5 "Segoe UI",Arial,sans-serif;margin:0;padding:40px}
h1{font-size:26px;margin:0 0 4px}h2{font-size:19px;margin:44px 0 16px;border-bottom:1px solid #30363d;padding-bottom:8px}
.sub{color:#8b949e;margin:0 0 8px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:20px}
.card{margin:0;background:#161b22;border:1px solid #30363d;border-radius:10px;overflow:hidden}
.card img{width:100%;display:block;aspect-ratio:16/9;object-fit:cover;background:#21262d}
figcaption{padding:12px 14px;display:flex;flex-direction:column;gap:6px}
.badge{align-self:flex-start;border:1px solid var(--c);color:var(--c);border-radius:999px;padding:1px 10px;font-size:12px}
.meta{color:#8b949e;font-size:12px}.meta b{color:#c9d1d9}
.hold{color:#f85149}
.note{background:#1f2937;border-left:3px solid #d29922;padding:12px 16px;border-radius:6px;margin:18px 0;color:#d6dde6;font-size:13px}
</style></head><body>
<h1>INFINIX — Asset Review (rev. 2)</h1>
<p class="sub">Generated ${new Date().toISOString().slice(0, 10)} · visual review ${REVIEW_DATE} · originals preserved in <code>_source/originals/</code></p>
<div class="note">Visual classification is confirmed by client review. That does <strong>not</strong> establish ownership, exact location, or commercial reuse rights. Identity stays provisional and every asset remains on publication HOLD until written permission is filed.</div>
${Object.entries(groups)
  .map(
    ([p, items]) => `<h2>${esc(PROJECTS[p].name)} — ${esc(PROJECTS[p].location)} <span class="meta">(${items.length})</span></h2>
<div class="grid">${cards(items)}</div>`
  )
  .join("\n")}
</body></html>`;
  await fs.writeFile(path.join(REVIEW, "index.html"), html);
  console.log("REVIEW review/contact-sheets/index.html");
}

async function writeManifest(all, log) {
  const byProject = {};
  for (const it of all) (byProject[it.project] ||= []).push(it);
  const logById = new Map(log.images.map((x) => [x.id, x]));

  const tech = all
    .sort((a, b) => a.base.localeCompare(b.base))
    .map(
      (it) =>
        `| \`${it.base}.webp\`${it.galleryRef ? " *(gallery → this file)*" : ""} | ${PROJECTS[it.project].name} | ${it.category} | [source](${logById.get(it.id).sourceUrl}) | ${it.originalDims} | ${it.originalFormat.toUpperCase()} | ${it.outputDims} WebP+AVIF |`
    )
    .join("\n");

  const review = Object.entries(byProject)
    .map(([p, items]) => {
      const head = `\n**${PROJECTS[p].name}**\n\n| File | 1. Source verification | 2. Visual classification | 3. Property identity | 4. Commercial usage | 5. Publication approval |\n| --- | --- | --- | --- | --- | --- |`;
      const rows = items
        .sort((a, b) => a.base.localeCompare(b.base))
        .map(
          (it) =>
            `| \`${it.base}.webp\` | ${it.source} | ✅ ${it.visual} — visually reviewed ${REVIEW_DATE}.${it.note ? " " + it.note : ""} | ${it.identity} | ⚠ ${STATUS.permission} | 🛑 ${STATUS.approval} |`
        )
        .join("\n");
      return `${head}\n${rows}`;
    })
    .join("\n");

  const repaired = log.images
    .filter((x) => x.urlNote)
    .map((x) => `| \`${x.id}\` | ${x.providedUrl} | 404 in supplied encoded form; decoded variant used |`);

  const pageFails = log.pages
    .filter((p) => p.status === "failed")
    .map((p) => `| ${PROJECTS[p.project].name} | ${p.label} | ${p.url} | ${p.error} |`);

  const cats = (items, c) => items.filter((i) => i.category === c).length;
  const counts = Object.entries(PROJECTS)
    .map(([p, info]) => {
      const items = byProject[p] || [];
      return `| ${info.name} | ${items.length} | ${cats(items, "Exterior photograph")} | ${cats(items, "Interior photograph")} | ${cats(items, "Office/workspace photograph")} | ${cats(items, "Architectural rendering")} |`;
    })
    .join("\n");

  const section = `<!-- BEGIN ASSET INVENTORY -->
## 3. Collected Asset Inventory (Phase 2 — post visual review)

_Generated ${new Date().toISOString().slice(0, 10)}. Visual classification reviewed by the client on ${REVIEW_DATE}. Source, identity, permission, and approval are tracked separately and are **not** implied by visual review._

### 3.1 Technical record

| File (site-ready) | Project | Category | Source URL | Original dimensions | Original format | Output |
| --- | --- | --- | --- | --- | --- | --- |
${tech}

**Archived originals:** \`_source/originals/<project>/<id>-<name>.<ext>\` — never overwritten or modified. SHA-256 hashes in \`_source/download-log.json\`.
${review}

### 3.2 Status field definitions

| # | Field | Meaning |
| --- | --- | --- |
| 1 | Source verification | The URL resolved and the image is served by the named platform/CDN. Confirms provenance of the file, **not** ownership. |
| 2 | Visual classification | What the image depicts, confirmed by client visual review on ${REVIEW_DATE}. |
| 3 | Property identity | Whether the image is confirmed to show the named property. \`Probable\` = supporting evidence only; \`Unconfirmed\` = no unit/facade-level proof. |
| 4 | Commercial usage permission | Whether a licence or written permission exists for commercial publication. Currently **none** for all assets. |
| 5 | Publication approval | Final gate. All assets are **HOLD** until fields 3 and 4 are resolved and signed off. |

### 3.3 URL repairs (not new sources)

| ID | URL as supplied | Result |
| --- | --- | --- |
${repaired.length ? repaired.join("\n") : "| — | — | None |"}

### 3.4 Source pages not fetchable by automation

| Project | Page | URL | Result |
| --- | --- | --- | --- |
${pageFails.length ? pageFails.join("\n") : "| — | — | — | None |"}

### 3.5 Counts

| Project | Assets | Exterior photo | Interior photo | Office/workspace | Rendering |
| --- | --- | --- | --- | --- | --- |
${counts}

### 3.6 Gallery mapping (virtual — no duplicate files)

The \`gallery/\` folder is reserved for future assets and currently holds no image files. The Infinix Square gallery is expressed as references to the canonical files in \`interiors/\`; the website's image config should point at these paths.

| Gallery slot | Canonical file (no copy) | Formats |
| --- | --- | --- |
${all
  .filter((it) => it.galleryRef)
  .map((it) => `| Square gallery ${it.base.slice(-2)} | \`${it.webp}\` | WebP + AVIF (same basename) |`)
  .join("\n")}

### 3.7 Licensing

All 12 assets remain **UNCONFIRMED** for commercial use. Visual review does not transfer rights. None of the supplied sources carried a licence, credit line, or reuse grant.

${Object.entries(LICENSE_BY_PROJECT)
  .map(([p, v]) => `- **${PROJECTS[p].name}:** ${v}`)
  .join("\n")}

### 3.8 Outstanding actions

1. Obtain written commercial-use permission from Office Hub, myHQ, WeWork India, and Winmark Projects.
2. Confirm exact property identity for Infinix Square (unit/floor) and Palladium assets (official page is strong but not unit-level).
3. Verify Pearl at full resolution and confirm the facade/signage match.
4. Confirm whether the Winmark visual is an actual Infinix Palladium rendering and obtain the attribution/rights.
5. Commission missing photography (see Phase 2 report): Square exterior + reception, Pearl interiors + second angle, Palladium exterior + signage.

<!-- END ASSET INVENTORY -->`;

  const manifestPath = path.join(ROOT, "ASSET-MANIFEST.md");
  let md = await fs.readFile(manifestPath, "utf8");
  md = md.replace(/<!-- BEGIN ASSET INVENTORY -->[\s\S]*?<!-- END ASSET INVENTORY -->/, section);
  await fs.writeFile(manifestPath, md);
  console.log("MANIFEST updated");
}

async function main() {
  const log = JSON.parse(await fs.readFile(path.join(ROOT, "_source", "download-log.json"), "utf8"));
  const all = await buildDerivatives();

  const expected = new Set();
  for (const it of all) {
    expected.add(it.webp);
    expected.add(it.avif);
  }
  await cleanStale(expected);

  const byProject = {};
  for (const it of all) (byProject[it.project] ||= []).push(it);
  for (const [p, items] of Object.entries(byProject)) await contactSheet(p, items);

  for (const it of all) it.sourceFile = path.join(ROOT, it.sourceFile);
  await writeHtmlReview(all);
  await writeManifest(all, log);

  console.log(`\nDone: ${all.length} assets. Publication status: HOLD for all.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
