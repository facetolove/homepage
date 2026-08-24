import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { annualVideos, fridayNightMessages } from "../client/src/lib/faceToLoveContent";
import { expectedTimelineTotals, ministryTimelines } from "../client/src/lib/ministryTimelineContent";

const root = resolve(import.meta.dirname, "..");
const support = readFileSync(resolve(root, "client/src/pages/Support.tsx"), "utf8");
const whoWeAre = readFileSync(resolve(root, "client/src/pages/WhoWeAre.tsx"), "utf8");
const resources = readFileSync(resolve(root, "client/src/pages/Resources.tsx"), "utf8");

describe("Face to Love Staging final content revision", () => {
  it("keeps every supplied event and historical summary across the four ministry timelines", () => {
    expect(ministryTimelines["worship-music"].entries).toHaveLength(expectedTimelineTotals["worship-music"].publishedEntries);
    expect(ministryTimelines.training.entries).toHaveLength(expectedTimelineTotals.training.publishedEntries);
    expect(ministryTimelines.mission.entries).toHaveLength(expectedTimelineTotals.mission.publishedEntries);
    expect(ministryTimelines.events.entries).toHaveLength(expectedTimelineTotals.events.publishedEntries);

    expect(expectedTimelineTotals.sourceEventCount).toBe(77);
    expect(expectedTimelineTotals.publishedEventCount).toBe(77);
    expect(Object.values(ministryTimelines).flatMap((timeline) => timeline.entries)).toHaveLength(expectedTimelineTotals.publishedEventCount);
    expect(Object.values(ministryTimelines).flatMap((timeline) => timeline.summaries)).toHaveLength(17);
    expect(ministryTimelines["worship-music"].entries.find((entry) => entry.title.zh.includes("《起行》專輯全球上架"))?.links).toHaveLength(3);
  });

  it("keeps source links with their original events and puts all seven Friday Night messages in Resources", () => {
    expect(ministryTimelines["worship-music"].entries.some((entry) => entry.links.some((link) => link.href.includes("youtu.be/nHT2SP-53jA")))).toBe(true);
    expect(ministryTimelines.training.entries.some((entry) => entry.links.some((link) => link.href.includes("66lDqp85LwU")))).toBe(true);
    expect(ministryTimelines.mission.entries.some((entry) => entry.links.some((link) => link.href.includes("aijOPnDF6FA")))).toBe(true);
    expect(ministryTimelines.events.entries.some((entry) => entry.links.some((link) => link.href.includes("j-SZtT1jASg")))).toBe(true);
    expect(Object.values(ministryTimelines).flatMap((timeline) => [...timeline.entries, ...timeline.summaries]).flatMap((item) => item.links).every((link) => !link.href.includes("【") && !link.href.includes("】"))).toBe(true);
    expect(fridayNightMessages).toHaveLength(7);
    expect(fridayNightMessages.at(-1)).toMatchObject({ date: "115/4/3", platform: "Facebook" });
    expect(fridayNightMessages.at(-1)?.url).toBeUndefined();
    expect(resources).toContain('id="messages"');
    expect(resources).toContain("fridayNightMessages.map");
  });

  it("uses an expanded approved video pool while showing exactly six rotating cards", () => {
    expect(annualVideos).toHaveLength(11);
    expect(annualVideos.every((video) => video.url.startsWith("http") && video.thumbnailUrl.startsWith("/manus-storage/"))).toBe(true);
    expect(resources).toContain("shuffledVideoOrder");
    expect(resources).toContain(".slice(0, 6)");
    expect(resources).toContain("href={video.displayActionUrl || video.url}");
  });

  it("uses the supplied sunset photo as an integrated full-bleed support composition and keeps story copy separate from full character imagery", () => {
    expect(support).toContain("support-us-bg_78eec6bc.jpg");
    expect(support).toContain("bg-[linear-gradient(90deg,rgba(7,9,10,.78)");
    expect(support).toContain("text-white/90");
    expect(support).not.toContain("bg-background/86");
    expect(support).not.toContain("backdrop-blur-sm");
    expect(whoWeAre).toContain('id="story" className="border-y border-border lg:hidden"');
    expect(whoWeAre).toContain("object-contain");
    expect(whoWeAre).toContain('id="story-desktop" className="hidden border-y border-border bg-background lg:block"');
    expect(whoWeAre).toContain('grid-cols-[1.05fr_.95fr]');
    expect(whoWeAre).toContain('className="h-full w-full object-contain"');
  });
});
