import { chromium } from "@playwright/test";

const baseUrl = process.env.STAGING_URL || "https://3001-i2gxsm8uydb4rlufn9ne2-48af3c8f.sg1.manus.computer";
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_BIN || "/usr/bin/chromium", args: ["--no-sandbox"] });

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  await page.goto(`${baseUrl}/resources`, { waitUntil: "networkidle", timeout: 60_000 });
  const readCards = () => page.locator("#videos a").evaluateAll((cards) => cards.map((card) => ({
    href: (card).href,
    image: card.querySelector("img")?.getAttribute("src") || "",
    title: card.querySelector("h3")?.textContent?.trim() || "",
  })));
  const before = await readCards();
  await page.waitForTimeout(5_300);
  const after = await readCards();
  const valid = (cards) => cards.length === 6 && cards.every((card) => card.href.startsWith("http") && card.image && card.title);
  const changed = before.some((card, index) => card.href !== after[index]?.href || card.title !== after[index]?.title);
  if (!valid(before) || !valid(after) || !changed) throw new Error("Video rotation validation failed.");
  console.log(JSON.stringify({ cardCount: before.length, changed, before, after }, null, 2));
} finally {
  await browser.close();
}
