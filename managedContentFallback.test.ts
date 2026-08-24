import { describe, expect, it } from "vitest";
import { resolveManagedAsset, resolveManagedSection } from "../client/src/lib/managedContent";

describe("managed content fallback", () => {
  const fallback = { title: "網站預設使命", body: "這是正式公開內容。" };

  it("keeps public fallback content while an editor-only draft has not been published", () => {
    const editorOnlyDraft = { titleZh: "尚未確認的草稿", bodyZh: "這段文字還在後台編輯中。" };
    expect(editorOnlyDraft.titleZh).not.toBe(fallback.title);
    expect(resolveManagedSection({ sections: [], pageSlug: "home", sectionKey: "mission", lang: "zh", fallback })).toEqual(fallback);
  });

  it("uses confirmed public content and falls back again after an editor hides the section", () => {
    const published = { pageSlug: "home", sectionKey: "mission", titleZh: "已確認的新使命", titleEn: "Confirmed mission", bodyZh: "已發布的中文內容。", bodyEn: "Published English content.", isEnabled: 1 };
    expect(resolveManagedSection({ sections: [published], pageSlug: "home", sectionKey: "mission", lang: "zh", fallback })).toEqual({ title: "已確認的新使命", body: "已發布的中文內容。" });
    expect(resolveManagedSection({ sections: [{ ...published, isEnabled: 0 }], pageSlug: "home", sectionKey: "mission", lang: "zh", fallback })).toEqual(fallback);
  });

  it("uses published media overrides while preserving safe defaults after a section is hidden", () => {
    const mediaFallback = { title: "正式照片", imageUrl: "/manus-storage/default.jpg", actionUrl: "/what-we-do" };
    const publishedMedia = { pageSlug: "home", sectionKey: "hero-media", titleZh: "更新後的主視覺", titleEn: "Updated hero", imageUrl: "/manus-storage/revised.jpg", actionUrl: "/resources", isEnabled: 1 };
    expect(resolveManagedAsset({ sections: [publishedMedia], pageSlug: "home", sectionKey: "hero-media", lang: "zh", fallback: mediaFallback })).toEqual({ title: "更新後的主視覺", imageUrl: "/manus-storage/revised.jpg", actionUrl: "/resources", actionLabel: undefined, body: undefined });
    expect(resolveManagedAsset({ sections: [{ ...publishedMedia, isEnabled: 0 }], pageSlug: "home", sectionKey: "hero-media", lang: "zh", fallback: mediaFallback })).toEqual(mediaFallback);
  });
});
