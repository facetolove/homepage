import { beforeEach, describe, expect, it, vi } from "vitest";
import { contactBookings, contactBookingSettings, users } from "../drizzle/schema";
import type { TrpcContext } from "./_core/context";

const state = vi.hoisted(() => ({ db: null as any }));
vi.mock("./db", () => ({ getDb: async () => state.db }));

import { appRouter } from "./routers";

type Row = Record<string, any>;
let bookingRows: Row[];
let settingRows: Row[];
let nextId: number;

function rowsFor(table: unknown) {
  if (table === contactBookings) return bookingRows;
  if (table === contactBookingSettings) return settingRows;
  if (table === users) return [{ id: 1, name: "Admin", email: "admin@example.com", role: "admin" }];
  return [];
}

function buildDb() {
  const select = vi.fn(() => ({
    from: (table: unknown) => ({
      orderBy: () => Object.assign(Promise.resolve(rowsFor(table)), { limit: async () => rowsFor(table) }),
      limit: async () => rowsFor(table),
    }),
  }));
  const insert = vi.fn((table: unknown) => ({
    values: async (values: Row) => {
      const row = { id: nextId++, ...(table === contactBookings ? { language: "zh", status: "new" } : {}), ...values, createdAt: new Date(), updatedAt: new Date() };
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
  const remove = vi.fn((table: unknown) => ({ where: async () => { rowsFor(table).splice(0, 1); return [{ affectedRows: 1 }]; } }));
  return { select, insert, update, delete: remove };
}

function context(role: "user" | "admin"): TrpcContext {
  return { user: { id: role === "admin" ? 1 : 2, openId: `${role}-booking`, name: role, email: `${role}@example.com`, loginMethod: "manus", role, createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() }, req: { protocol: "https", headers: {} } as TrpcContext["req"], res: {} as TrpcContext["res"] };
}

beforeEach(() => { bookingRows = []; settingRows = []; nextId = 1; state.db = buildDb(); });

describe("public Booking and private administrator inbox", () => {
  it("accepts a real visitor enquiry, ignores a honeypot submission, and limits inbox access to administrators", async () => {
    const publicCaller = appRouter.createCaller({ user: null, req: { protocol: "https", headers: {} } as TrpcContext["req"], res: {} as TrpcContext["res"] });
    await publicCaller.bookings.create({ firstName: "安娜", lastName: "陳", email: "anna.booking@example.com", phone: "0912-000-000", message: "想了解合作邀約。", language: "zh" });
    await publicCaller.bookings.create({ firstName: "Bot", lastName: "Entry", email: "bot.booking@example.com", website: "https://spam.example" });
    expect(bookingRows).toHaveLength(1);
    expect(bookingRows[0]).toMatchObject({ firstName: "安娜", status: "new" });

    const nonAdmin = appRouter.createCaller(context("user"));
    await expect(nonAdmin.bookings.adminList()).rejects.toMatchObject({ code: "FORBIDDEN" });

    const admin = appRouter.createCaller(context("admin"));
    const inbox = await admin.bookings.adminList();
    expect(inbox[0]).toMatchObject({ email: "anna.booking@example.com", status: "new" });
    await admin.bookings.updateStatus({ id: inbox[0].id, status: "responded", adminNote: "已寄出回覆。" });
    expect(bookingRows[0]).toMatchObject({ status: "responded", adminNote: "已寄出回覆。", handledBy: 1 });
  });

  it("throttles repeat submissions and lets only an administrator publish editable form settings", async () => {
    const publicCaller = appRouter.createCaller({ user: null, req: { protocol: "https", headers: {} } as TrpcContext["req"], res: {} as TrpcContext["res"] });
    const input = { firstName: "怡安", lastName: "林", email: "cooldown.booking@example.com", language: "zh" as const };
    await publicCaller.bookings.create(input);
    await expect(publicCaller.bookings.create(input)).rejects.toMatchObject({ code: "TOO_MANY_REQUESTS" });

    const nonAdmin = appRouter.createCaller(context("user"));
    const defaults = await publicCaller.bookings.publicSettings();
    await expect(nonAdmin.bookings.saveSettings({ ...defaults, isBookingEnabled: true })).rejects.toMatchObject({ code: "FORBIDDEN" });

    const admin = appRouter.createCaller(context("admin"));
    await admin.bookings.saveSettings({ ...defaults, phone: "02-0000-0000", addressZh: "測試用管理地址", isBookingEnabled: true });
    await expect(publicCaller.bookings.publicSettings()).resolves.toMatchObject({ phone: "02-0000-0000", addressZh: "測試用管理地址" });
  });
});
