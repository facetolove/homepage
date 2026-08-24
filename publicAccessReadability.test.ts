import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(import.meta.dirname, "..");
const siteLayout = readFileSync(resolve(root, "client/src/components/SiteLayout.tsx"), "utf8");
const styles = readFileSync(resolve(root, "client/src/index.css"), "utf8");
const home = readFileSync(resolve(root, "client/src/pages/Home.tsx"), "utf8");
const whoWeAre = readFileSync(resolve(root, "client/src/pages/WhoWeAre.tsx"), "utf8");
const whatWeDo = readFileSync(resolve(root, "client/src/pages/WhatWeDo.tsx"), "utf8");
const resources = readFileSync(resolve(root, "client/src/pages/Resources.tsx"), "utf8");
const content = readFileSync(resolve(root, "client/src/lib/faceToLoveContent.ts"), "utf8");
const timeline = readFileSync(resolve(root, "client/src/pages/MinistryTimeline.tsx"), "utf8");
const timelineContent = readFileSync(resolve(root, "client/src/lib/ministryTimelineContent.ts"), "utf8");
const news = readFileSync(resolve(root, "client/src/pages/News.tsx"), "utf8");
const meteor = readFileSync(resolve(root, "client/src/components/NightMeteorEasterEgg.tsx"), "utf8");
const managedPage = readFileSync(resolve(root, "client/src/hooks/useManagedPage.ts"), "utf8");
const admin = readFileSync(resolve(root, "client/src/pages/Admin.tsx"), "utf8");
const contact = readFileSync(resolve(root, "client/src/pages/Contact.tsx"), "utf8");
const publicPage = readFileSync(resolve(root, "client/src/components/PublicPage.tsx"), "utf8");

