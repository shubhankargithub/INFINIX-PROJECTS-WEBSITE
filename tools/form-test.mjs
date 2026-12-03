import puppeteer from "puppeteer-core";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { writeFile, mkdir } from "node:fs/promises";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const APP_PORT = 3102;
const HOOK_PORT = 3999;
const BASE = `http://127.0.0.1:${APP_PORT}`;

const received = [];
const webhook = createServer((req, res) => {
  let body = "";
  req.on("data", (chunk) => (body += chunk));
  req.on("end", () => {
    try {
      received.push(JSON.parse(body));
    } catch {
      received.push({ unparsed: body });
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true }));
  });
});
await new Promise((resolve) => webhook.listen(HOOK_PORT, "127.0.0.1", resolve));

const app = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(APP_PORT)], {
  cwd: process.cwd(),
  env: { ...process.env, ENQUIRY_WEBHOOK_URL: `http://127.0.0.1:${HOOK_PORT}/hook` },
  stdio: "ignore",
});

async function waitForApp() {
  const deadline = Date.now() + 60000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${BASE}/contact`);
      if (response.ok) return;
    } catch {
      /* not ready yet */
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("app did not become ready");
}

const failures = [];
const check = (condition, message) => {
  if (!condition) failures.push(message);
};

let browser;
try {
  await waitForApp();
  browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  await page.setCacheEnabled(false);
  const consoleErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));

  await page.goto(`${BASE}/contact`, { waitUntil: "networkidle0", timeout: 60000 });
  await page.waitForFunction(
    () => {
      const submit = document.querySelector('form button[type="submit"]');
      return submit && !submit.disabled;
    },
    { timeout: 15000 }
  );

  // Validation: empty submit must not reach the webhook.
  await page.click('form button[type="submit"]');
  await page.waitForFunction(
    () => /correct the highlighted fields/i.test(document.body.innerText),
    { timeout: 5000 }
  );
  await new Promise((resolve) => setTimeout(resolve, 600));
  check(received.length === 0, `invalid submit reached webhook (${received.length} hit)`);

  // Fill and submit a valid enquiry.
  await page.type("#name", "Asha Rao");
  await page.type("#email", "asha.rao@example.com");
  await page.type("#phone", "+91 98765 43210");
  await page.select("#project", "Infinix Palladium");
  await page.type("#message", "We would like to arrange a viewing of the Palladium workspace next week.");
  await page.click('input[name="consent"]');
  await page.click('form button[type="submit"]');

  await page.waitForFunction(() => /Thank you\./i.test(document.body.innerText), { timeout: 15000 });
  const success = await page.evaluate(() => ({
    status: Boolean(document.querySelector('[role="status"]')),
    text: /enquiry received/i.test(document.body.innerText),
    cleared: (document.querySelector("#name") || {}).value === undefined,
  }));

  const deadline = Date.now() + 5000;
  while (received.length === 0 && Date.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, 200));
  }

  check(success.status && success.text, "success state not shown after delivery");
  check(received.length === 1, `expected 1 delivered enquiry, got ${received.length}`);
  const payload = received[0] || {};
  check(payload.name === "Asha Rao", `webhook name mismatch: ${payload.name}`);
  check(payload.email === "asha.rao@example.com", `webhook email mismatch: ${payload.email}`);
  check(payload.project === "Infinix Palladium", `webhook project mismatch: ${payload.project}`);
  check(
    typeof payload.message === "string" && payload.message.includes("Palladium workspace"),
    "webhook message mismatch"
  );
  check(payload.source === "infinix-projects-website", "webhook source missing");
  check(Boolean(payload.submittedAt), "webhook timestamp missing");
  check(consoleErrors.length === 0, `console errors: ${consoleErrors.join(" | ")}`);

  console.log("Configured form test");
  console.log("Webhook deliveries:", received.length);
  console.log("Payload:", JSON.stringify(payload));
  console.log("Success state:", JSON.stringify(success));
  console.log("Console errors:", consoleErrors.length);
  console.log("Failures:", failures.length);
  for (const failure of failures) console.log("  ✗", failure);
} finally {
  if (browser) await browser.close();
  app.kill();
  await new Promise((resolve) => webhook.close(resolve));
}

await mkdir("review", { recursive: true });
await writeFile(
  "review/form-test-report.json",
  JSON.stringify(
    {
      passed: failures.length === 0,
      webhookDeliveries: received.length,
      payload: received[0] ?? null,
      failures,
    },
    null,
    2
  )
);

process.exit(failures.length ? 1 : 0);
