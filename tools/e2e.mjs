import puppeteer from "puppeteer-core";
import { writeFile, mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const ENV = process.argv[2] === "dev" ? "dev" : "prod";
const BASE =
  process.env.E2E_BASE || (ENV === "dev" ? "http://localhost:3101" : "http://localhost:3100");

const ROUTES = [
  "/",
  "/projects",
  "/projects/infinix-square",
  "/projects/infinix-pearl",
  "/projects/infinix-palladium",
  "/about",
  "/contact",
];

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900, isMobile: false },
  { name: "mobile", width: 390, height: 844, isMobile: true },
];

const failures = [];
const records = [];

function fail(scope, message) {
  failures.push({ scope, message });
}

async function waitForSettled(page) {
  await page
    .waitForFunction(() => !document.querySelector('main [role="status"][aria-label="Loading page"]'), {
      timeout: 25000,
    })
    .catch(() => {});
  await page.evaluate(() => document.fonts.ready).catch(() => {});
  await page.waitForNetworkIdle({ idleTime: 700, timeout: 25000 }).catch(() => {});
}

async function clickWhenHydrated(page, selector, check, timeout = 20000) {
  await page.click(selector);
  const started = Date.now();
  while (Date.now() - started < timeout) {
    if (await check()) return true;
    await new Promise((resolve) => setTimeout(resolve, 500));
    await page.click(selector).catch(() => {});
  }
  return false;
}

async function pageInfo(page, route, viewport) {
  return page.evaluate(
    ({ route, viewport }) => {
      const doc = document.documentElement;
      const imgs = [...document.images].map((img) => ({
        src: img.getAttribute("src") || "",
        naturalWidth: img.naturalWidth,
      }));
      const main = document.querySelector("main");
      const heading = document.querySelector("h1");
      return {
        route,
        viewport,
        title: document.title,
        h1: heading ? heading.innerText.replace(/\s+/g, " ").trim() : null,
        mainTextLength: main ? main.innerText.length : 0,
        horizontalOverflow: doc.scrollWidth - window.innerWidth,
        documentHeight: doc.scrollHeight,
        placeholders: document.querySelectorAll('main [role="img"][aria-label*="Illustrative" i]').length,
        images: imgs.length,
        brokenImages: imgs
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.src),
        hiddenByOpacity: [...document.querySelectorAll('main [style*="opacity: 0"]')].length,
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") || null,
        ogTitle: document.querySelector('meta[property="og:title"]')?.getAttribute("content") || null,
        description: document.querySelector('meta[name="description"]')?.getAttribute("content") || null,
      };
    },
    { route, viewport }
  );
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
});

