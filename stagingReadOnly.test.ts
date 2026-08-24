import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(import.meta.dirname, "..");
const layout = readFileSync(resolve(root, "client/src/components/SiteLayout.tsx"), "utf8");
const app = readFileSync(resolve(root, "client/src/App.tsx"), "utf8");
const contact = readFileSync(resolve(root, "client/src/pages/Contact.tsx"), "utf8");
const server = readFileSync(resolve(root, "server/_core/index.ts"), "utf8");

describe("Staging preview isolation", () => {
  it("removes visible admin entry points and routes admin deep links to a read-only page", () => {
    expect(layout).not.toContain('href="/admin"');
    expect(app).toContain("function StagingReadOnly");
    expect(app).not.toContain('component={Admin}');
  });

  it("allows the production booking form while blocking all non-read HTTP requests when staging mode is enabled", () => {
    expect(contact).toContain("bookings.create.useMutation");
    expect(contact).toContain("BOOKING · 預約");
    expect(server).toContain('process.env.FACE_TO_LOVE_STAGING === "true"');
    expect(server).toContain('["GET", "HEAD", "OPTIONS"]');
    expect(server).toContain("This Staging preview is read-only.");
  });
});
