import { and, desc, eq, inArray } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { contentSubmissionAttachments, contentSubmissionReviewHistory, contentSubmissions, mediaLinks, siteAnnouncements, siteEvents, users } from "../../drizzle/schema";
import { getDb } from "../db";
import { storagePut } from "../storage";
import { adminProcedure, protectedProcedure, router } from "../_core/trpc";

const category = z.enum(["event", "music", "video", "story", "photo", "update", "other"]);
const desiredAction = z.enum(["add", "replace", "revise", "idea"]);
const targetArea = z.enum(["home", "about", "whatWeDo", "resources", "news", "events", "contact", "unsure"]);
const status = z.enum(["submitted", "reviewing", "returned", "approved", "rejected", "published"]);
const acceptedMimeType = z.enum(["image/jpeg", "image/png", "image/webp", "application/pdf", "text/plain"]);

async function requireDb() {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "資料庫目前無法連線，請稍後再試。" });
  return db;
}

const submissionInput = z.object({
  category,
  desiredAction,
  targetArea,
  sourceLanguage: z.enum(["zh", "en", "ja"]).default("zh"),
  title: z.string().trim().min(2).max(255),
  summary: z.string().trim().max(500).optional(),
  story: z.string().trim().max(10_000).optional(),
  referenceUrl: z.string().url().max(1024).optional().or(z.literal("")),
  contactEmail: z.string().email().max(320).optional().or(z.literal("")),
  consent: z.literal(true),
});

function safeFileName(fileName: string) {
  return fileName.replace(/[^a-zA-Z0-9._-]/g, "-").replace(/-+/g, "-");
}

async function getSubmission(db: Awaited<ReturnType<typeof requireDb>>, submissionId: number) {
  const result = await db.select().from(contentSubmissions).where(eq(contentSubmissions.id, submissionId)).limit(1);
  if (!result[0]) throw new TRPCError({ code: "NOT_FOUND", message: "找不到這份提交資料。" });
  return result[0];
}

async function attachFiles<T extends { id: number }>(db: Awaited<ReturnType<typeof requireDb>>, submissions: T[]) {
  if (!submissions.length) return submissions.map((submission) => ({ ...submission, attachments: [] }));
  const attachments = await db.select().from(contentSubmissionAttachments).where(inArray(contentSubmissionAttachments.submissionId, submissions.map((submission) => submission.id))).orderBy(desc(contentSubmissionAttachments.createdAt));
  const grouped = new Map<number, typeof attachments>();
  attachments.forEach((attachment) => grouped.set(attachment.submissionId, [...(grouped.get(attachment.submissionId) || []), attachment]));
  return submissions.map((submission) => ({ ...submission, attachments: grouped.get(submission.id) || [] }));
}

async function recordReviewHistory(db: Awaited<ReturnType<typeof requireDb>>, submissionId: number, statusValue: z.infer<typeof status>, note: string | null | undefined, reviewer: { id: number; name?: string | null }) {
  await db.insert(contentSubmissionReviewHistory).values({ submissionId, status: statusValue, note: note || null, reviewedBy: reviewer.id, reviewerName: reviewer.name || null });
}