try {
  for (const viewport of VIEWPORTS) {
    const page = await browser.newPage();
    await page.setViewport({
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      isMobile: viewport.isMobile,
      hasTouch: viewport.isMobile,
    });

    await page.setCacheEnabled(false);
    let consoleErrors = [];
    let pageErrors = [];
    let failedRequests = [];
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));
    page.on("requestfailed", (request) => {
      const err = request.failure()?.errorText;
      if (err !== "net::ERR_ABORTED") failedRequests.push(`${request.url()} ${err || ""}`);
    });

    for (const route of ROUTES) {
      consoleErrors = [];
      pageErrors = [];
      failedRequests = [];
      const response = await page
        .goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 60000 })
        .catch((error) => {
          fail(`${viewport.name} ${route}`, `navigation failed: ${error.message}`);
          return null;
        });
      await waitForSettled(page);
      const info = await pageInfo(page, route, viewport.name);
      info.httpStatus = response ? response.status() : null;
      info.consoleErrors = [...new Set(consoleErrors)];
      info.pageErrors = [...new Set(pageErrors)];
      info.failedRequests = [...new Set(failedRequests)];
      records.push(info);

      if (![200, 304].includes(info.httpStatus))
        fail(`${viewport.name} ${route}`, `HTTP ${info.httpStatus}`);
      if (info.horizontalOverflow > 1)
        fail(`${viewport.name} ${route}`, `horizontal overflow ${info.horizontalOverflow}px`);
      if (info.mainTextLength < 200)
        fail(`${viewport.name} ${route}`, `main text too short (${info.mainTextLength})`);
      if (info.brokenImages.length > 0)
        fail(`${viewport.name} ${route}`, `broken images: ${info.brokenImages.join(", ")}`);
      if (info.consoleErrors.length > 0)
        fail(`${viewport.name} ${route}`, `console errors: ${info.consoleErrors.join(" | ")}`);
      if (info.pageErrors.length > 0)
        fail(`${viewport.name} ${route}`, `page errors: ${info.pageErrors.join(" | ")}`);
      if (info.failedRequests.length > 0)
        fail(`${viewport.name} ${route}`, `failed requests: ${info.failedRequests.join(" | ")}`);
      if (!info.canonical) fail(`${viewport.name} ${route}`, "missing canonical link");
      if (!info.description) fail(`${viewport.name} ${route}`, "missing meta description");

      if (ENV === "prod") {
        if (info.images > 0)
          fail(`${viewport.name} ${route}`, `production rendered ${info.images} project image(s)`);
        if (!["/contact", "/about"].includes(route) && info.placeholders === 0)
          fail(`${viewport.name} ${route}`, "no illustrative placeholders found in production");
      } else if (route === "/" || route.startsWith("/projects")) {
        if (info.images === 0) fail(`${viewport.name} ${route}`, "dev build should render HOLD images");
      }
    }

    // ---- 404 ----
    {
      consoleErrors = [];
      const response = await page.goto(BASE + "/definitely-not-a-page", {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      await waitForSettled(page);
      const status = response ? response.status() : null;
      const text = await page.evaluate(() => document.querySelector("h1")?.innerText || "");
      records.push({ route: "/definitely-not-a-page", viewport: viewport.name, httpStatus: status, h1: text });
      if (status !== 404) fail(`${viewport.name} 404`, `expected 404, got ${status}`);
      if (!/not on the map/i.test(text)) fail(`${viewport.name} 404`, `unexpected 404 heading: ${text}`);
    }

    // ---- gallery / lightbox (palladium) ----
    if (viewport.name === "desktop") {
      consoleErrors = [];
      try {
        await page.goto(BASE + "/projects/infinix-palladium", {
          waitUntil: "domcontentloaded",
          timeout: 60000,
        });
        await waitForSettled(page);
        const opened = await clickWhenHydrated(
          page,
          'button[aria-label^="Open image 1"]',
          () => page.evaluate(() => Boolean(document.querySelector('[role="dialog"][aria-label*="image viewer"]')))
        );
        const gallery = await page.evaluate(() => ({
          dialog: Boolean(document.querySelector('[role="dialog"][aria-label*="image viewer"]')),
          counter: document.querySelector('[role="dialog"]')?.innerText.match(/\d+\s*\/\s*\d+/)?.[0] || null,
          locked: document.body.style.overflow === "hidden",
        }));
        await page.keyboard.press("ArrowRight");
        const afterNext = await page.evaluate(
          () => document.querySelector('[role="dialog"]')?.innerText.match(/\d+\s*\/\s*\d+/)?.[0] || null
        );
        await page.keyboard.press("Escape");
        await page
          .waitForFunction(() => !document.querySelector('[role="dialog"][aria-label*="image viewer"]'), {
            timeout: 5000,
          })
          .catch(() => {});
        const reopened = await page.evaluate(
          () => !document.querySelector('[role="dialog"][aria-label*="image viewer"]')
        );
        records.push({ test: "gallery", opened, ...gallery, afterNext, closedOnEscape: reopened });
        if (!opened || !gallery.dialog) fail("gallery", "lightbox did not open");
        if (!gallery.locked) fail("gallery", "body scroll was not locked");
        if (gallery.counter !== "1 / 7") fail("gallery", `unexpected initial counter ${gallery.counter}`);
        if (afterNext !== "2 / 7") fail("gallery", `arrow key did not advance: ${afterNext}`);
        if (!reopened) fail("gallery", "Escape did not close the viewer");
      } catch (error) {
        fail("gallery", `gallery test failed: ${error.message}`);
      }
    }

    // ---- mobile menu ----
    if (viewport.name === "mobile") {
      consoleErrors = [];
      try {
        await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
        await waitForSettled(page);
        const opened = await clickWhenHydrated(
          page,
          'button[aria-controls="mobile-menu"]',
          () => page.evaluate(() => Boolean(document.querySelector("#mobile-menu")))
        );
        const open = await page.evaluate(() => ({
          expanded: document
            .querySelector('button[aria-controls="mobile-menu"]')
            ?.getAttribute("aria-expanded"),
          dialog: Boolean(document.querySelector('#mobile-menu[role="dialog"]')),
          locked: document.body.style.overflow === "hidden",
        }));
        await page.keyboard.press("Escape");
        await page
          .waitForFunction(() => !document.querySelector("#mobile-menu"), { timeout: 5000 })
          .catch(() => {});
        const closed = await page.evaluate(() => !document.querySelector("#mobile-menu"));
        records.push({ test: "mobile-menu", opened, ...open, closedOnEscape: closed });
        if (!opened) fail("mobile-menu", "menu did not open");
        if (open.expanded !== "true") fail("mobile-menu", "menu did not report expanded");
        if (!open.dialog) fail("mobile-menu", "menu dialog missing");
        if (!open.locked) fail("mobile-menu", "scroll not locked while menu open");
        if (!closed) fail("mobile-menu", "Escape did not close menu");
      } catch (error) {
        fail("mobile-menu", `menu test failed: ${error.message}`);
      }
    }

    // ---- contact form disabled state ----
    if (viewport.name === "desktop") {
      consoleErrors = [];
      await page.goto(BASE + "/contact", { waitUntil: "domcontentloaded", timeout: 60000 });
      await waitForSettled(page);
      const form = await page.evaluate(() => {
        const submit = document.querySelector('form button[type="submit"]');
        const inputs = [...document.querySelectorAll("form input, form textarea, form select")];
        const disabledInputs = inputs.filter((el) => el.disabled).length;
        return {
          submitDisabled: submit ? submit.disabled : null,
          totalInputs: inputs.length,
          disabledInputs,
          notices: /not yet connected/i.test(document.body.innerText),
        };
      });
      records.push({ test: "contact-form", ...form });
      if (form.submitDisabled !== true) fail("contact-form", "submit is not disabled while unconfigured");
      if (form.disabledInputs !== form.totalInputs)
        fail("contact-form", `only ${form.disabledInputs}/${form.totalInputs} fields disabled`);
      if (!form.notices) fail("contact-form", "missing explicit not-configured notice");
    }
  }

  // ---- API honesty check ----
  {
    const response = await fetch(`${BASE}/api/enquiry`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test Person",
        email: "test@example.com",
        message: "This is a delivery configuration test.",
        consent: true,
        company_website: "",
      }),
    });
    const body = await response.json().catch(() => ({}));
    records.push({ test: "api-enquiry", status: response.status, body });
    if (response.status !== 503 || body.error !== "not_configured") {
      fail("api-enquiry", `expected 503 not_configured, got ${response.status} ${JSON.stringify(body)}`);
    }
  }

  // ---- every public asset file is served ----
  {
    async function walk(dir) {
      const entries = await readdir(dir, { withFileTypes: true });
      const files = [];
      for (const entry of entries) {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) files.push(...(await walk(path)));
        else files.push(path);
      }
      return files;
    }
    const files = (await walk("public/assets")).filter((file) =>
      /\.(webp|avif|png|jpe?g|svg)$/i.test(file)
    );
    const broken = [];
    for (const file of files) {
      const url = BASE + "/" + file.replace(/\\/g, "/").replace(/^public\//, "");
      const response = await fetch(url).catch(() => null);
      if (!response || response.status !== 200 || !/^image\//.test(response.headers.get("content-type") || "")) {
        broken.push(`${url} -> ${response ? response.status : "network error"}`);
      }
    }
    records.push({ test: "assets", checked: files.length, broken });
    if (broken.length) fail("assets", `unserved or mistyped assets: ${broken.join(", ")}`);
  }

  // ---- internal link integrity + sitemap ----
  {
    const page = await browser.newPage();
    await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
    await waitForSettled(page);
    const staticLinks = new Set();
    for (const route of ROUTES) {
      await page.goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 60000 });
      await waitForSettled(page);
      const hrefs = await page.evaluate(() =>
        [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href"))
      );
      for (const href of hrefs) {
        if (!href || !href.startsWith("/") || href.startsWith("//")) continue;
        staticLinks.add(href.split("#")[0]);
      }
    }
    const checks = [];
    for (const link of [...staticLinks].sort()) {
      const res = await fetch(BASE + link, { redirect: "manual" }).catch((error) => ({ status: 0, error }));
      checks.push({ link, status: res.status });
      if (!res.status || res.status >= 400) fail("internal-links", `${link} -> ${res.status}`);
    }
    const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
    const robots = await (await fetch(`${BASE}/robots.txt`)).text();
    const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => {
      try {
        return new URL(match[1]).pathname.replace(/\/$/, "") || "/";
      } catch {
        return match[1];
      }
    });
    const missing = ROUTES.filter((route) => !sitemapPaths.includes(route));
    const robotsSitemap = robots.match(/Sitemap:\s*(\S+)/i)?.[1];
    records.push({ test: "links", count: checks.length, checks, sitemapPaths, robotsSitemap });
    if (missing.length) fail("sitemap", `missing routes: ${missing.join(", ")}`);
    if (!robotsSitemap || !robotsSitemap.endsWith("/sitemap.xml"))
      fail("robots", "sitemap directive missing");
  }
} finally {
  await browser.close();
}

await mkdir("review", { recursive: true });
await writeFile("review/e2e-report.json", JSON.stringify({ env: ENV, base: BASE, failures, records }, null, 2));

console.log(`ENV ${ENV} ${BASE}`);
console.log(`Routes checked: ${records.filter((r) => r.route).length} page loads`);
console.log(`Failures: ${failures.length}`);
for (const failure of failures) console.log(`  ✗ [${failure.scope}] ${failure.message}`);
const gallery = records.find((r) => r.test === "gallery");
const menu = records.find((r) => r.test === "mobile-menu");
const api = records.find((r) => r.test === "api-enquiry");
const links = records.find((r) => r.test === "links");
const assets = records.find((r) => r.test === "assets");
console.log("Gallery:", JSON.stringify(gallery));
console.log("Mobile menu:", JSON.stringify(menu));
console.log("API:", JSON.stringify(api));
console.log("Links:", JSON.stringify({ count: links?.count }));
console.log("Assets:", JSON.stringify(assets));
console.log("Report written to review/e2e-report.json");

process.exit(failures.length ? 1 : 0);
