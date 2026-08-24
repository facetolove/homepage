import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createMemberContext(): TrpcContext {
  return {
    user: {
      id: 88,
      openId: "ordinary-member",
      name: "Ordinary Member",
      email: "member@example.com",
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

function createAdminContext(): TrpcContext {
  const context = createMemberContext();
  context.user = { ...context.user!, id: 1, openId: "site-admin", role: "admin" };
  return context;
}

describe("Face to Love content administration", () => {
  it("rejects a non-admin member before any content data is read", async () => {
    const caller = appRouter.createCaller(createMemberContext());
    await expect(caller.content.adminDashboard()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("rejects a non-admin member before an event can be created", async () => {
    const caller = appRouter.createCaller(createMemberContext());
    await expect(caller.content.upsertEvent({ title: { zh: "不應被建立" }, isPublished: true, sortOrder: 0 })).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("rejects a non-admin member before public page settings or language visibility can change", async () => {
    const caller = appRouter.createCaller(createMemberContext());
    await expect(caller.content.upsertPageConfiguration({ slug: "home", isEnabled: true, showInNavigation: true, navOrder: 0 })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.content.upsertSiteSetting({ settingKey: "showJapanese", settingValue: true })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.content.updateAssetGallery({ id: 1, isPublished: true, galleryGroup: "年度活動", sortOrder: 0 })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.content.upsertStoryArchive({ category: "testimony", title: { zh: "不應被建立" }, placement: "resources", isPublished: false, isFeatured: false, sortOrder: 0 })).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(caller.content.setMemberRole({ userId: 1, role: "admin" })).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("prevents an administrator from removing their own management access", async () => {
    const caller = appRouter.createCaller(createAdminContext());
    await expect(caller.content.setMemberRole({ userId: 1, role: "user" })).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });

  it("allows an administrator to load the content dashboard structure", async () => {
    const caller = appRouter.createCaller(createAdminContext());
    const dashboard = await caller.content.adminDashboard();
    expect(Array.isArray(dashboard.events)).toBe(true);
    expect(Array.isArray(dashboard.media)).toBe(true);
    expect(Array.isArray(dashboard.announcements)).toBe(true);
    expect(Array.isArray(dashboard.assets)).toBe(true);
    expect(Array.isArray(dashboard.storyArchive)).toBe(true);
    expect(Array.isArray(dashboard.members)).toBe(true);
  }, 15_000);
});
