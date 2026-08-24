import { chromium } from "../node_modules/.pnpm/playwright@1.62.1/node_modules/playwright/index.mjs";

const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.CHROME_BIN || "/usr/bin/chromium",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("https://34.74.101.18.nip.io/?theme=night", { waitUntil: "domcontentloaded", timeout: 30_000 });
  await page.locator(".night-meteor").waitFor({ state: "visible", timeout: 5_000 });
  await page.waitForTimeout(800);
  await page.screenshot({ path: "/home/ubuntu/night-meteor-direction-20260820.png" });
  const trails = await page.locator(".meteor-trail").evaluateAll((elements) => elements.map((element) => {
    const styles = getComputedStyle(element);
    const head = getComputedStyle(element, "::after");
    return { gradient: styles.backgroundImage, transformOrigin: styles.transformOrigin, headLeft: head.left, headRight: head.right };
  }));
  console.log(JSON.stringify(trails, null, 2));
} finally {
  await browser.close();
}
