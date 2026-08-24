import { desc, eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { mediaLinks, siteAnnouncements, siteAssets, siteEvents, sitePageConfigurations, sitePageSections, siteSettings, storyArchiveEntries, users } from "../../drizzle/schema";
import { getDb } from "../db";
import { storagePut } from "../storage";
import { adminProcedure, publicProcedure, router } from "../_core/trpc";

const localizedInput = z.object({ zh: z.string().min(1).max(255), en: z.string().max(255).optional(), ja: z.string().max(255).optional() });
const optionalLongText = z.string().max(10_000).optional();

async function requireDb() {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "資料庫目前無法連線，請稍後再試。" });
  return db;
}

const eventInput = z.object({
  id: z.number().int().positive().optional(),
  title: localizedInput,
  description: z.object({ zh: optionalLongText, en: optionalLongText, ja: optionalLongText }).optional(),
  externalUrl: z.string().url().max(1024).optional().or(z.literal("")),
  imageUrl: z.string().max(1024).optional().or(z.literal("")),
  eventAt: z.number().int().positive().optional(),
  isPublished: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(10_000).default(0),
});

const mediaInput = z.object({
  id: z.number().int().positive().optional(),
  label: localizedInput,
  category: z.enum(["music", "video"]),
  url: z.string().url().max(1024),
  isPublished: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(10_000).default(0),
});

const announcementInput = z.object({
  id: z.number().int().positive().optional(),
  title: localizedInput,
  body: z.object({ zh: optionalLongText, en: optionalLongText, ja: optionalLongText }).optional(),
  actionUrl: z.string().url().max(1024).optional().or(z.literal("")),
  isActive: z.boolean().default(true),
  startsAt: z.number().int().positive().optional(),
  endsAt: z.number().int().positive().optional(),
});

const storyArchiveInput = z.object({
  id: z.number().int().positive().optional(),
  category: z.enum(["worship_photo", "lyric_score", "testimony", "cross_cultural"]),
  title: z.object({ zh: z.string().trim().min(1).max(255), en: z.string().trim().max(255).optional() }),
  body: z.object({ zh: optionalLongText, en: optionalLongText }).optional(),
  imageUrl: z.string().url().max(1024).optional().or(z.literal("")),
  assetId: z.number().int().positive().optional(),
  sourceCredit: z.object({ zh: z.string().trim().max(255).optional(), en: z.string().trim().max(255).optional() }).optional(),
  placement: z.enum(["resources", "home", "both"]).default("resources"),
  isPublished: z.boolean().default(false),
  isFeatured: z.boolean().default(false),
  sortOrder: z.number().int().min(0).max(10_000).default(0),
});

const pageSlugInput = z.enum(["home", "who-we-are", "what-we-do", "resources", "news", "support", "contact"]);
const pageConfigurationInput = z.object({
  slug: pageSlugInput,
  isEnabled: z.boolean().default(true),
  showInNavigation: z.boolean().default(true),
  navOrder: z.number().int().min(0).max(100).default(0),
});
const pageSectionInput = z.object({
  id: z.number().int().positive().optional(),
  pageSlug: pageSlugInput,
  sectionKey: z.string().trim().min(1).max(80),
  title: localizedInput,
  body: z.object({ zh: optionalLongText, en: optionalLongText }).optional(),
  imageUrl: z.string().url().max(1024).optional().or(z.literal("")),
  actionLabel: z.object({ zh: z.string().max(120).optional(), en: z.string().max(120).optional() }).optional(),
  actionUrl: z.string().url().max(1024).optional().or(z.literal("")),
  isEnabled: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(10_000).default(0),
});
const siteSettingInput = z.object({
  settingKey: z.enum(["showJapanese"]),
  settingValue: z.boolean(),
});

