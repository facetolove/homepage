import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const baseUrl = process.env.STAGING_URL || "https://3001-i2gxsm8uydb4rlufn9ne2-48af3c8f.sg1.manus.computer";
const outputDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "staging-verification");
const targets = [
  { name: "home-mobile", path: "/", viewport: { width: 390, height: 844 } },
  { name: "support-desktop", path: "/support", viewport: { width: 1280, height: 900 } },
  { name: "support-mobile", path: "/support", viewport: { width: 390, height: 844 } },
  { name: "support-night-mobile", path: "/support?theme=night", viewport: { width: 390, height: 844 } },
  { name: "who-we-are-desktop", path: "/who-we-are", viewport: { width: 1440, height: 960 } },
  { name: "who-we-are-mobile", path: "/who-we-are", viewport: { width: 390, height: 844 } },
  { name: "resources-desktop", path: "/resources", viewport: { width: 1440, height: 960 } },
  { name: "news-desktop", path: "/news", viewport: { width: 1440, height: 960 } },
  { name: "news-mobile", path: "/news", viewport: { width: 390, height: 844 } },
  { name: "resources-mobile", path: "/resources#messages", viewport: { width: 390, height: 844 } },
  { name: "contact-mobile", path: "/contact", viewport: { width: 390, height: 844 } },
  { name: "worship-timeline-desktop", path: "/what-we-do/worship-music", viewport: { width: 1280, height: 900 } },
];

await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_BIN || "/usr/bin/chromium", args: ["--no-sandbox"] });

try {
  for (const target of targets) {
    const page = await browser.newPage({ viewport: target.viewport, deviceScaleFactor: 1 });
  await page.goto(`${baseUrl}${target.path}`, { waitUntil: "domcontentloaded", timeout: 60_000 });
  await page.waitForTimeout(1_200);
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(outputDir, `${target.name}.png`), fullPage: true });
    console.log(`${target.name}: ${await page.title()}`);
    await page.close();
  }
} finally {
  await browser.close();
}
