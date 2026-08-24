import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const baseUrl = process.env.STAGING_URL || "https://3001-i2gxsm8uydb4rlufn9ne2-48af3c8f.sg1.manus.computer";
const outputDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "staging-verification");
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_BIN || "/usr/bin/chromium", args: ["--no-sandbox"] });

try {
  await mkdir(outputDir, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  await page.goto(`${baseUrl}/news`, { waitUntil: "domcontentloaded", timeout: 60_000 });
  await page.waitForTimeout(1200);

  const select = page.locator("select").first();
  const options = await select.locator("option").evaluateAll((items) => items.map((item) => ({ value: item.value, text: item.textContent?.trim() || "" })));
  const target = options.find((option) => option.value !== "all" && option.value !== "");
  if (!target) throw new Error("沒有可供驗證的新聞分類選項");

  await select.selectOption(target.value);
  await page.waitForTimeout(350);
  const selectedValue = await select.inputValue();
  const cardTitle = await page.locator("h2").first().textContent();
  await page.screenshot({ path: path.join(outputDir, "news-mobile-category-selected.png"), fullPage: true });
  const report = { viewport: "390x844", options, selectedValue, selectedLabel: target.text, cardTitle: cardTitle?.trim() || "", passed: selectedValue === target.value && Boolean(cardTitle?.trim()) };
  await writeFile(path.join(outputDir, "news-mobile-category-report.json"), `${JSON.stringify(report, null, 2)}\n`);
  if (!report.passed) throw new Error("分類切換後未保留消息卡片");
  console.log(JSON.stringify(report));
  await page.close();
} finally {
  await browser.close();
}
