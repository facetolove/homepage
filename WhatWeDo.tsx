import PublicPageLayout from "@/components/SiteLayout";
import { PageUnavailable, PublicPageHero } from "@/components/PublicPage";
import { ministryAreas } from "@/lib/faceToLoveContent";
import { useI18n } from "@/lib/i18n";
import { useManagedPage } from "@/hooks/useManagedPage";

export default function WhatWeDo() {
  const { lang: selectedLanguage } = useI18n();
  const lang = selectedLanguage === "en" ? "en" : "zh";
  const { isEnabled, section } = useManagedPage("what-we-do", lang);
  const hero = section("hero", { title: lang === "zh" ? "讓敬拜成為生命對神的回應。" : "Making worship a life-giving response to God.", body: lang === "zh" ? "音樂、培訓、跨文化同行與聚集，都是我們在每個季節裡回應呼召的方式。" : "Music, formation, cross-cultural partnership, and gatherings are ways we respond to our calling in every season." });
  return <PublicPageLayout>
    {!isEnabled ? <PageUnavailable title={lang === "zh" ? "此頁面暫未開放" : "This page is temporarily unavailable"} body={lang === "zh" ? "此內容目前正在整理中，請稍後再回來看看。" : "This content is being prepared. Please return again soon."} backLabel={lang === "zh" ? "回到首頁" : "Back Home"} /> : <>
      <PublicPageHero eyebrow="WHAT WE DO · 我們在做的事" title={hero.title} lead={hero.body} />
      <section className="bw-page"><div className="container py-20"><div className="mb-12 max-w-2xl"><p className="bw-eyebrow">THE WORK WE ARE CALLED TO</p><h2 className="mt-4 text-3xl font-semibold sm:text-4xl">{lang === "zh" ? "在每個季節，忠心回應。" : "Faithfully responding in every season."}</h2><p className="mt-5 leading-8 text-foreground/72">{lang === "zh" ? "點選一項事工，回看神如何在每個地方、每個人與每個季節裡帶領我們同行。" : "Choose a ministry to trace how God has led us through places, people, and seasons."}</p></div><div className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">{ministryAreas.map((area) => { const content = section(area.key, { title: area.title[lang], body: area.body[lang] }); return <a key={area.key} href={area.href} aria-label={lang === "zh" ? `開啟${content.title}大事記` : `Open ${content.title} timeline`} className="group block overflow-hidden bg-background transition-colors hover:bg-muted focus-visible:relative focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-foreground"><img src={area.imageUrl} alt={area.imageAlt[lang]} className="mobile-media-wide aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03] group-focus-visible:scale-[1.03]" style={{ objectPosition: area.imagePosition }} /><div className="p-7"><p className="text-xs font-bold tracking-[.18em] text-foreground/50">•</p><h3 className="mt-7 text-xl font-semibold">{content.title}</h3><p className="mt-4 text-sm leading-7 text-foreground/70">{content.body}</p></div></a>; })}</div></div></section>
    </>}
  </PublicPageLayout>;
}
