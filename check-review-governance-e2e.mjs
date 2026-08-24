import { chromium } from "@playwright/test";

const baseUrl = process.env.REVIEW_GOVERNANCE_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true, executablePath: "/usr/bin/chromium", args: ["--no-sandbox"] });
const admin = { id: 1, openId: "e2e-admin", name: "E2E Admin", email: "admin@example.com", loginMethod: "test", role: "admin", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), lastSignedIn: new Date().toISOString() };
const submission = { id: 2, submittedBy: 77, submitterName: "E2E Partner", contactEmail: "partner@example.com", category: "event", desiredAction: "add", targetArea: "events", sourceLanguage: "zh", title: "青年敬拜之夜", summary: "一場青年敬拜聚會", story: "邀請大家一同敬拜。", referenceUrl: null, status: "submitted", adminNote: null, attachments: [], submitter: { id: 77, name: "E2E Partner", email: "partner@example.com" } };
const history = { id: 101, submissionId: 2, status: "rejected", note: "資料尚待完善，請補上公開授權。", reviewedBy: 1, reviewerName: "E2E Admin", createdAt: new Date().toISOString(), submission: { ...submission, status: "rejected" } };

for (const viewport of [{ name: "desktop", width: 1280, height: 720 }, { name: "mobile", width: 375, height: 812 }]) {
  const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
  await page.addInitScript(() => localStorage.setItem("face-to-love-review-tutorial-v1", "complete"));
  await page.route("**/api/trpc/**", async (route) => {
    const endpoint = new URL(route.request().url()).pathname.split("/").pop() || "";
    const response = endpoint.split(",").map((path) => {
      const data = path === "auth.me" ? admin : path === "submissions.adminList" ? [submission] : path === "submissions.adminHistory" ? [history] : path === "submissions.pendingCount" ? { count: 1 } : path === "submissions.restoreReview" ? { success: true, submissionId: 2 } : [];
      return { result: { data: { json: data } } };
    });
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(response) });
  });
  await page.goto(`${baseUrl}/admin/submissions`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /待審核\s*1/ }).waitFor();
  await page.getByPlaceholder("搜尋標題、摘要或故事").fill("青年");
  await page.locator('select[aria-label="類型"]').selectOption("event");
  await page.locator('select[aria-label="狀態"]').selectOption("submitted");
  await page.locator('select[aria-label="目標頁面"]').selectOption("events");
  await page.getByText("青年敬拜之夜").waitFor();
  await page.getByRole("button", { name: /審核歷史/ }).click();
  await page.getByRole("button", { name: "清除篩選" }).click();
  await page.getByText("資料尚待完善，請補上公開授權。").waitFor();
  await page.getByRole("button", { name: "復原為待審核並重新編輯" }).click();
  await page.getByText("決策已復原為待審核").waitFor();
  await page.screenshot({ path: `/home/ubuntu/review-governance-${viewport.name}.png`, fullPage: true });
  await page.close();
}
await browser.close();
console.log("Review queue count, filters, history, and restore interactions (desktop + mobile): PASS");
