import fs from "node:fs/promises";

const html = await fs.readFile("_source/page-wework.html", "utf8");
const hashes = ["1-4b55ca56", "2-f6d349bd", "3-66327aa0", "4-b0f11eb5", "5-217fbd2a", "6-a2ddc151", "7-17a5f83e"];

for (const h of hashes) {
  const i = html.indexOf(h);
  if (i < 0) { console.log(`\n### ${h}: not found`); continue; }
  const before = html.slice(Math.max(0, i - 1200), i);
  const text = before
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  console.log(`\n### ${h}\n...${text.slice(-450)}`);
}

// Look for structured data describing the gallery.
const m = html.match(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi) || [];
console.log(`\nLD+JSON blocks: ${m.length}`);
for (const b of m) console.log(b.slice(0, 1500));
