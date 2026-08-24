import { desc, eq } from "drizzle-orm";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { contactBookings, contactBookingSettings } from "../../drizzle/schema";
import { getDb } from "../db";
import { adminProcedure, publicProcedure, router } from "../_core/trpc";

const defaultSettings = {
  formTitleZh: "預約",
  formTitleEn: "Booking",
  formDescriptionZh: "留下聯絡方式，我們會在合適的時間回覆您。",
  formDescriptionEn: "Leave your contact details and our team will reply when appropriate.",
  firstNameLabelZh: "姓氏",
  firstNameLabelEn: "Last name",
  lastNameLabelZh: "教會／所屬單位",
  lastNameLabelEn: "Church / Affiliation",
  emailLabelZh: "Email",
  emailLabelEn: "Email",
  phoneLabelZh: "電話（選填）",
  phoneLabelEn: "Phone (optional)",
  messageLabelZh: "合作內容與需求",
  messageLabelEn: "Collaboration details & needs",
  messagePlaceholderZh: "請告訴我們您想合作的內容與需求。",
  messagePlaceholderEn: "Please tell us about your collaboration details and needs.",
  privacyZh: "送出即表示您同意 Face to Love 僅為回覆本次聯絡而保存這些資料；您可隨時要求刪除。",
  privacyEn: "By sending, you agree that Face to Love may keep these details only to respond to this enquiry. You may request deletion at any time.",
  submitLabelZh: "送出預約資料",
  submitLabelEn: "Send booking request",
  successZh: "謝謝您的預約。我們已收到資料，會在合適的時間回覆您。",
  successEn: "Thank you. We received your booking request and will respond when appropriate.",
  contactTitleZh: "歡迎與我們說話。",
  contactTitleEn: "We would love to hear from you.",
  phone: "0952-040-915",
  email: "facetolove.taiwan@gmail.com",
  addressZh: "106 台北市大安區忠孝東路四段181巷7弄3號B1（需預約）",
  addressEn: "B1, No. 3, Alley 7, Lane 181, Sec. 4, Zhongxiao E. Rd., Da'an District, Taipei 106, Taiwan (by appointment)",
  instagram: "@facetolove.taiwan",
  facebook: "facetolove.tw",
  isBookingEnabled: 1,
};

const settingsInput = z.object({
  formTitleZh: z.string().trim().min(1).max(255), formTitleEn: z.string().trim().max(255).optional(),
  formDescriptionZh: z.string().trim().max(5_000).optional(), formDescriptionEn: z.string().trim().max(5_000).optional(),
  firstNameLabelZh: z.string().trim().min(1).max(120), firstNameLabelEn: z.string().trim().max(120).optional(),
  lastNameLabelZh: z.string().trim().min(1).max(120), lastNameLabelEn: z.string().trim().max(120).optional(),
  emailLabelZh: z.string().trim().min(1).max(120), emailLabelEn: z.string().trim().max(120).optional(),
  phoneLabelZh: z.string().trim().min(1).max(120), phoneLabelEn: z.string().trim().max(120).optional(),
  messageLabelZh: z.string().trim().min(1).max(120), messageLabelEn: z.string().trim().max(120).optional(),
  messagePlaceholderZh: z.string().trim().max(255).optional(), messagePlaceholderEn: z.string().trim().max(255).optional(),
  privacyZh: z.string().trim().max(5_000).optional(), privacyEn: z.string().trim().max(5_000).optional(),
  submitLabelZh: z.string().trim().min(1).max(120), submitLabelEn: z.string().trim().max(120).optional(),
  successZh: z.string().trim().max(5_000).optional(), successEn: z.string().trim().max(5_000).optional(),
  contactTitleZh: z.string().trim().min(1).max(255), contactTitleEn: z.string().trim().max(255).optional(),
  phone: z.string().trim().min(3).max(80), email: z.string().trim().email().max(320),
  addressZh: z.string().trim().min(3).max(500), addressEn: z.string().trim().max(500).optional(),
  instagram: z.string().trim().max(255).optional(), facebook: z.string().trim().max(255).optional(),
  isBookingEnabled: z.boolean().default(true),
});

