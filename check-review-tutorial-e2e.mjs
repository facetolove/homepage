import { chromium } from "@playwright/test";

const baseUrl = process.env.REVIEW_TUTORIAL_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true, executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

await page.route("**/api/trpc/**", async (route) => {
  const url = route.request().url();
  const admin = { id: 1, openId: "e2e-admin", name: "E2E Admin", email: "e2e@example.com", loginMethod: "test", role: "admin", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), lastSignedIn: new Date().toISOString() };
  const response = url.includes("submissions.adminList")
    ? [{ result: { data: { json: [] } } }, { result: { data: { json: admin } } }]
    : [{ result: { data: { json: admin } } }];
  await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(response) });
});

await page.goto(`${baseUrl}/admin/submissions`, { waitUntil: "networkidle" });
await page.getByRole("dialog").waitFor();
const initialFocus = await page.evaluate(() => document.activeElement?.tagName);
if (!initialFocus || initialFocus === "BODY") throw new Error("教學視窗開啟後沒有可辨識的初始鍵盤焦點。");

await page.keyboard.press("Tab");
const tabFocus = await page.evaluate(() => document.activeElement?.tagName);
if (!tabFocus || tabFocus === "BODY") throw new Error("Tab 沒有在教學視窗中移動焦點。");

await page.keyboard.press("Escape");
await page.getByRole("dialog").waitFor({ state: "hidden" });
const savedPreference = await page.evaluate(() => localStorage.getItem("face-to-love-review-tutorial-v1"));
if (savedPreference !== "complete") throw new Error("關閉教學後沒有保存完成偏好。");

await page.getByRole("button", { name: "使用教學" }).click();
await page.getByRole("dialog").waitFor();
await page.getByRole("button", { name: "我明白了，開始審核" }).click();
await page.getByRole("dialog").waitFor({ state: "hidden" });

await page.screenshot({ path: "/home/ubuntu/review-tutorial-e2e.png", fullPage: true });
await browser.close();
console.log("Review tutorial keyboard and reopen flow: PASS");
