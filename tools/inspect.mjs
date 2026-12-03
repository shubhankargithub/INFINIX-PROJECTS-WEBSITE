import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(process.cwd());
const ORIG = path.join(ROOT, "_source", "originals");

function exifStrings(buf) {
  // Pull printable ASCII runs >= 4 from the EXIF block; enough to spot
  // camera make/model, software (V-Ray/Enscape/Photoshop), and dates.
  const out = [];
  let run = "";
  for (const b of buf) {
    if (b >= 32 && b < 127) run += String.fromCharCode(b);
    else {
      if (run.length >= 4) out.push(run.trim());
      run = "";
    }
  }
  if (run.length >= 4) out.push(run.trim());
  const interesting = out.filter((s) =>
    /canon|nikon|sony|apple|samsung|google|fujifilm|leica|panasonic|dji|gopro|iphone|software|adobe|photoshop|lightroom|v-ray|vray|enscape|lumion|corona|blender|3ds|sketchup|revit|capture|202[0-9]|19[89][0-9]|20[0-2][0-9]:/i.test(s)
  );
  return [...new Set(interesting)].slice(0, 12);
}

async function stats(buf) {
  const img = sharp(buf);
  const meta = await img.metadata();
  const { data, info } = await img
    .clone()
    .resize(256, 256, { fit: "inside" })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });

  let sum = 0;
  const hist = new Array(16).fill(0);
  for (let i = 0; i < data.length; i++) {
    sum += data[i];
    hist[Math.min(15, data[i] >> 4)]++;
  }
  const mean = sum / data.length;
  let variance = 0;
  for (let i = 0; i < data.length; i++) variance += (data[i] - mean) ** 2;
  variance /= data.length;

  // Edge density: fraction of adjacent-pixel pairs with a meaningful jump.
  let edges = 0;
  const w = info.width;
  for (let i = w; i < data.length; i++) {
    if (Math.abs(data[i] - data[i - w]) > 24) edges++;
  }
  const edgeDensity = edges / (data.length - w);

  return {
    format: meta.format,
    width: meta.width,
    height: meta.height,
    space: meta.space,
    hasAlpha: meta.hasAlpha,
    density: meta.density ?? null,
    isAnimated: meta.pages > 1,
    exifBytes: meta.exif ? meta.exif.length : 0,
    iccBytes: meta.icc ? meta.icc.length : 0,
    meanLuma: +mean.toFixed(1),
    lumaStdDev: +Math.sqrt(variance).toFixed(1),
    edgeDensity: +edgeDensity.toFixed(4),
    uniqueToneBuckets: hist.filter((c) => c > 0).length,
    exifTags: meta.exif ? exifStrings(meta.exif) : [],
  };
}

const files = [];
for (const project of await fs.readdir(ORIG)) {
  const dir = path.join(ORIG, project);
  if (!(await fs.stat(dir)).isDirectory()) continue;
  for (const f of await fs.readdir(dir)) {
    files.push({ project, file: f, full: path.join(dir, f) });
  }
}

const rows = [];
for (const f of files.sort((a, b) => a.file.localeCompare(b.file))) {
  const buf = await fs.readFile(f.full);
  const s = await stats(buf);
  rows.push({ project: f.project, file: f.file, bytes: buf.length, ...s });
}

console.log(JSON.stringify(rows, null, 2));
await fs.writeFile(
  path.join(ROOT, "_source", "technical-inspection.json"),
  JSON.stringify(rows, null, 2)
);
