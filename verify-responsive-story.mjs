import { chromium } from "../node_modules/.pnpm/playwright@1.62.1/node_modules/playwright/index.mjs";
import { writeFile } from "node:fs/promises";

const executablePath = process.env.CHROME_BIN || "/usr/bin/chromium";
const target = "https://34.74.101.18.nip.io/who-we-are";
const outputs = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
];

const browser = await chromium.launch({ headless: true, executablePath, args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const results = [];

try {
  for (const viewport of outputs) {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height }, deviceScaleFactor: 1 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(target, { waitUntil: "domcontentloaded", timeout: 30_000 });
    await page.locator("#about").waitFor({ state: "visible", timeout: 15_000 });
    await page.waitForFunction(() => {
      const image = document.querySelector(".story-feature__mobile-image img");
      return Boolean(image && image.complete && image.naturalWidth > 0);
    }, undefined, { timeout: 20_000 });

    const story = page.locator("#story");
    const about = page.locator("#about");
    const team = page.locator("#team");
    const teamProfiles = page.locator(".team-profile");
    const evidence = {
      about: `/home/ubuntu/${viewport.name}-about-20260820.png`,
      story: `/home/ubuntu/${viewport.name}-story-20260820.png`,
      team: `/home/ubuntu/${viewport.name}-team-full-20260820.png`,
      teamProfiles: [],
    };
    await about.screenshot({ path: evidence.about });
    await story.scrollIntoViewIfNeeded();
    await story.screenshot({ path: evidence.story });
    for (let index = 0; index < await teamProfiles.count(); index += 1) {
      const profile = teamProfiles.nth(index);
      const stage = profile.locator(".team-profile__stage");
      const portrait = stage.locator("img");
      await stage.scrollIntoViewIfNeeded();
      await portrait.evaluate(async (image) => {
        if (!image.complete) await new Promise((resolve) => image.addEventListener("load", resolve, { once: true }));
        await image.decode().catch(() => undefined);
      });
      const profilePath = `/home/ubuntu/${viewport.name}-team-${index + 1}-20260820.png`;
      await profile.screenshot({ path: profilePath });
      evidence.teamProfiles.push(profilePath);
    }
    await team.screenshot({ path: evidence.team });
    const interactionResults = [];
    const sections = ["#about", "#story", "#team"];
    for (const selector of sections) {
      const buttons = page.locator(`${selector} button.longform-expand-toggle`);
      const count = await buttons.count();
      for (let index = 0; index < count; index += 1) {
        const button = buttons.nth(index);
        if (await button.getAttribute("aria-controls") === null) continue;
        await button.scrollIntoViewIfNeeded();
        const before = await button.getAttribute("aria-expanded");
        const controls = await button.getAttribute("aria-controls");
        const beforeBox = await button.boundingBox();
        const summaryGap = await page.evaluate((targetId) => {
          const copy = targetId ? document.getElementById(targetId) : null;
          const trigger = targetId ? document.querySelector(`[aria-controls="${targetId}"]`) : null;
          if (!copy || !trigger) return null;
          return trigger.getBoundingClientRect().top - copy.getBoundingClientRect().bottom;
        }, controls);
        await button.focus();
        const focusVisible = await page.evaluate(() => document.activeElement?.classList.contains("longform-expand-toggle") || false);
        await button.click();
        const afterExpand = await button.getAttribute("aria-expanded");
        const afterExpandBox = await button.boundingBox();
        await button.click();
        const afterCollapse = await button.getAttribute("aria-expanded");
        interactionResults.push({
          selector,
          index,
          before,
          afterExpand,
          afterCollapse,
          focusVisible,
          immediatelyAfterSummary: typeof summaryGap === "number" && summaryGap >= 0 && summaryGap <= 48,
          remainsNearViewportAfterExpand: Boolean(beforeBox && afterExpandBox && Math.abs(afterExpandBox.y - beforeBox.y) < 24),
        });
      }
    }
    const layout = await page.evaluate(() => {
      const image = document.querySelector(".story-feature__mobile-image");
      const content = document.querySelector(".story-feature__content");
      const imageRect = image?.getBoundingClientRect();
      const contentRect = content?.getBoundingClientRect();
      return {
        mobileImageDisplay: image ? getComputedStyle(image).display : null,
        textBeginsAfterImage: Boolean(imageRect && contentRect && contentRect.top >= imageRect.bottom),
        portraits: Array.from(document.querySelectorAll(".team-profile__portrait")).map((portrait) => ({ src: portrait.getAttribute("src"), complete: portrait.complete, naturalWidth: portrait.naturalWidth })),
      };
    });

    results.push({ viewport: viewport.name, evidence, interactions: interactionResults, ...layout });
    await page.close();
  }
} finally {
  await browser.close();
}

console.log(JSON.stringify(results, null, 2));
await writeFile("/home/ubuntu/face-to-love-independent/docs/responsive-interaction-results-2026-08-20.json", `${JSON.stringify(results, null, 2)}\n`);
