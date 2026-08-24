import { beforeEach, describe, expect, it, vi } from "vitest";
import { contentSubmissionAttachments, contentSubmissionReviewHistory, contentSubmissions, mediaLinks, siteAnnouncements, siteEvents, users } from "../drizzle/schema";
import type { TrpcContext } from "./_core/context";

const state = vi.hoisted(() => ({ db: null as any, storagePut: vi.fn() }));
vi.mock("./db", () => ({ getDb: async () => state.db }));
vi.mock("./storage", () => ({ storagePut: state.storagePut }));

import { appRouter } from "./routers";

type Row = Record<string, any>;
let submissionRows: Row[];
let attachmentRows: Row[];
let eventRows: Row[];
let mediaRows: Row[];
let announcementRows: Row[];
let reviewHistoryRows: Row[];
let nextId: number;

function rowsFor(table: unknown) {
  if (table === contentSubmissions) return submissionRows;
  if (table === contentSubmissionAttachments) return attachmentRows;
  if (table === contentSubmissionReviewHistory) return reviewHistoryRows;
  if (table === siteEvents) return eventRows;
  if (table === mediaLinks) return mediaRows;
  if (table === siteAnnouncements) return announcementRows;
  if (table === users) return [{ id: 77, name: "Partner", email: "partner@example.com" }];
  return [];
}

function buildDb() {
  const select = vi.fn(() => ({
    from: (table: unknown) => ({
      where: () => table === users ? Promise.resolve(rowsFor(table)) : ({ limit: async () => rowsFor(table), orderBy: async () => rowsFor(table) }),
      orderBy: async () => rowsFor(table),
    }),
  }));
  const insert = vi.fn((table: unknown) => ({
    values: async (values: Row) => {
      const row = { id: nextId++, ...values, createdAt: new Date(), updatedAt: new Date() };
      rowsFor(table).push(row);
      return [{ insertId: row.id }];
    },
  }));
  const update = vi.fn((table: unknown) => ({
    set: (values: Row) => ({
      where: async () => {
        const first = rowsFor(table)[0];
        if (first) Object.assign(first, values, { updatedAt: new Date() });
        return [{ affectedRows: first ? 1 : 0 }];
      },
    }),
  }));
  return { select, insert, update };
}

function context(role: "user" | "admin"): TrpcContext {
  return {
    user: { id: role === "admin" ? 1 : 77, openId: `${role}-user`, name: role === "admin" ? "Admin" : "Partner", email: role === "admin" ? "admin@example.com" : "partner@example.com", loginMethod: "manus", role, createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

beforeEach(() => {
  submissionRows = [];
  attachmentRows = [];
  eventRows = [];
  mediaRows = [];
  announcementRows = [];
  reviewHistoryRows = [];
  nextId = 1;
  state.db = buildDb();
  state.storagePut.mockReset();
  state.storagePut.mockResolvedValue({ key: "face-to-love/submissions/test.png", url: "/manus-storage/face-to-love/submissions/test.png" });
});

describe("partner submission flow", () => {
  it("lets a partner submit material, lets an admin review it, and publishes an approved event", async () => {
    const partner = appRouter.createCaller(context("user"));
    const created = await partner.submissions.create({ category: "event", desiredAction: "add", targetArea: "events", sourceLanguage: "zh", title: "青年敬拜之夜", summary: "一場新的青年敬拜聚會", story: "邀請大家一同敬拜。", consent: true });
    expect(created.id).toBe(1);

    const uploaded = await partner.submissions.uploadAttachment({ submissionId: created.id, fileName: "poster.png", mimeType: "image/png", dataUrl: "data:image/png;base64,AA==" });
    expect(uploaded.url).toContain("/manus-storage/");
    expect(attachmentRows).toHaveLength(1);

    const admin = appRouter.createCaller(context("admin"));
    const queue = await admin.submissions.adminList();
    expect(queue).toHaveLength(1);
    expect(queue[0]?.attachments).toHaveLength(1);

    await admin.submissions.updateReview({ id: created.id, status: "approved", adminNote: "內容已確認，可建立活動。" });
    expect(reviewHistoryRows[0]).toMatchObject({ submissionId: created.id, status: "approved", reviewerName: "Admin" });
    await admin.submissions.restoreReview({ historyId: reviewHistoryRows[0].id });
    expect(submissionRows[0]).toMatchObject({ status: "reviewing" });
    expect(reviewHistoryRows[1]).toMatchObject({ status: "reviewing", note: expect.stringContaining("已同意") });
    await admin.submissions.updateReview({ id: created.id, status: "approved", adminNote: "再次確認後可建立活動。" });
    const pendingBeforePublish = await admin.submissions.pendingCount();
    expect(pendingBeforePublish.count).toBe(1);
    await admin.submissions.publishToSite({ id: created.id, target: "event" });
    expect(eventRows[0]).toMatchObject({ titleZh: "青年敬拜之夜", isPublished: 1 });

    const publicContent = await admin.content.public();
    expect(publicContent.events.some((event) => event.titleZh === "青年敬拜之夜")).toBe(true);
    expect(submissionRows[0]?.status).toBe("published");
    const history = await admin.submissions.adminHistory();
    expect(history.map((entry) => entry.status)).toEqual(expect.arrayContaining(["published", "approved", "reviewing"]));
  });

  it("records an explicit rejected decision for later history review", async () => {
    const partner = appRouter.createCaller(context("user"));
    const created = await partner.submissions.create({ category: "story", desiredAction: "idea", targetArea: "resources", sourceLanguage: "zh", title: "尚待確認的見證", consent: true });
    const admin = appRouter.createCaller(context("admin"));
    await admin.submissions.updateReview({ id: created.id, status: "rejected", adminNote: "目前不適合公開，謝謝你的分享。" });
    expect(reviewHistoryRows[0]).toMatchObject({ status: "rejected", note: "目前不適合公開，謝謝你的分享。" });
    await admin.submissions.restoreReview({ historyId: reviewHistoryRows[0].id });
    expect(submissionRows[0]).toMatchObject({ status: "reviewing" });
    expect(reviewHistoryRows[1]).toMatchObject({ status: "reviewing", note: expect.stringContaining("復原") });
  });
});
