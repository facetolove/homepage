import { vi, describe, expect, it, beforeEach } from "vitest";
import { siteAnnouncements, siteAssets, siteEvents, sitePageConfigurations, sitePageSections, siteSettings, mediaLinks, users } from "../drizzle/schema";
import type { TrpcContext } from "./_core/context";

const state = vi.hoisted(() => ({ db: null as any }));
vi.mock("./db", () => ({ getDb: async () => state.db }));
vi.mock("./storage", () => ({ storagePut: vi.fn() }));

import { appRouter } from "./routers";

type Row = Record<string, any>;
let pageSectionRows: Row[];
let nextId: number;

function rowsFor(table: unknown) {
  if (table === sitePageSections) return pageSectionRows;
  if (table === users) return [{ id: 1, name: "Admin", email: "admin@example.com", role: "admin" }];
  if ([siteEvents, mediaLinks, siteAnnouncements, siteAssets, sitePageConfigurations, siteSettings].includes(table as never)) return [];
  return [];
}

function buildDb() {
  const select = vi.fn(() => ({
    from: (table: unknown) => ({
      where: () => ({ orderBy: async () => table === sitePageSections ? pageSectionRows.filter((row) => row.isEnabled === 1) : rowsFor(table) }),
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
        const row = rowsFor(table)[0];
        if (row) Object.assign(row, values, { updatedAt: new Date() });
        return [{ affectedRows: row ? 1 : 0 }];
      },
    }),
  }));
  return { select, insert, update };
}

function adminContext(): TrpcContext {
  return {
    user: { id: 1, openId: "site-admin", name: "Admin", email: "admin@example.com", loginMethod: "manus", role: "admin", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

beforeEach(() => {
  pageSectionRows = [];
  nextId = 1;
  state.db = buildDb();
});

describe("managed page-section publication", () => {
  it("keeps a draft out of public content until the explicit publish mutation is called", async () => {
    const admin = appRouter.createCaller(adminContext());
    const draft = { pageSlug: "home" as const, sectionKey: "mission", title: { zh: "草稿使命內容", en: "Draft mission" }, isEnabled: true, sortOrder: 0 };

    const publicBeforeConfirm = await admin.content.public();
    expect(publicBeforeConfirm.pageSections).not.toEqual(expect.arrayContaining([expect.objectContaining({ titleZh: draft.title.zh })]));
    expect(pageSectionRows).toHaveLength(0);

    const published = await admin.content.upsertPageSection(draft);
    const publicAfterConfirm = await admin.content.public();
    expect(publicAfterConfirm.pageSections).toEqual(expect.arrayContaining([expect.objectContaining({ id: published.id, titleZh: draft.title.zh, isEnabled: 1 })]));

    await admin.content.upsertPageSection({ ...draft, id: published.id, isEnabled: false });
    const publicAfterHide = await admin.content.public();
    expect(publicAfterHide.pageSections).not.toEqual(expect.arrayContaining([expect.objectContaining({ id: published.id })]));
  });

  it("publishes an admin-edited mission section to the public reader and removes it when hidden", async () => {
    const admin = appRouter.createCaller(adminContext());
    const created = await admin.content.upsertPageSection({ pageSlug: "home", sectionKey: "mission", title: { zh: "Tell the Stories, and Be the Stories.", en: "Tell the Stories, and Be the Stories." }, isEnabled: true, sortOrder: 0 });

    const publicAfterPublish = await admin.content.public();
    expect(publicAfterPublish.pageSections).toEqual(expect.arrayContaining([expect.objectContaining({ id: created.id, pageSlug: "home", sectionKey: "mission", titleZh: "Tell the Stories, and Be the Stories.", isEnabled: 1 })]));

    await admin.content.upsertPageSection({ id: created.id, pageSlug: "home", sectionKey: "mission", title: { zh: "Tell the Stories, and Be the Stories.", en: "Tell the Stories, and Be the Stories." }, isEnabled: false, sortOrder: 0 });
    const publicAfterHide = await admin.content.public();
    expect(publicAfterHide.pageSections).not.toEqual(expect.arrayContaining([expect.objectContaining({ id: created.id })]));
  });
});