describe("Face to Love public access and readability", () => {
  it("keeps a discoverable admin entry in both desktop and mobile navigation", () => {
    expect(siteLayout).toContain('href="/admin"');
    expect(siteLayout).toContain("admin-entry");
    expect(siteLayout).toContain("mobile-admin-entry");
    expect(siteLayout).toContain("管理登入");
  });

  it("preserves the mobile high-readability safeguards", () => {
    expect(styles).toContain("@media (max-width: 767px)");
    expect(styles).toContain("html { font-size: 17px; }");
    expect(styles).toContain(".f2l-site .mobile-nav-link { min-height: 52px");
    expect(styles).toContain(".f2l-site .bw-button { min-height: 48px");
    expect(publicPage).toContain("max-w-[12ch]");
    expect(publicPage).toContain("text-balance");
    expect(publicPage).toContain("min-h-[280px]");
  });

  it("keeps the core mission and editor-facing public-page mapping", () => {
    expect(home).toContain('section("mission"');
    expect(home).toContain("Tell the Stories, and Be the Stories.");
    expect(admin).toContain("const pageSlots");
    expect(admin).toContain("預覽公開頁");
    expect(admin).toContain("核心使命標示");
  });

  it("keeps the draft preview and explicit publish confirmation safeguards", () => {
    expect(admin).toContain("即時草稿預覽");
    expect(admin).toContain("晨日");
    expect(admin).toContain("安夜");
    expect(admin).toContain("桌機");
    expect(admin).toContain("手機");
    expect(admin).toContain("確認發布公開內容");
    expect(admin).toContain("草稿預覽不會影響公開網站");
    expect(admin).toContain("EVENT · 發布前預覽");
    expect(admin).toContain("NEWS · 發布前預覽");
    expect(admin).toContain("SimpleDraftPreview");
  });

  it("preserves the sacred monochrome layers and motion-safe public presentation", () => {
    expect(styles).toContain("Face to Love v2.6：神聖黑白");
    expect(styles).toContain("--sacred-paper");
    expect(styles).toContain(".sacred-hero");
    expect(styles).toContain(".sacred-page-hero");
    expect(styles).toContain(".sacred-ministry-card");
    expect(styles).toContain(".site-footer { background: var(--background); color: var(--foreground); }");
    expect(styles).toContain(".sacred-commission { background: var(--background); color: var(--foreground); }");
    expect(styles).toContain(".sacred-dark { background: var(--background); color: var(--foreground); }");
    expect(styles).toContain(".sacred-story { background: var(--background); color: var(--foreground); }");
    expect(styles).toContain("@media (prefers-reduced-motion: reduce)");
    expect(home).toContain("home-photo-hero");
    expect(home).not.toContain("sacred-ministry-grid");
    expect(home).toContain("homeContent.story");
    expect(home).not.toContain("首頁快速入口");
  });

  it("keeps the sacred fade rhythm and accessible Booking feedback", () => {
    expect(styles).toContain("@keyframes sacredRevealIn");
    expect(styles).toContain(".sacred-reveal");
    expect(styles).toContain(".booking-field-error");
    expect(styles).toContain(".booking-success");
    expect(home).toContain("sacred-delay-3");
    expect(contact).toContain("aria-invalid");
    expect(contact).toContain("booking-firstName-error");
    expect(contact).toContain("role=\"status\"");
    expect(contact).toContain("successRef.current?.focus()");
  });

  it("preserves narrative layers and motion-safe hover details", () => {
    expect(styles).toContain(".sacred-commission");
    expect(styles).toContain(".sacred-sending");
    expect(styles).toContain(".sacred-text-link");
    expect(styles).toContain(".f2l-site .nav-link:hover::after");
    expect(styles).toContain(".f2l-site .language-pill:hover:not(.language-pill-active)");
    expect(styles).toContain(".bw-action:hover:not(:disabled)");
    expect(home).toContain("home-photo-hero");
    expect(home).not.toContain("sacred-ministry-grid");
    expect(whatWeDo).toContain("aria-label");
    expect(whatWeDo).not.toContain("查看大事記");
    expect(home).not.toContain("FEATURED MUSIC");
    expect(home).not.toContain("const pathways");
    expect(siteLayout).toContain("site-footer");
  });

  it("keeps the real-source story archive without duplicating it on the homepage", () => {
    expect(admin).toContain("敬拜故事檔案");
    expect(admin).toContain("首頁精選");
    expect(admin).toContain("確認發布故事檔案");
    expect(resources).toContain("STORY ARCHIVE · 敬拜故事檔案");
    expect(resources).toContain("featuredNewsStory");
    expect(resources).toContain("不以未授權或不屬於這段同行的影像填滿");
    expect(home).not.toContain("featuredStory");
    expect(home).not.toContain("sacred-sending");
  });

  it("integrates the pastor-confirmed hero, ministry, and team materials", () => {
    expect(home).toContain("hero-worship_99754323.webp");
    expect(home).toContain("home-photo-hero");
    expect(content).toContain("team-joseph-isolated_ff73d627.png");
    expect(content).toContain("team-hanwen-isolated_2814fb83.png");
    expect(content).toContain("team-hanyun_0f5c13f2.webp");
    expect(content).toContain("國立政治大學廣播電視學系");
    expect(content).toContain("國立臺灣藝術大學音樂系");
    expect(whoWeAre).toContain("about-face-to-love_76866301.webp");
    expect(whoWeAre).toContain("our-story_022f2ee2.webp");
    expect(whoWeAre).toContain("OUR MISSION · 我們的使命");
    expect(whoWeAre).not.toContain("whoWeAreContent.vision.pillars.map");
  });

  it("keeps four independent ministry timelines, video previews, and cited news feature", () => {
    expect(whatWeDo).toContain("area.href");
    expect(whatWeDo).toContain("開啟${content.title}大事記");
    expect(whatWeDo).not.toContain("查看大事記");
    expect(timeline).toContain("ministry-timeline-hero");
    expect(timelineContent).toContain("Face to Love 五週年《Cross Road》演唱會");
    expect(timelineContent).toContain("Make Room 敬拜特會與訓練");
    expect(resources).toContain("thumbnailUrl");
    expect(resources).toContain("featuredNewsStory");
    expect(resources).toContain("story-news-couple_08e4bc9f.jpg");
    expect(resources).toContain("News.aspx?EntityID=News");
    expect(content).toContain("video-EDM7Sz02fHM_1810071e.jpg");
    expect(content).not.toContain("9ryvuVyEB0");
  });

  it("keeps seven verified songs with accessible three-platform listening links", () => {
    expect(content).toContain('title: "I will praise Him"');
    expect(content).toContain('title: "首先與末後的"');
    expect((content.match(/platformLinks:/g) || []).length).toBe(7);
    expect(content).toContain("open.spotify.com/artist/2ZxCYGMdk3BZMIDoDPNHtN");
    expect(content).toContain("music.apple.com/us/artist/face-to-love/1691719115");
    expect(resources).toContain("MusicPlatformLinks");
    expect(whatWeDo).not.toContain("MusicPlatformLinks");
    expect(styles).toContain(".music-platform-link");
  });

  it("keeps complete centred team portraits and touch-first video preview", () => {
    expect(whoWeAre).toContain("object-contain object-center");
    expect(whoWeAre).toContain('aspect-[4/5]');
    expect(home).toContain("max-w-[12ch]");
    expect(home).toContain("text-balance");
    expect(whatWeDo).toContain("mobile-media-wide");
    expect(styles).toContain(".f2l-site .mobile-media-wide { aspect-ratio: 16 / 10; }");
    expect(resources).toContain("function TouchVideoCard");
    expect(resources).toContain("(hover: none) and (pointer: coarse)");
    expect(resources).toContain("輕觸預覽");
    expect(resources).toContain("再次輕觸觀看");
    expect(resources).toContain("event.preventDefault()");
    expect(resources).not.toContain("grayscale");
  });

  it("keeps the Cross Road news card and night-only idle meteor safeguards", () => {
    expect(news).toContain("newsItems");
    expect(news).toContain("item.imageUrl");
    expect(news).toContain("const { data, isLoading }");
    expect(news).toContain("LOADING NEWS");
    expect(news).toContain("正在帶來最新的同行消息");
    expect(news).toContain("NO PUBLISHED NEWS");
    expect(meteor).toContain("IDLE_MS = 60_000");
    expect(meteor).toContain("METEOR_MS = 3_000");
    expect(meteor).toContain('sessionStorage.getItem("face-to-love-night-meteor-welcome")');
    expect(meteor).toContain('window.setTimeout(showMeteor, 700)');
    expect(meteor).toContain("idleTimer.current = window.setTimeout(showMeteor, IDLE_MS)");
    expect(meteor).toContain('theme !== "night"');
    expect(meteor).toContain("prefers-reduced-motion: reduce");
    expect(meteor).toContain("night-meteor__haze");
    expect(meteor).toContain("meteor-trail--near");
    expect(meteor).toContain("meteor-trail--quiet");
    expect(meteor).toContain("night-meteor__afterglow");
    expect(styles).toContain(".night-meteor");
    expect(styles).toContain("@keyframes nightSkyBreath");
    expect(styles).toContain("@keyframes nightAfterglow");
    expect(styles).toContain(".night-meteor__haze");
  });

  it("keeps pastor-revision media inside the existing admin preview and publish workflow", () => {
    expect(admin).toContain("hero-media");
    expect(admin).toContain('"what-we-do"');
    expect(admin).toContain("worship-music");
    expect(admin).toContain("team-joseph");
    expect(admin).toContain("team-hanyun");
    expect(admin).toContain("story-news");
    expect(admin).toContain("video-6");
    expect(admin).toContain("草稿圖片預覽");
    expect(admin).toContain("form.actionUrl");
    expect(managedPage).toContain("function asset");
    expect(home).toContain('asset("hero-media"');
    expect(whoWeAre).toContain('asset("about-media"');
    expect(resources).toContain('asset("story-news"');
  });
});
