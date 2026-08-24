import { describe, expect, it } from "vitest";
import { insertSafeLink, isSafeExternalUrl, wrapBold } from "../client/src/lib/richText";

describe("partner submission formatting tools", () => {
  it("adds bold markers around a selected phrase", () => {
    expect(wrapBold({ value: "愛能跨越界線", start: 2, end: 4 }).value).toBe("愛能**跨越**界線");
  });

  it("accepts only safe web links", () => {
    expect(insertSafeLink({ value: "了解更多", start: 0, end: 4 }, "https://facetolove.org")?.value).toBe("[了解更多](https://facetolove.org)");
    expect(insertSafeLink({ value: "不要執行", start: 0, end: 4 }, "javascript:alert(1)")).toBeNull();
    expect(isSafeExternalUrl("mailto:test@example.com")).toBe(false);
  });
});
