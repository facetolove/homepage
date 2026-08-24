import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TrpcContext } from "./_core/context";

const state = vi.hoisted(() => ({ db: null as any, responses: [] as any[] }));
vi.mock("./db", () => ({ getDb: async () => state.db }));
vi.mock("./storage", () => ({ storagePut: vi.fn() }));

import { appRouter } from "./routers";

function buildDb() {
  const select = vi.fn(() => ({
    from: () => ({
      where: () => {
        const rows = state.responses.shift() ?? [];
        return Object.assign(rows, {
          limit: async () => rows,
          orderBy: async () => rows,
        });
      },
    }),
  }));
  const update = vi.fn(() => ({ set: () => ({ where: async () => [{ affectedRows: 1 }] }) }));
  return { select, update };
}

function adminContext(): TrpcContext {
  return {
    user: { id: 1, openId: "primary-admin", name: "Primary Admin", email: "admin@example.com", loginMethod: "manus", role: "admin", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

beforeEach(() => {
  state.responses = [];
  state.db = buildDb();
});

describe("administrator role guards", () => {
  it("refuses to remove the final administrator", async () => {
    state.responses = [
      [{ id: 2, role: "admin", name: "Second Admin", email: "second@example.com" }],
      [{ id: 2 }],
    ];
    const caller = appRouter.createCaller(adminContext());

    await expect(caller.content.setMemberRole({ userId: 2, role: "user" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(state.db.update).not.toHaveBeenCalled();
  });

  it("allows an administrator to grant administration to an existing member", async () => {
    state.responses = [[{ id: 2, role: "user", name: "Trusted Partner", email: "partner@example.com" }]];
    const caller = appRouter.createCaller(adminContext());

    await expect(caller.content.setMemberRole({ userId: 2, role: "admin" })).resolves.toMatchObject({ success: true, role: "admin", memberName: "Trusted Partner" });
    expect(state.db.update).toHaveBeenCalledTimes(1);
  });
});
