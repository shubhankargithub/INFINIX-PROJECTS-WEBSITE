import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const ROOT = path.resolve(process.cwd());
const SRC = path.join(ROOT, "tools", "sources.json");
const ORIG = path.join(ROOT, "_source", "originals");
const LOG = path.join(ROOT, "_source", "download-log.json");

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0 Safari/537.36";

function slug(s, max = 60) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, max);
}

function extFromContentType(ct) {
  if (/avif/.test(ct)) return "avif";
  if (/webp/.test(ct)) return "webp";
  if (/png/.test(ct)) return "png";
  if (/jpeg|jpg/.test(ct)) return "jpg";
  if (/gif/.test(ct)) return "gif";
  if (/svg/.test(ct)) return "svg";
  return null;
}

async function fetchWithMeta(url) {
  const res = await fetch(url, {
    redirect: "follow",
    headers: {
      "user-agent": UA,
      accept: "image/avif,image/webp,image/png,image/jpeg,image/*,*/*;q=0.8",
      "accept-language": "en-IN,en;q=0.9",
      referer: new URL(url).origin + "/",
    },
    signal: AbortSignal.timeout(45000),
  });
  const buf = Buffer.from(await res.arrayBuffer());
  const headers = Object.fromEntries(
    [...res.headers.entries()].map(([k, v]) => [k.toLowerCase(), v])
  );
  return { res, buf, headers };
}

async function main() {
  const sources = JSON.parse(await fs.readFile(SRC, "utf8"));
  await fs.mkdir(ORIG, { recursive: true });

  const log = {
    startedAt: new Date().toISOString(),
    userAgent: UA,
    images: [],
    pages: [],
  };

  console.log(`Fetching ${sources.images.length} image URLs...\n`);

  let i = 0;
  for (const item of sources.images) {
    i++;
    const dir = path.join(ORIG, item.project);
    await fs.mkdir(dir, { recursive: true });

    const entry = {
      id: item.id,
      project: item.project,
      label: item.label,
      declaredSubject: item.declaredSubject,
      sourceUrl: item.url,
      providedUrl: item.providedUrl ?? null,
      urlNote: item.urlNote ?? null,
      status: "pending",
    };

    // Preserve originals: never overwrite an existing download.
    const existing = (await fs.readdir(dir)).find((f) => f.startsWith(item.id + "-"));
    if (existing) {
      const dest = path.join(dir, existing);
      const buf = await fs.readFile(dest);
      const meta = await sharp(buf).metadata();
      Object.assign(entry, {
        status: "preserved",
        originalFile: path.relative(ROOT, dest).replace(/\\/g, "/"),
        sha256: crypto.createHash("sha256").update(buf).digest("hex"),
        bytes: buf.length,
        width: meta.width,
        height: meta.height,
        detectedFormat: meta.format,
      });
      console.log(`KEEP  ${item.id}  ${meta.width}x${meta.height} ${meta.format}  -> ${entry.originalFile}`);
      log.images.push(entry);
      continue;
    }

    try {
      const { res, buf, headers } = await fetchWithMeta(item.url);
      entry.httpStatus = res.status;
      entry.finalUrl = res.url;
      entry.contentType = headers["content-type"] || null;
      entry.contentLength = headers["content-length"] || null;
      entry.bytes = buf.length;
      entry.xRobotsTag = headers["x-robots-tag"] || null;
      entry.cacheControl = headers["cache-control"] || null;
      entry.cdn = res.headers.get("server") || headers["x-served-by"] || null;

      if (!res.ok) {
        entry.status = "failed";
        entry.error = `HTTP ${res.status}`;
        console.log(`FAIL  ${item.id}  HTTP ${res.status}`);
        log.images.push(entry);
        continue;
      }

      const ct = entry.contentType || "";
      if (ct.includes("text/html") || ct.includes("application/json")) {
        entry.status = "not-an-image";
        entry.error = `Content-Type is ${ct}`;
        console.log(`SKIP  ${item.id}  not an image (${ct})`);
        log.images.push(entry);
        continue;
      }

      const ext = extFromContentType(ct) || path.extname(new URL(item.url).pathname) || ".bin";
      const base = slug(item.label.replace(/\(.*?\)/g, ""), 40) || "image";
      const filename = `${item.id}-${base}.${ext.replace(/^\./, "")}`;
      const dest = path.join(dir, filename);
      if (await fs.access(dest).then(() => true).catch(() => false)) {
        entry.status = "preserved";
        entry.originalFile = path.relative(ROOT, dest).replace(/\\/g, "/");
        log.images.push(entry);
        console.log(`KEEP  ${item.id}  already present`);
        continue;
      }
      await fs.writeFile(dest, buf);

      entry.status = "downloaded";
      entry.originalFile = path.relative(ROOT, dest).replace(/\\/g, "/");
      entry.sha256 = crypto.createHash("sha256").update(buf).digest("hex");

      try {
        const meta = await sharp(buf).metadata();
        entry.width = meta.width;
        entry.height = meta.height;
        entry.detectedFormat = meta.format;
        entry.space = meta.space;
        entry.hasAlpha = meta.hasAlpha;
        entry.orientation = meta.orientation ?? null;
      } catch (e) {
        entry.status = "unreadable";
        entry.error = `sharp: ${e.message}`;
      }

      if (entry.status === "downloaded") {
        console.log(
          `OK    ${item.id}  ${entry.width}x${entry.height} ${entry.detectedFormat}  ${(
            buf.length / 1024
          ).toFixed(0)} KB  -> ${entry.originalFile}`
        );
      } else {
        console.log(`BAD   ${item.id}  ${entry.error}`);
      }
    } catch (e) {
      entry.status = "failed";
      entry.error = e.name === "TimeoutError" ? "Request timed out (45s)" : e.message;
      console.log(`FAIL  ${item.id}  ${entry.error}`);
    }

    log.images.push(entry);
  }

  console.log(`\nChecking ${Object.keys(sources.projects).length} project source pages...\n`);
  for (const [slugName, p] of Object.entries(sources.projects)) {
    for (const page of p.sourcePages) {
      const entry = {
        project: slugName,
        label: page.label,
        url: page.url,
        status: "pending",
      };
      try {
        const { res, headers } = await fetchWithMeta(page.url);
        entry.httpStatus = res.status;
        entry.finalUrl = res.url;
        entry.contentType = headers["content-type"] || null;
        entry.ok = res.ok;
        entry.status = res.ok ? "reachable" : "failed";
        entry.error = res.ok ? null : `HTTP ${res.status}`;
        console.log(
          `${res.ok ? "OK  " : "FAIL"}  ${slugName}/${page.label}  ${res.status} ${entry.contentType}`
        );
      } catch (e) {
        entry.status = "failed";
        entry.error = e.name === "TimeoutError" ? "Request timed out (45s)" : e.message;
        console.log(`FAIL  ${slugName}/${page.label}  ${entry.error}`);
      }
      log.pages.push(entry);
    }
  }

  log.finishedAt = new Date().toISOString();
  await fs.writeFile(LOG, JSON.stringify(log, null, 2));

  const ok = log.images.filter((x) => x.status === "downloaded").length;
  const kept = log.images.filter((x) => x.status === "preserved").length;
  const bad = log.images.filter((x) => !["downloaded", "preserved"].includes(x.status)).length;
  console.log(
    `\nDone. ${ok} downloaded, ${kept} already archived (untouched), ${bad} failed/skipped. Log: _source/download-log.json`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
