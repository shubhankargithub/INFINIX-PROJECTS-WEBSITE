import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const BASE = process.env.SCREENSHOT_BASE || "http://localhost:3100";
const OUT = "review/screenshots";

const routes = [
  ["home", "/"],
  ["portfolio", "/projects"],
  ["infinix-square", "/projects/infinix-square"],
  ["infinix-pearl", "/projects/infinix-pearl"],
  ["infinix-palladium", "/projects/infinix-palladium"],
  ["about", "/about"],
  ["contact", "/contact"],
];

const viewports = [
  { name: "desktop", width: 1440, height: 900, isMobile: false },
  { name: "mobile", width: 390, height: 844, isMobile: true },
];

await mkdir(OUT, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
});

try {
  for (const viewport of viewports) {
    const page = await browser.newPage();
    // Reduced motion keeps every Reveal block visible for a full-page capture.
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.setViewport({
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      isMobile: viewport.isMobile,
      hasTouch: viewport.isMobile,
    });
    await page.setCacheEnabled(false);

    for (const [name, route] of routes) {
      await page.goto(BASE + route, { waitUntil: "networkidle0", timeout: 60000 });
      await page
        .waitForFunction(
          () => !document.querySelector('main [role="status"][aria-label="Loading page"]'),
          { timeout: 25000 }
        )
        .catch(() => {});
      await page.evaluate(() => document.fonts.ready).catch(() => {});
      const file = `${OUT}/${viewport.name}-${name}.png`;
      await page.screenshot({ path: file, fullPage: true });
      console.log(file);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