export const siteContentRouter = router({
  public: publicProcedure.query(async () => {
    const db = await requireDb();
    const [events, media, announcements, assets, storyArchive, pageConfigurations, pageSections, settings] = await Promise.all([
      db.select().from(siteEvents).where(eq(siteEvents.isPublished, 1)).orderBy(desc(siteEvents.eventAt), desc(siteEvents.id)),
      db.select().from(mediaLinks).where(eq(mediaLinks.isPublished, 1)).orderBy(mediaLinks.sortOrder, desc(mediaLinks.id)),
      db.select().from(siteAnnouncements).where(eq(siteAnnouncements.isActive, 1)).orderBy(desc(siteAnnouncements.createdAt)),
      db.select().from(siteAssets).where(eq(siteAssets.isPublished, 1)).orderBy(siteAssets.galleryGroup, siteAssets.sortOrder, desc(siteAssets.id)),
      db.select().from(storyArchiveEntries).where(eq(storyArchiveEntries.isPublished, 1)).orderBy(storyArchiveEntries.sortOrder, desc(storyArchiveEntries.updatedAt)),
      db.select().from(sitePageConfigurations).orderBy(sitePageConfigurations.navOrder, sitePageConfigurations.slug),
      db.select().from(sitePageSections).where(eq(sitePageSections.isEnabled, 1)).orderBy(sitePageSections.pageSlug, sitePageSections.sortOrder, sitePageSections.id),
      db.select().from(siteSettings).orderBy(siteSettings.settingKey),
    ]);
    return { events, media, announcements, assets, storyArchive, pageConfigurations, pageSections, settings };
  }),
  adminDashboard: adminProcedure.query(async () => {
    const db = await requireDb();
    const [events, media, announcements, assets, storyArchive, members, pageConfigurations, pageSections, settings] = await Promise.all([
      db.select().from(siteEvents).orderBy(desc(siteEvents.updatedAt)),
      db.select().from(mediaLinks).orderBy(mediaLinks.sortOrder, desc(mediaLinks.updatedAt)),
      db.select().from(siteAnnouncements).orderBy(desc(siteAnnouncements.updatedAt)),
      db.select().from(siteAssets).orderBy(desc(siteAssets.createdAt)),
      db.select().from(storyArchiveEntries).orderBy(storyArchiveEntries.sortOrder, desc(storyArchiveEntries.updatedAt)),
      db.select({ id: users.id, name: users.name, email: users.email, role: users.role, lastSignedIn: users.lastSignedIn }).from(users).orderBy(desc(users.lastSignedIn)),
      db.select().from(sitePageConfigurations).orderBy(sitePageConfigurations.navOrder, sitePageConfigurations.slug),
      db.select().from(sitePageSections).orderBy(sitePageSections.pageSlug, sitePageSections.sortOrder, desc(sitePageSections.updatedAt)),
      db.select().from(siteSettings).orderBy(siteSettings.settingKey),
    ]);
    return { events, media, announcements, assets, storyArchive, members, pageConfigurations, pageSections, settings };
  }),
  upsertEvent: adminProcedure.input(eventInput).mutation(async ({ input }) => {
    const db = await requireDb();
    const values = { titleZh: input.title.zh, titleEn: input.title.en || null, titleJa: input.title.ja || null, descriptionZh: input.description?.zh || null, descriptionEn: input.description?.en || null, descriptionJa: input.description?.ja || null, externalUrl: input.externalUrl || null, imageUrl: input.imageUrl || null, eventAt: input.eventAt ? new Date(input.eventAt) : null, isPublished: input.isPublished ? 1 : 0, sortOrder: input.sortOrder };
    if (input.id) { await db.update(siteEvents).set(values).where(eq(siteEvents.id, input.id)); return { id: input.id }; }
    const result = await db.insert(siteEvents).values(values);
    return { id: Number(result[0].insertId) };
  }),
  deleteEvent: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input }) => { const db = await requireDb(); await db.delete(siteEvents).where(eq(siteEvents.id, input.id)); return { success: true }; }),
  upsertMedia: adminProcedure.input(mediaInput).mutation(async ({ input }) => {
    const db = await requireDb();
    const values = { label: input.label.zh, labelEn: input.label.en || null, labelJa: input.label.ja || null, category: input.category, url: input.url, isPublished: input.isPublished ? 1 : 0, sortOrder: input.sortOrder };
    if (input.id) { await db.update(mediaLinks).set(values).where(eq(mediaLinks.id, input.id)); return { id: input.id }; }
    const result = await db.insert(mediaLinks).values(values);
    return { id: Number(result[0].insertId) };
  }),
  deleteMedia: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input }) => { const db = await requireDb(); await db.delete(mediaLinks).where(eq(mediaLinks.id, input.id)); return { success: true }; }),
  upsertAnnouncement: adminProcedure.input(announcementInput).mutation(async ({ input }) => {
    const db = await requireDb();
    const values = { titleZh: input.title.zh, titleEn: input.title.en || null, titleJa: input.title.ja || null, bodyZh: input.body?.zh || null, bodyEn: input.body?.en || null, bodyJa: input.body?.ja || null, actionUrl: input.actionUrl || null, isActive: input.isActive ? 1 : 0, startsAt: input.startsAt ? new Date(input.startsAt) : null, endsAt: input.endsAt ? new Date(input.endsAt) : null };
    if (input.id) { await db.update(siteAnnouncements).set(values).where(eq(siteAnnouncements.id, input.id)); return { id: input.id }; }
    const result = await db.insert(siteAnnouncements).values(values);
    return { id: Number(result[0].insertId) };
  }),
  upsertStoryArchive: adminProcedure.input(storyArchiveInput).mutation(async ({ ctx, input }) => {
    if (input.isFeatured && !input.isPublished) throw new TRPCError({ code: "BAD_REQUEST", message: "首頁精選需先設定為已發布。" });
    const db = await requireDb();
    if (input.isFeatured) await db.update(storyArchiveEntries).set({ isFeatured: 0 }).where(eq(storyArchiveEntries.isFeatured, 1));
    const values = {
      category: input.category,
      titleZh: input.title.zh,
      titleEn: input.title.en || null,
      bodyZh: input.body?.zh || null,
      bodyEn: input.body?.en || null,
      imageUrl: input.imageUrl || null,
      assetId: input.assetId || null,
      sourceCreditZh: input.sourceCredit?.zh || null,
      sourceCreditEn: input.sourceCredit?.en || null,
      placement: input.placement,
      isPublished: input.isPublished ? 1 : 0,
      isFeatured: input.isFeatured ? 1 : 0,
      sortOrder: input.sortOrder,
      updatedBy: ctx.user.id,
    };
    if (input.id) {
      await db.update(storyArchiveEntries).set(values).where(eq(storyArchiveEntries.id, input.id));
      return { id: input.id };
    }
    const result = await db.insert(storyArchiveEntries).values({ ...values, createdBy: ctx.user.id });
    return { id: Number(result[0].insertId) };
  }),
  deleteStoryArchive: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input }) => {
    const db = await requireDb();
    await db.delete(storyArchiveEntries).where(eq(storyArchiveEntries.id, input.id));
    return { success: true };
  }),
  upsertPageConfiguration: adminProcedure.input(pageConfigurationInput).mutation(async ({ ctx, input }) => {
    const db = await requireDb();
    const values = { isEnabled: input.isEnabled ? 1 : 0, showInNavigation: input.showInNavigation ? 1 : 0, navOrder: input.navOrder, updatedBy: ctx.user.id };
    const existing = await db.select({ id: sitePageConfigurations.id }).from(sitePageConfigurations).where(eq(sitePageConfigurations.slug, input.slug)).limit(1);
    if (existing[0]) {
      await db.update(sitePageConfigurations).set(values).where(eq(sitePageConfigurations.id, existing[0].id));
      return { id: existing[0].id };
    }
    const result = await db.insert(sitePageConfigurations).values({ slug: input.slug, ...values });
    return { id: Number(result[0].insertId) };
  }),
  upsertPageSection: adminProcedure.input(pageSectionInput).mutation(async ({ ctx, input }) => {
    const db = await requireDb();
    const values = {
      pageSlug: input.pageSlug,
      sectionKey: input.sectionKey,
      titleZh: input.title.zh,
      titleEn: input.title.en || null,
      bodyZh: input.body?.zh || null,
      bodyEn: input.body?.en || null,
      imageUrl: input.imageUrl || null,
      actionLabelZh: input.actionLabel?.zh || null,
      actionLabelEn: input.actionLabel?.en || null,
      actionUrl: input.actionUrl || null,
      isEnabled: input.isEnabled ? 1 : 0,
      sortOrder: input.sortOrder,
      updatedBy: ctx.user.id,
    };
    if (input.id) {
      await db.update(sitePageSections).set(values).where(eq(sitePageSections.id, input.id));
      return { id: input.id };
    }
    const result = await db.insert(sitePageSections).values(values);
    return { id: Number(result[0].insertId) };
  }),
  deletePageSection: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input }) => {
    const db = await requireDb();
    await db.delete(sitePageSections).where(eq(sitePageSections.id, input.id));
    return { success: true };
  }),
  upsertSiteSetting: adminProcedure.input(siteSettingInput).mutation(async ({ ctx, input }) => {
    const db = await requireDb();
    const existing = await db.select({ id: siteSettings.id }).from(siteSettings).where(eq(siteSettings.settingKey, input.settingKey)).limit(1);
    const values = { settingValue: input.settingValue ? "true" : "false", updatedBy: ctx.user.id };
    if (existing[0]) {
      await db.update(siteSettings).set(values).where(eq(siteSettings.id, existing[0].id));
      return { id: existing[0].id };
    }
    const result = await db.insert(siteSettings).values({ settingKey: input.settingKey, ...values });
    return { id: Number(result[0].insertId) };
  }),
  updateAssetGallery: adminProcedure.input(z.object({
    id: z.number().int().positive(),
    isPublished: z.boolean(),
    galleryGroup: z.string().trim().max(120).optional().or(z.literal("")),
    sortOrder: z.number().int().min(0).max(10_000).default(0),
  })).mutation(async ({ input }) => {
    const db = await requireDb();
    await db.update(siteAssets).set({ isPublished: input.isPublished ? 1 : 0, galleryGroup: input.galleryGroup || null, sortOrder: input.sortOrder }).where(eq(siteAssets.id, input.id));
    return { success: true };
  }),
  uploadAsset: adminProcedure.input(z.object({ fileName: z.string().min(1).max(255), mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]), dataUrl: z.string().max(7_000_000), altText: z.string().max(255).optional() })).mutation(async ({ ctx, input }) => {
    const matched = input.dataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
    if (!matched || matched[1] !== input.mimeType) throw new TRPCError({ code: "BAD_REQUEST", message: "請上傳 JPEG、PNG 或 WebP 圖片。" });
    const bytes = Buffer.from(matched[2], "base64");
    if (bytes.byteLength > 5 * 1024 * 1024) throw new TRPCError({ code: "PAYLOAD_TOO_LARGE", message: "圖片請小於 5 MB。" });
    const safeName = input.fileName.replace(/[^a-zA-Z0-9._-]/g, "-");
    const stored = await storagePut(`face-to-love/${ctx.user.id}/${Date.now()}-${safeName}`, bytes, input.mimeType);
    const db = await requireDb();
    const result = await db.insert(siteAssets).values({ fileName: input.fileName, mimeType: input.mimeType, storageKey: stored.key, url: stored.url, altText: input.altText || null, uploadedBy: ctx.user.id });
    return { id: Number(result[0].insertId), url: stored.url };
  }),
  setMemberRole: adminProcedure.input(z.object({ userId: z.number().int().positive(), role: z.enum(["user", "admin"]) })).mutation(async ({ ctx, input }) => {
    if (input.userId === ctx.user.id && input.role !== "admin") throw new TRPCError({ code: "BAD_REQUEST", message: "不可移除自己目前的管理員權限。" });
    const db = await requireDb();
    const target = await db.select({ id: users.id, role: users.role, name: users.name, email: users.email }).from(users).where(eq(users.id, input.userId)).limit(1);
    if (!target[0]) throw new TRPCError({ code: "NOT_FOUND", message: "找不到要更新的成員。" });
    if (target[0].role === "admin" && input.role === "user") {
      const admins = await db.select({ id: users.id }).from(users).where(eq(users.role, "admin"));
      if (admins.length <= 1) throw new TRPCError({ code: "BAD_REQUEST", message: "至少需要保留一位管理員，無法撤銷最後一位管理員的權限。" });
    }
    await db.update(users).set({ role: input.role }).where(eq(users.id, input.userId));
    return { success: true, role: input.role, memberName: target[0].name || target[0].email || "成員" };
  }),
});
