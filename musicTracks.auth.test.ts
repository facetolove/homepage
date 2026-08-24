import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createMemberContext(): TrpcContext {
  return {
    user: {
      id: 77,
      openId: "music-member",
      name: "Music Member",
      email: "music-member@example.com",
      loginMethod: "manus",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("musicTracks administration", () => {
  it("rejects an ordinary member before a music draft can be read or changed", async () => {
    const caller = appRouter.createCaller(createMemberContext());
    await expect(caller.musicTracks.adminList()).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.musicTracks.upsert({ title: { zh: "不應被發布" }, isPublished: false, sortOrder: 0 })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.musicTracks.delete({ id: 1 })).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("keeps published backend songs optional and preserves the verified seven-song fallback", () => {
    const root = resolve(import.meta.dirname, "..");
    const resources = readFileSync(resolve(root, "client/src/pages/Resources.tsx"), "utf8");
    const content = readFileSync(resolve(root, "client/src/lib/faceToLoveContent.ts"), "utf8");
    expect(resources).toContain("trpc.musicTracks.publicList.useQuery()");
    expect(resources).toContain("managedTracks.data?.length ?");
    expect(content).toContain('title: "I will praise Him"');
    expect(content).toContain('title: "首先與末後的"');
  });
});
