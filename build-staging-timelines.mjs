import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = path.join(root, "docs", "source-final-ministry-timeline-2026-08-19.txt");
const outputPath = path.join(root, "client", "src", "lib", "ministryTimelineContent.ts");

const metas = {
  "worship-music": {
    eyebrow: { zh: "WORSHIP & MUSIC · 敬拜與音樂", en: "WORSHIP & MUSIC" },
    title: { zh: "把每一首歌，寫成回應。", en: "Writing every song as a response." },
    lead: { zh: "從原創敬拜、專輯製作、現場敬拜到 Cover，每一段紀錄都保留了以音樂回應神的足跡。", en: "From original worship and album production to live worship and covers, each record preserves a musical response to God." },
    imageUrl: "/manus-storage/ministry-worship_abcef1a6.webp",
    imagePosition: "center 38%",
    summaryTitle: { zh: "重點成果", en: "Key Milestones" },
  },
  training: {
    eyebrow: { zh: "TRAINING · 培訓", en: "TRAINING" },
    title: { zh: "為敬拜者，預備一個成長的空間。", en: "Making room for worshippers to grow." },
    lead: { zh: "敬拜訓練、創作課程與敬拜訪談，讓恩賜與生命在同行中慢慢成熟。", en: "Worship training, creative courses, and conversations help gifts and lives mature in community." },
    imageUrl: "/manus-storage/ministry-training_009a9c47.jpg",
    imagePosition: "center 30%",
    summaryTitle: { zh: "重點成果", en: "Key Milestones" },
  },
  mission: {
    eyebrow: { zh: "MISSION & CROSS-CULTURAL · 宣教與跨文化", en: "MISSION & CROSS-CULTURAL" },
    title: { zh: "走向不同的地方，也走向彼此。", en: "Going to different places, and toward one another." },
    lead: { zh: "從國際交流、國內連結到福音外展，與教會及社區一起分享基督的愛。", en: "From international exchange and local connection to Gospel outreach, we share Christ's love with churches and communities." },
    imageUrl: "/manus-storage/ministry-mission-web_bdb4e109.jpg",
    imagePosition: "center 55%",
    summaryTitle: { zh: "重點成果", en: "Key Milestones" },
  },
  events: {
    eyebrow: { zh: "EVENTS · 活動", en: "EVENTS" },
    title: { zh: "讓聚集成為故事，也成為見證。", en: "Gatherings become stories, and stories become witness." },
    lead: { zh: "音樂會、敬拜聚集、特會與跨教會活動，讓不同世代在真實故事中相遇。", en: "Concerts, worship gatherings, conferences, and interchurch events create encounters across generations through true stories." },
    imageUrl: "/manus-storage/ministry-events_8cca0c01.jpg",
    imagePosition: "center 30%",
    summaryTitle: { zh: "歷年重要活動", en: "Historical Highlights" },
  },
};

const sectionMap = new Map([
  ["一、", "worship-music"],
  ["二、", "training"],
  ["三、", "mission"],
  ["四、", "events"],
  ["五、", "messages"],
]);

const urlPattern = /https?:\/\/[^\s【】]+/g;
const localized = (value) => ({ zh: value, en: value });
const platformFor = (url) => url.includes("facebook.com") ? "Facebook" : "YouTube";

function parseDateAndTitle(value) {
  const match = value.match(/^(\d{3}(?:[-–]\d{3})?)(?:年)?(?:\/([^\s]+))?\s*(.*)$/);
  if (!match) return { year: "", date: "", title: value };
  const [, year, dated, title] = match;
  return { year: year.replace("-", "–"), date: (dated || "").trim(), title: title.replace(/^[:：]\s*/, "").trim() };
}

function parseLinks(value) {
  const urls = [...value.matchAll(urlPattern)].map((match) => match[0]);
  return urls.map((url, index) => ({ label: urls.length === 1 ? platformFor(url) : `${platformFor(url)} ${index + 1}`, href: url }));
}

