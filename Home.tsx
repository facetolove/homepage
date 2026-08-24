import PublicPageLayout from "@/components/SiteLayout";
import { PageUnavailable } from "@/components/PublicPage";
import { homeContent } from "@/lib/faceToLoveContent";
import { useManagedPage } from "@/hooks/useManagedPage";
import { useI18n } from "@/lib/i18n";

export default function Home() {
  const { lang: selectedLanguage } = useI18n();
  const lang = selectedLanguage === "en" ? "en" : "zh";
  const { isEnabled, section, asset } = useManagedPage("home", lang);
  const hero = section("hero", { title: homeContent.title[lang], body: homeContent.lead[lang] });
  const mission = section("mission", { title: "Tell the Stories, and Be the Stories." });
  const heroMedia = asset("hero-media", { title: lang === "zh" ? "以敬拜，與世界相遇" : "Meeting the world through worship", imageUrl: "/manus-storage/hero-worship_99754323.webp" });

  return <PublicPageLayout>{!isEnabled ? <PageUnavailable title={lang === "zh" ? "此頁面暫未開放" : "This page is temporarily unavailable"} body={lang === "zh" ? "此內容目前正在整理中，請稍後再回來看看。" : "This content is being prepared. Please return again soon."} backLabel={lang === "zh" ? "回到首頁" : "Back Home"} /> : <>
    <section className="home-photo-hero relative isolate overflow-hidden border-b border-border text-white">
      <img src={heroMedia.imageUrl} alt={lang === "zh" ? "Face to Love 敬拜現場" : "Face to Love worship gathering"} className="absolute inset-0 -z-20 h-full w-full object-cover" style={{ objectPosition: "center 42%" }} />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(0,0,0,.90)_0%,rgba(0,0,0,.60)_44%,rgba(0,0,0,.08)_79%,rgba(0,0,0,.02)_100%)] md:bg-[linear-gradient(90deg,rgba(0,0,0,.84)_0%,rgba(0,0,0,.68)_34%,rgba(0,0,0,.16)_58%,rgba(0,0,0,.02)_78%)]" />
      <div className="container flex min-h-[min(700px,calc(100svh-74px))] items-end py-7 sm:min-h-[720px] sm:py-10 md:min-h-[760px] md:py-12">
        <div className="max-w-2xl pb-2 pt-10 sm:pb-5 md:pb-9">
          <p className="bw-eyebrow sacred-reveal text-white/72">{homeContent.eyebrow[lang]}</p>
          <p className="sacred-reveal sacred-delay-1 mt-4 text-[.64rem] font-semibold tracking-[.16em] text-white/65">{mission.title}</p>
          <h1 className="sacred-reveal sacred-delay-2 mt-5 max-w-[12ch] text-balance text-[clamp(2.25rem,10vw,2.7rem)] font-semibold leading-[1.08] tracking-[-.035em] text-white drop-shadow-[0_3px_18px_rgba(0,0,0,.72)] sm:max-w-none sm:text-5xl lg:text-6xl">{hero.title}<span className="mt-4 block font-sans text-sm font-semibold tracking-[.14em] sm:text-lg">FACE TO LOVE</span></h1>
          <div className="sacred-reveal sacred-delay-3 mt-7 max-w-xl border-l border-white/55 pl-5 sm:pl-6">
            <p className="text-base leading-8 text-white/92 drop-shadow-[0_2px_12px_rgba(0,0,0,.85)]">{hero.body}</p>
            <p className="mt-7 font-serif-tc text-2xl leading-snug text-white drop-shadow-[0_2px_14px_rgba(0,0,0,.85)] sm:text-[1.72rem]">{homeContent.story[lang]}</p>
          </div>
        </div>
      </div>
    </section>
  </>}</PublicPageLayout>;
}
