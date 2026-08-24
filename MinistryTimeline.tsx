import PublicPageLayout from "@/components/SiteLayout";
import { PageUnavailable, TextLink } from "@/components/PublicPage";
import { ministryTimelines, type MinistryTimelineKey } from "@/lib/ministryTimelineContent";
import { useI18n } from "@/lib/i18n";
import { useLocation } from "wouter";

const supportedKeys: MinistryTimelineKey[] = ["worship-music", "training", "mission", "events"];

export default function MinistryTimeline() {
  const [location] = useLocation();
  const { lang: selectedLanguage } = useI18n();
  const lang = selectedLanguage === "en" ? "en" : "zh";
  const lastPathPart = location.split("/").filter(Boolean).pop();
  const ministryKey = supportedKeys.find((key) => key === lastPathPart);
  const timeline = ministryKey ? ministryTimelines[ministryKey] : undefined;

  return <PublicPageLayout>{!timeline ? <PageUnavailable title={lang === "zh" ? "找不到這個事工大事記" : "This ministry timeline is unavailable"} body={lang === "zh" ? "請從「我們在做的事」重新選擇一項事工。" : "Please choose a ministry again from What We Do."} backLabel={lang === "zh" ? "回到我們在做的事" : "Back to What We Do"} /> : <>
    <section className="ministry-timeline-hero relative isolate overflow-hidden border-b border-border text-white"><img src={timeline.imageUrl} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" style={{ objectPosition: timeline.imagePosition }} /><div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,.82)_0%,rgba(0,0,0,.52)_48%,rgba(0,0,0,.18)_100%)]" /><div className="container flex min-h-[520px] items-end py-16 md:py-24"><div className="max-w-3xl"><p className="bw-eyebrow text-white/70">{timeline.eyebrow[lang]}</p><h1 className="mt-6 text-5xl font-semibold leading-[1.08] tracking-[-.035em] sm:text-6xl lg:text-7xl">{timeline.title[lang]}</h1><p className="mt-8 max-w-2xl text-base leading-8 text-white/85 md:text-lg">{timeline.lead[lang]}</p><div className="mt-10"><a href="/what-we-do" className="inline-flex border-b border-white/75 pb-1 text-sm font-semibold tracking-[.04em] text-white transition-opacity hover:opacity-60">{lang === "zh" ? "回到我們在做的事" : "Back to What We Do"} ↗</a></div></div></div></section>
    <section className="bw-page"><div className="container py-20 md:py-28"><div className="mb-12 max-w-2xl"><p className="bw-eyebrow">TIMELINE · 大事記</p><h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{lang === "zh" ? "每一段同行，都留下一個記號。" : "Every shared step leaves a marker."}</h2></div><ol className="border-l border-border">{timeline.entries.map((entry) => <li key={`${entry.year}-${entry.date}-${entry.title.zh}`} className="relative ml-0 grid gap-5 border-b border-border py-8 pl-7 md:grid-cols-[7.5rem_minmax(0,1fr)_auto] md:gap-8 md:pl-10"><span className="absolute -left-[5px] top-10 h-2.5 w-2.5 rounded-full bg-foreground" /><div className="text-sm font-semibold tracking-[.12em] text-foreground/55"><p>{entry.year}</p><p className="mt-1 text-xs font-normal tracking-[.08em]">{entry.date}</p></div><div><h3 className="text-2xl font-semibold leading-snug">{entry.title[lang]}</h3>{entry.location ? <p className="mt-3 text-sm font-semibold tracking-[.06em] text-foreground/55">{entry.location[lang]}</p> : null}<p className="mt-4 max-w-2xl leading-8 text-foreground/74">{entry.detail[lang]}</p></div>{entry.href ? <a href={entry.href} target="_blank" rel="noreferrer" className="bw-button h-fit w-fit whitespace-nowrap">{lang === "zh" ? "觀看／聆聽" : "Watch / Listen"}</a> : null}</li>)}</ol></div></section>
  </>}</PublicPageLayout>;
}