function cleanTitle(value) {
  return value
    .replace(urlPattern, "")
    .replace(/\b(?:YouTube|Facebook|FB)[:：]?/gi, "")
    .replace(/[／/、]\s*(?=[／/、]|$)/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

const raw = await readFile(sourcePath, "utf8");
const groups = Object.fromEntries(Object.keys(metas).map((key) => [key, { entries: [], summaries: [] }]));
let section = null;
let mode = "entries";
let activeEntry = null;

for (const originalLine of raw.split(/\r?\n/)) {
  const line = originalLine.trim();
  if (!line) continue;

  for (const [prefix, key] of sectionMap) {
    if (line.startsWith(prefix)) {
      section = key;
      mode = "entries";
      activeEntry = null;
      break;
    }
  }
  if (!section) continue;
  if (line === "重點成果" || line === "歷年重要活動") {
    mode = "summaries";
    activeEntry = null;
    continue;
  }
  if (section === "messages") continue;

  if (line.startsWith("- ")) {
    const sourceValue = line.slice(2).trim();
    const { year, date, title } = parseDateAndTitle(sourceValue);
    const item = {
      year,
      date,
      title: localized(cleanTitle(title)),
      links: parseLinks(sourceValue),
    };
    groups[section][mode].push(item);
    activeEntry = mode === "entries" ? item : null;
    continue;
  }

  if (activeEntry && /^\d+\.\s/.test(line)) {
    const nestedTitle = line.replace(/^\d+\.\s*/, "");
    activeEntry.links.push(...parseLinks(nestedTitle).map((link) => ({ ...link, label: cleanTitle(nestedTitle).replace(urlPattern, "").trim() || link.label })));
  }
}

const timelines = Object.fromEntries(Object.entries(metas).map(([key, meta]) => [key, {
  ...meta,
  entries: groups[key].entries,
  summaries: groups[key].summaries,
}]));

const sourceLinkCount = Object.values(groups).flatMap((group) => [...group.entries, ...group.summaries]).reduce((count, item) => count + item.links.length, 0);
const expectedTimelineTotals = {
  "worship-music": { sourceEntries: 30, publishedEntries: 30, summaries: 5, nestedAlbumLinks: 3 },
  training: { sourceEntries: 12, publishedEntries: 12, summaries: 1, nestedAlbumLinks: 0 },
  mission: { sourceEntries: 21, publishedEntries: 21, summaries: 5, nestedAlbumLinks: 0 },
  events: { sourceEntries: 14, publishedEntries: 14, summaries: 6, nestedAlbumLinks: 0 },
  sourceEventCount: 77,
  publishedEventCount: 77,
  sourceLinkCount,
};

const output = `// Generated from docs/source-final-ministry-timeline-2026-08-19.txt. Do not manually remove source entries.\n\nexport type MinistryTimelineKey = "worship-music" | "training" | "mission" | "events";\ntype Localized = { zh: string; en: string };\nexport type TimelineLink = { label: string; href: string };\nexport type TimelineItem = { year: string; date: string; title: Localized; links: TimelineLink[] };\ntype TimelineData = { eyebrow: Localized; title: Localized; lead: Localized; imageUrl: string; imagePosition: string; summaryTitle: Localized; entries: TimelineItem[]; summaries: TimelineItem[] };\n\nexport const ministryTimelines: Record<MinistryTimelineKey, TimelineData> = ${JSON.stringify(timelines, null, 2)};\n\nexport const expectedTimelineTotals = ${JSON.stringify(expectedTimelineTotals, null, 2)} as const;\n`;

await writeFile(outputPath, output, "utf8");
console.log(`Generated ${outputPath}: ${Object.values(groups).reduce((sum, group) => sum + group.entries.length, 0)} event entries, ${Object.values(groups).reduce((sum, group) => sum + group.summaries.length, 0)} summaries, ${sourceLinkCount} source links.`);
