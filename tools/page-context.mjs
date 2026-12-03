import fs from "node:fs/promises";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0 Safari/537.36";

const pages = {
  wework: "https://wework.co.in/bangalore/whitefield/infinix-palladium/",
  winmark: "https://www.winmarkprojects.com/infinix.html",
  myhq: "https://myhq.in/office-space-for-rent/infinix-pearl-koramangala",
  officehub:
    "https://www.office-hub.com/in/listings/150-person-private-office-b-4-b-5-b-6-hal-industrial-estate-hal-gb-quarters-vibhutipura-bengaluru-karnataka-560037-a0tQg00000cpQfOIAU",
};

const out = {};
for (const [key, url] of Object.entries(pages)) {
  try {
    const res = await fetch(url, {
      headers: { "user-agent": UA, accept: "text/html,*/*;q=0.8", "accept-language": "en-IN,en;q=0.9" },
      redirect: "follow",
      signal: AbortSignal.timeout(45000),
    });
    const html = await res.text();
    out[key] = { status: res.status, bytes: html.length };
    await fs.writeFile(`_source/page-${key}.html`, html);
  } catch (e) {
    out[key] = { error: e.message };
  }
}

// Extract alt/title/caption text associated with the property images.
const html = await fs.readFile("_source/page-wework.html", "utf8").catch(() => "");
const alts = [...html.matchAll(/<img[^>]+>/gi)].map((m) => m[0]);
const relevant = alts.filter((t) => /943|cloudfront|wework|palladium|infinix/i.test(t));
console.log("WEWORK status:", out.wework?.status, "imgs:", alts.length);
console.log(JSON.stringify(relevant.slice(0, 20), null, 2));

const wm = await fs.readFile("_source/page-winmark.html", "utf8").catch(() => "");
const wmImgs = [...wm.matchAll(/<img[^>]+>/gi)].map((m) => m[0]).filter((t) => /infinix/i.test(t));
console.log("\nWINMARK status:", out.winmark?.status, "matching imgs:", wmImgs.length);
console.log(JSON.stringify(wmImgs.slice(0, 10), null, 2));

const idx = wm.search(/infiniximage/i);
if (idx > -1) {
  console.log("\nWINMARK surrounding text:\n", wm.slice(Math.max(0, idx - 700), idx + 300).replace(/\s+/g, " "));
}
console.log("\nPAGE SUMMARY:", JSON.stringify(out));