export const contentSubmissionRouter = router({
  create: protectedProcedure.input(submissionInput).mutation(async ({ ctx, input }) => {
    const db = await requireDb();
    const result = await db.insert(contentSubmissions).values({
      submittedBy: ctx.user.id,
      submitterName: ctx.user.name || null,
      contactEmail: input.contactEmail || ctx.user.email || null,
      category: input.category,
      desiredAction: input.desiredAction,
      targetArea: input.targetArea,
      sourceLanguage: input.sourceLanguage,
      title: input.title,
      summary: input.summary || null,
      story: input.story || null,
      referenceUrl: input.referenceUrl || null,
      status: "submitted",
    });
    return { id: Number(result[0].insertId) };
  }),
  uploadAttachment: protectedProcedure.input(z.object({ submissionId: z.number().int().positive(), fileName: z.string().min(1).max(255), mimeType: acceptedMimeType, dataUrl: z.string().min(1).max(9_000_000) })).mutation(async ({ ctx, input }) => {
    const db = await requireDb();
    const submission = await getSubmission(db, input.submissionId);
    if (submission.submittedBy !== ctx.user.id) throw new TRPCError({ code: "FORBIDDEN", message: "你只能上傳自己的提交素材。" });
    if (submission.status === "published") throw new TRPCError({ code: "BAD_REQUEST", message: "已發布的提交資料不能再加入附件。" });
    const matched = input.dataUrl.match(/^data:([a-z]+\/[a-z0-9+.-]+);base64,([A-Za-z0-9+/=]+)$/i);
    if (!matched || matched[1] !== input.mimeType) throw new TRPCError({ code: "BAD_REQUEST", message: "附件格式與資料內容不符。" });
    const bytes = Buffer.from(matched[2], "base64");
    if (bytes.byteLength > 6 * 1024 * 1024) throw new TRPCError({ code: "PAYLOAD_TOO_LARGE", message: "單一附件請小於 6 MB。" });
    const stored = await storagePut(`face-to-love/submissions/${ctx.user.id}/${input.submissionId}-${safeFileName(input.fileName)}`, bytes, input.mimeType);
    const result = await db.insert(contentSubmissionAttachments).values({ submissionId: input.submissionId, fileName: input.fileName, mimeType: input.mimeType, storageKey: stored.key, url: stored.url, sizeBytes: bytes.byteLength });
    return { id: Number(result[0].insertId), url: stored.url };
  }),
  mine: protectedProcedure.query(async ({ ctx }) => {
    const db = await requireDb();
    const submissions = await db.select().from(contentSubmissions).where(eq(contentSubmissions.submittedBy, ctx.user.id)).orderBy(desc(contentSubmissions.updatedAt));
    return attachFiles(db, submissions);
  }),
  adminList: adminProcedure.query(async () => {
    const db = await requireDb();
    const submissions = await db.select().from(contentSubmissions).orderBy(desc(contentSubmissions.updatedAt));
    const enriched = await attachFiles(db, submissions);
    const submitterIds = Array.from(new Set(submissions.map((submission) => submission.submittedBy)));
    const members = submitterIds.length ? await db.select({ id: users.id, name: users.name, email: users.email }).from(users).where(inArray(users.id, submitterIds)) : [];
    const memberById = new Map(members.map((member) => [member.id, member]));
    return enriched.map((submission) => ({ ...submission, submitter: memberById.get(submission.submittedBy) || null }));
  }),
  adminHistory: adminProcedure.query(async () => {
    const db = await requireDb();
    const history = await db.select().from(contentSubmissionReviewHistory).orderBy(desc(contentSubmissionReviewHistory.createdAt));
    const submissionIds = Array.from(new Set(history.map((entry) => entry.submissionId)));
    const submissions = submissionIds.length ? await db.select().from(contentSubmissions).where(inArray(contentSubmissions.id, submissionIds)).orderBy(desc(contentSubmissions.updatedAt)) : [];
    const submissionById = new Map(submissions.map((submission) => [submission.id, submission]));
    return history.map((entry) => ({ ...entry, submission: submissionById.get(entry.submissionId) || null }));
  }),
  pendingCount: adminProcedure.query(async () => {
    const db = await requireDb();
    const submissions = await db.select().from(contentSubmissions).orderBy(desc(contentSubmissions.updatedAt));
    return { count: submissions.filter((submission) => ["submitted", "reviewing", "returned", "approved"].includes(submission.status)).length };
  }),
  updateReview: adminProcedure.input(z.object({ id: z.number().int().positive(), status, adminNote: z.string().trim().max(5_000).optional() })).mutation(async ({ ctx, input }) => {
    const db = await requireDb();
    await getSubmission(db, input.id);
    await db.update(contentSubmissions).set({ status: input.status, adminNote: input.adminNote || null, reviewedBy: ctx.user.id, reviewedAt: new Date() }).where(eq(contentSubmissions.id, input.id));
    await recordReviewHistory(db, input.id, input.status, input.adminNote, ctx.user);
    return { success: true };
  }),
  restoreReview: adminProcedure.input(z.object({ historyId: z.number().int().positive() })).mutation(async ({ ctx, input }) => {
    const db = await requireDb();
    const entries = await db.select().from(contentSubmissionReviewHistory).where(eq(contentSubmissionReviewHistory.id, input.historyId)).limit(1);
    const entry = entries[0];
    if (!entry) throw new TRPCError({ code: "NOT_FOUND", message: "找不到這筆審核歷史。" });
    if (entry.status !== "approved" && entry.status !== "rejected") throw new TRPCError({ code: "BAD_REQUEST", message: "只有已同意或未同意的決策可復原為待審核；已發布內容請先在內容管理中確認公開頁處理方式。" });
    await getSubmission(db, entry.submissionId);
    const note = `由審核歷史復原（原決策：${entry.status === "approved" ? "已同意" : "未同意"}）。${entry.note ? ` 原備註：${entry.note}` : ""}`;
    await db.update(contentSubmissions).set({ status: "reviewing", adminNote: note, reviewedBy: ctx.user.id, reviewedAt: new Date() }).where(eq(contentSubmissions.id, entry.submissionId));
    await recordReviewHistory(db, entry.submissionId, "reviewing", note, ctx.user);
    return { success: true, submissionId: entry.submissionId };
  }),
  publishToSite: adminProcedure.input(z.object({ id: z.number().int().positive(), target: z.enum(["event", "media", "announcement"]) })).mutation(async ({ ctx, input }) => {
    const db = await requireDb();
    const submission = await getSubmission(db, input.id);
    if (input.target === "event") {
      await db.insert(siteEvents).values({ titleZh: submission.title, descriptionZh: submission.story || submission.summary || null, externalUrl: submission.referenceUrl || null, isPublished: 1, sortOrder: 0 });
    } else if (input.target === "announcement") {
      await db.insert(siteAnnouncements).values({ titleZh: submission.title, bodyZh: submission.story || submission.summary || null, actionUrl: submission.referenceUrl || null, isActive: 1 });
    } else {
      if (!submission.referenceUrl) throw new TRPCError({ code: "BAD_REQUEST", message: "影音公開前，請先請夥伴提供平台連結。" });
      const mediaCategory = submission.category === "video" ? "video" : "music";
      await db.insert(mediaLinks).values({ label: submission.title, category: mediaCategory, url: submission.referenceUrl, isPublished: 1, sortOrder: 0 });
    }
    await db.update(contentSubmissions).set({ status: "published", reviewedBy: ctx.user.id, reviewedAt: new Date(), adminNote: "已轉入公開網站內容。" }).where(and(eq(contentSubmissions.id, input.id), eq(contentSubmissions.status, submission.status)));
    await recordReviewHistory(db, input.id, "published", "已轉入公開網站內容。", ctx.user);
    return { success: true };
  }),
});
