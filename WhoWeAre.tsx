import PublicPageLayout from "@/components/SiteLayout";
import { PageUnavailable, PublicPageHero, SectionHeading } from "@/components/PublicPage";
import { teamMembers, whoWeAreContent } from "@/lib/faceToLoveContent";
import { useI18n } from "@/lib/i18n";
import { useManagedPage } from "@/hooks/useManagedPage";

export default function WhoWeAre() {
  const { lang: selectedLanguage } = useI18n();
  const lang = selectedLanguage === "en" ? "en" : "zh";
  const { isEnabled, section } = useManagedPage("who-we-are", lang);
  const hero = section("hero", { title: lang === "zh" ? "一群願意回應神邀請的人。" : "People who chose to answer God's invitation.", body: lang === "zh" ? "願我們始終保守一顆單純愛耶穌的心。" : "May we always keep a simple heart that loves Jesus." });
  const about = section("about", { title: whoWeAreContent.about.title[lang], body: whoWeAreContent.about.paragraphs[lang].join("\n\n") });
  const story = section("story", { title: whoWeAreContent.story.title[lang], body: whoWeAreContent.story.paragraphs[lang].join("\n\n") });
  const storySubtitle = section("story-subtitle", { title: whoWeAreContent.story.subtitle[lang] });
  const vision = section("vision", { title: whoWeAreContent.vision.title[lang], body: whoWeAreContent.vision.vision[lang] });
  const team = section("team", { title: lang === "zh" ? "以不同恩賜，一同述說同一份愛。" : "Different gifts, telling the same story of love." });

  return <PublicPageLayout>
    {!isEnabled ? <PageUnavailable title={lang === "zh" ? "此頁面暫未開放" : "This page is temporarily unavailable"} body={lang === "zh" ? "此內容目前正在整理中，請稍後再回來看看。" : "This content is being prepared. Please return again soon."} backLabel={lang === "zh" ? "回到首頁" : "Back Home"} /> : <>
      <PublicPageHero eyebrow="WHO WE ARE · 我們是誰" title={hero.title} lead={hero.body} />
      <section id="about" className="bw-page"><div className="container grid gap-10 py-20 lg:grid-cols-[.72fr_1.28fr]"><SectionHeading eyebrow="ABOUT US" title={about.title} /><div className="space-y-6 whitespace-pre-line text-base leading-8 text-foreground/76">{about.body}</div></div></section>
      <section id="story" className="bw-page border-y border-border bg-foreground text-background"><div className="container grid gap-10 py-20 lg:grid-cols-[.72fr_1.28fr]"><SectionHeading eyebrow="OUR STORY" title={story.title} lead={storySubtitle.title} /><div className="space-y-6 whitespace-pre-line text-base leading-8 text-background/76">{story.body}</div></div></section>
      <section id="vision" className="bw-page"><div className="container py-20"><SectionHeading eyebrow="VISION & MISSION" title={vision.title} lead={vision.body} /><div className="mt-14 grid divide-y divide-border border-y border-border md:grid-cols-2 md:divide-x md:divide-y-0">{whoWeAreContent.vision.pillars.map((pillar, index) => <article className="p-7 first:pl-0 md:py-9" key={pillar.title.en}><p className="text-xs font-bold tracking-[.18em] text-foreground/55">0{index + 1}</p><h3 className="mt-5 text-2xl font-semibold">{pillar.title[lang]}</h3><p className="mt-4 leading-8 text-foreground/72">{pillar.body[lang]}</p></article>)}</div></div></section>
      <section id="team" className="bw-page"><div className="container py-20"><SectionHeading eyebrow="OUR TEAM" title={team.title} /><div className="mt-14 grid gap-px border border-border bg-border lg:grid-cols-3">{teamMembers.map((member) => <article key={member.name.en} className="bg-background p-7 md:p-8"><p className="text-lg font-semibold">{member.name[lang]}</p><p className="mt-2 text-xs font-semibold leading-5 tracking-[.07em] text-foreground/58">{member.role[lang]}</p><p className="mt-7 leading-8 text-foreground/72">{member.body[lang]}</p></article>)}</div></div></section>
    </>}
  </PublicPageLayout>;
}
