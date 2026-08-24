import { TRPCError } from "@trpc/server";
import { asc, desc, eq } from "drizzle-orm";
import { z } from "zod";
import { musicTracks } from "../../drizzle/schema";
import { getDb } from "../db";
import { adminProcedure, publicProcedure, router } from "../_core/trpc";

const optionalUrl = z.string().trim().url().max(1024).optional().or(z.literal(""));
const optionalText = z.string().max(10_000).optional().or(z.literal(""));

const musicTrackInput = z.object({
  id: z.number().int().positive().optional(),
  title: z.object({ zh: z.string().trim().min(1).max(255), en: z.string().trim().max(255).optional().or(z.literal("")) }),
  story: z.object({ zh: optionalText, en: optionalText }).optional(),
  lyricExcerpt: z.object({ zh: z.string().max(4_000).optional().or(z.literal("")), en: z.string().max(4_000).optional().or(z.literal("")) }).optional(),
  coverImageUrl: optionalUrl,
  youtubeUrl: optionalUrl,
  spotifyUrl: optionalUrl,
  appleMusicUrl: optionalUrl,
  isPublished: z.boolean().default(false),
  sortOrder: z.number().int().min(0).max(10_000).default(0),
});

async function requireDb() {
  const db = await getDb();
  if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "資料庫目前無法連線，請稍後再試。" });
  return db;
}

export const musicTracksRouter = router({
  publicList: publicProcedure.query(async () => {
    const db = await requireDb();
    return db.select().from(musicTracks).where(eq(musicTracks.isPublished, 1)).orderBy(asc(musicTracks.sortOrder), desc(musicTracks.updatedAt));
  }),
  adminList: adminProcedure.query(async () => {
    const db = await requireDb();
    return db.select().from(musicTracks).orderBy(asc(musicTracks.sortOrder), desc(musicTracks.updatedAt));
  }),
  upsert: adminProcedure.input(musicTrackInput).mutation(async ({ ctx, input }) => {
    const db = await requireDb();
    const values = {
      titleZh: input.title.zh,
      titleEn: input.title.en || null,
      storyZh: input.story?.zh || null,
      storyEn: input.story?.en || null,
      lyricExcerptZh: input.lyricExcerpt?.zh || null,
      lyricExcerptEn: input.lyricExcerpt?.en || null,
      coverImageUrl: input.coverImageUrl || null,
      youtubeUrl: input.youtubeUrl || null,
      spotifyUrl: input.spotifyUrl || null,
      appleMusicUrl: input.appleMusicUrl || null,
      isPublished: input.isPublished ? 1 : 0,
      sortOrder: input.sortOrder,
      updatedBy: ctx.user.id,
    };
    if (input.id) {
      await db.update(musicTracks).set(values).where(eq(musicTracks.id, input.id));
      return { id: input.id };
    }
    const result = await db.insert(musicTracks).values({ ...values, createdBy: ctx.user.id });
    return { id: Number(result[0].insertId) };
  }),
  delete: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input }) => {
    const db = await requireDb();
    await db.delete(musicTracks).where(eq(musicTracks.id, input.id));
    return { success: true };
  }),
});
