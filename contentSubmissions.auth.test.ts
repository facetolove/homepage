import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function memberContext(): TrpcContext {
  return {
    user: { id: 77, openId: "partner-member", name: "Partner", email: "partner@example.com", loginMethod: "manus", role: "user", createdAt: new Date(), updatedAt: new Date(), lastSignedIn: new Date() },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

function anonymousContext(): TrpcContext {
  return { user: null, req: { protocol: "https", headers: {} } as TrpcContext["req"], res: {} as TrpcContext["res"] };
}

describe("Face to Love partner submissions", () => {
  it("requires sign-in before a partner can create a content packet", async () => {
    const caller = appRouter.createCaller(anonymousContext());
    await expect(caller.submissions.create({ category: "event", desiredAction: "add", targetArea: "events", sourceLanguage: "zh", title: "測試提交", consent: true })).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });

  it("prevents an ordinary member from reading the team review queue", async () => {
    const caller = appRouter.createCaller(memberContext());
    await expect(caller.submissions.adminList()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("prevents an ordinary member from reading the pending review count", async () => {
    const caller = appRouter.createCaller(memberContext());
    await expect(caller.submissions.pendingCount()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("prevents an ordinary member from reading the review history", async () => {
    const caller = appRouter.createCaller(memberContext());
    await expect(caller.submissions.adminHistory()).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("prevents an ordinary member from changing a review status", async () => {
    const caller = appRouter.createCaller(memberContext());
    await expect(caller.submissions.updateReview({ id: 1, status: "approved" })).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("prevents an ordinary member from restoring a historical decision", async () => {
    const caller = appRouter.createCaller(memberContext());
    await expect(caller.submissions.restoreReview({ historyId: 1 })).rejects.toMatchObject({ code: "FORBIDDEN" });
  });
});
