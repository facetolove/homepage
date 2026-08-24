import { beforeEach, describe, expect, it, vi } from "vitest";
import { mediaLinks, siteAnnouncements, siteAssets, siteEvents, sitePageConfigurations, sitePageSections, siteSettings, storyArchiveEntries, users } from "../drizzle/schema";
import type { TrpcContext } from "./_core/context";

const state = vi.hoisted(() => ({ db: null as any }));
vi.mock("./db", () => ({ getDb: async () => state.db }));
vi.mock("./storage", () => ({ storagePut: vi.fn() }));

import { appRouter } from "./routers";

type Row = Record<string, any>;
let storyRows: Row[];
let nextId: number;

function rowsFor(table: unknown) {
  if (table === storyArchiveEntries) return storyRows;
  if (table === users) return [{ id: 1, name: "Admin", email: "admin@example.com", role: "admin" }];
  if ([siteEvents, mediaLinks, siteAnnouncements, siteAssets, sitePageConfigurations, sitePageSections, siteSettings].includes(table as never)) return [];
  return [];
}

function buildDb() {
  const select = vi.fn(() => ({
    from: (table: unknown) => ({
      where: () => ({ orderBy: async () => table === storyArchiveEntries ? storyRows.filter((row) => row.isPublished === 1) : rowsFor(table) }),
      orderBy: async () => rowsFor(table),
      limit: async () => rowsFor(table),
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
        const rows = rowsFor(table);
        if (table === storyArchiveEntries && values.isFeatured === 0) rows.forEach((row) => Object.assign(row, values, { updatedAt: new Date() }));
        else if (rows[0]) Object.assign(rows[0], values, { updatedAt: new Date() });
        return [{ affectedRows: rows.length }];
      },
    }),
  }));
  const remove = vi.fn((table: unknown) => ({ where: async () => { rowsFor(table).splice(0, 1); return [{ affectedRows: 1 }]; } }));
  return { select, insert, update, delete: remove };
}

function adminContext(): TrpcContext {
  return {
    user: { id: 1, openId: "story-admin", name: "Admin", email: "admin@example.com", loginMethod: "manus", role: "admin", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

beforeEach(() => {
  storyRows = [];
  nextId = 1;
  state.db = buildDb();
});

describe("worship story archive publication", () => {
  it("keeps drafts private until explicitly published", async () => {
    const admin = appRouter.createCaller(adminContext());
    const draft = { category: "testimony" as const, title: { zh: "一段尚未公開的見證" }, body: { zh: "這是一份草稿。" }, placement: "resources" as const, isPublished: false, isFeatured: false, sortOrder: 0 };

    await admin.content.upsertStoryArchive(draft);
    expect((await admin.content.public()).storyArchive).toHaveLength(0);

    await admin.content.upsertStoryArchive({ ...draft, id: storyRows[0].id, placement: "both", isPublished: true, isFeatured: true });
    expect((await admin.content.public()).storyArchive).toEqual(expect.arrayContaining([expect.objectContaining({ titleZh: draft.title.zh, isPublished: 1, isFeatured: 1 })]));

    await admin.content.upsertStoryArchive({ ...draft, id: storyRows[0].id, placement: "both", isPublished: false, isFeatured: false });
    expect((await admin.content.public()).storyArchive).toHaveLength(0);
  });

  it("keeps only the latest published entry as the homepage feature", async () => {
    const admin = appRouter.createCaller(adminContext());
    await admin.content.upsertStoryArchive({ category: "worship_photo", title: { zh: "第一段故事" }, placement: "both", isPublished: true, isFeatured: true, sortOrder: 0 });
    await admin.content.upsertStoryArchive({ category: "cross_cultural", title: { zh: "第二段故事" }, placement: "both", isPublished: true, isFeatured: true, sortOrder: 1 });

    expect(storyRows.filter((row) => row.isFeatured === 1)).toHaveLength(1);
    expect(storyRows.find((row) => row.isFeatured === 1)?.titleZh).toBe("第二段故事");
  });
});
