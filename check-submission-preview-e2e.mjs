import { chromium } from "@playwright/test";

const baseUrl = process.env.SUBMISSION_PREVIEW_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true, executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
for (const viewport of [{ name: "desktop", width: 1280, height: 720 }, { name: "mobile", width: 375, height: 812 }]) {
  const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
  await page.route("**/api/trpc/**", async (route) => {
    const user = { id: 77, openId: "e2e-partner", name: "E2E Partner", email: "partner@example.com", loginMethod: "test", role: "user", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), lastSignedIn: new Date().toISOString() };
    const endpoint = new URL(route.request().url()).pathname.split("/").pop() || "";
    const response = endpoint.split(",").map((path) => ({ result: { data: { json: path === "auth.me" ? user : [] } } }));
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(response) });
  });
  await page.goto(`${baseUrl}/contribute`, { waitUntil: "networkidle" });
  await page.getByPlaceholder("例如：10 月敬拜之夜、最新單曲、想分享的見證").fill("預覽中的青年敬拜之夜");
  const story = page.locator("textarea").nth(1);
  await story.fill("讓我們一起敬拜");
  await story.evaluate((element) => { element.focus(); element.setSelectionRange(0, 3); });
  await page.getByRole("button", { name: "粗體文字" }).nth(1).click();
  await story.evaluate((element) => { const start = element.value.indexOf("一起"); element.focus(); element.setSelectionRange(start, start + 2); });
  await page.once("dialog", (dialog) => dialog.accept("https://facetolove.org"));
  await page.getByRole("button", { name: "插入連結" }).nth(1).click();
  await page.getByRole("button", { name: "先看預覽" }).click();
  await page.getByRole("dialog").waitFor();
  await page.getByRole("dialog").locator("strong").getByText("讓我們").waitFor();
  await page.getByRole("dialog").getByRole("link", { name: "一起" }).waitFor();
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  await page.screenshot({ path: `/home/ubuntu/submission-preview-${viewport.name}.png`, fullPage: true });
  await page.close();
}
await browser.close();
console.log("Submission rich text and preview interactions (desktop + mobile): PASS");
