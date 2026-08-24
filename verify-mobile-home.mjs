import { chromium } from "../node_modules/.pnpm/playwright@1.62.1/node_modules/playwright/index.mjs";

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_BIN || "/usr/bin/chromium",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  await page.goto("https://34.74.101.18.nip.io/", { waitUntil: "domcontentloaded", timeout: 30_000 });
  const heroImage = page.locator(".home-mobile-hero img");
  await heroImage.waitFor({ state: "visible", timeout: 15_000 });
  await heroImage.evaluate(async (image) => {
    if (!image.complete) await new Promise((resolve) => image.addEventListener("load", resolve, { once: true }));
    await image.decode().catch(() => undefined);
  });
  await page.locator(".home-mobile-hero").screenshot({ path: "/home/ubuntu/mobile-home-hero-20260820.png" });
  const result = await heroImage.evaluate((image) => {
    const styles = getComputedStyle(image);
    const figure = image.parentElement?.getBoundingClientRect();
    return {
      naturalWidth: image.naturalWidth,
      naturalHeight: image.naturalHeight,
      renderedHeight: image.getBoundingClientRect().height,
      figureHeight: figure?.height ?? 0,
      objectFit: styles.objectFit,
    };
  });
  console.log(JSON.stringify(result, null, 2));
} finally {
  await browser.close();
}