const bookingInput = z.object({
  firstName: z.string().trim().min(1, "請填寫名字。").max(120),
  lastName: z.string().trim().min(1, "請填寫姓氏。").max(120),
  email: z.string().trim().email("請填寫有效的 Email。").max(320),
  phone: z.string().trim().max(80).optional(),
  message: z.string().trim().max(5_000).optional(),
  language: z.enum(["zh", "en"]).default("zh"),
  website: z.string().max(255).optional(),
});

const cooldownByEmail = new Map<string, number>();
const COOLDOWN_MS = 90_000;

async function requireDb() {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "目前無法連線，請稍後再試。" });
  return db;
}

async function readSettings() {
  const db = await requireDb();
  const existing = await db.select().from(contactBookingSettings).orderBy(desc(contactBookingSettings.updatedAt)).limit(1);
  return existing[0] || defaultSettings;
}

export const contactBookingRouter = router({
  publicSettings: publicProcedure.query(readSettings),
  create: publicProcedure.input(bookingInput).mutation(async ({ input }) => {
    if (input.website?.trim()) return { accepted: true, id: null };
    const normalizedEmail = input.email.trim().toLowerCase();
    const previous = cooldownByEmail.get(normalizedEmail);
    if (previous && Date.now() - previous < COOLDOWN_MS) throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "我們已收到您的資料，請稍候再試。" });
    const db = await requireDb();
    const result = await db.insert(contactBookings).values({ firstName: input.firstName, lastName: input.lastName, email: normalizedEmail, phone: input.phone || null, message: input.message || null, language: input.language });
    cooldownByEmail.set(normalizedEmail, Date.now());
    return { accepted: true, id: Number(result[0].insertId) };
  }),
  adminSettings: adminProcedure.query(readSettings),
  saveSettings: adminProcedure.input(settingsInput).mutation(async ({ ctx, input }) => {
    const db = await requireDb();
    const values = { ...input, formTitleEn: input.formTitleEn || null, formDescriptionZh: input.formDescriptionZh || null, formDescriptionEn: input.formDescriptionEn || null, firstNameLabelEn: input.firstNameLabelEn || null, lastNameLabelEn: input.lastNameLabelEn || null, emailLabelEn: input.emailLabelEn || null, phoneLabelEn: input.phoneLabelEn || null, messageLabelEn: input.messageLabelEn || null, messagePlaceholderZh: input.messagePlaceholderZh || null, messagePlaceholderEn: input.messagePlaceholderEn || null, privacyZh: input.privacyZh || null, privacyEn: input.privacyEn || null, submitLabelEn: input.submitLabelEn || null, successZh: input.successZh || null, successEn: input.successEn || null, contactTitleEn: input.contactTitleEn || null, addressEn: input.addressEn || null, instagram: input.instagram || null, facebook: input.facebook || null, isBookingEnabled: input.isBookingEnabled ? 1 : 0, updatedBy: ctx.user.id };
    const existing = await db.select({ id: contactBookingSettings.id }).from(contactBookingSettings).limit(1);
    if (existing[0]) { await db.update(contactBookingSettings).set(values).where(eq(contactBookingSettings.id, existing[0].id)); return { id: existing[0].id }; }
    const result = await db.insert(contactBookingSettings).values(values);
    return { id: Number(result[0].insertId) };
  }),
  adminList: adminProcedure.query(async () => {
    const db = await requireDb();
    return db.select().from(contactBookings).orderBy(desc(contactBookings.createdAt));
  }),
  updateStatus: adminProcedure.input(z.object({ id: z.number().int().positive(), status: z.enum(["new", "in_progress", "responded", "closed"]), adminNote: z.string().trim().max(5_000).optional() })).mutation(async ({ ctx, input }) => {
    const db = await requireDb();
    await db.update(contactBookings).set({ status: input.status, adminNote: input.adminNote || null, handledBy: ctx.user.id, handledAt: new Date() }).where(eq(contactBookings.id, input.id));
    return { success: true };
  }),
  delete: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input }) => {
    const db = await requireDb();
    await db.delete(contactBookings).where(eq(contactBookings.id, input.id));
    return { success: true };
  }),
});
