import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1280, height: 900 },
  deviceScaleFactor: 1,
});
await page.goto("http://127.0.0.1:4174", { waitUntil: "networkidle" });
await mkdir(new URL("../docs/", import.meta.url), { recursive: true });
await page.screenshot({
  path: fileURLToPath(new URL("../docs/atlas-demo.png", import.meta.url)),
  fullPage: true,
});
await browser.close();
console.log("Captured docs/atlas-demo.png");
