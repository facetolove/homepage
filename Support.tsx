import { ExternalLink, HeartHandshake } from "lucide-react";
import PublicPageLayout from "@/components/SiteLayout";
import { PageUnavailable, PublicPageHero, SectionHeading } from "@/components/PublicPage";
import { contactInformation } from "@/lib/faceToLoveContent";
import { useManagedPage } from "@/hooks/useManagedPage";
import { useI18n } from "@/lib/i18n";

export default function Support() {
  const { lang: selectedLanguage } = useI18n();
  const lang = selectedLanguage === "en" ? "en" : "zh";
  const { isEnabled, section } = useManagedPage("support", lang);
  const hero = section("hero", { title: lang === "zh" ? "讓愛的故事，持續被傳遞。" : "Help stories of love keep travelling.", body: lang === "zh" ? "你的每一份支持，都讓敬拜、音樂、培育與跨文化同行能夠持續發生。" : "Every gift helps worship, music, formation, and cross-cultural partnership continue." });
  const support = section("support-intro", { title: lang === "zh" ? "支持我們" : "Support Us", body: lang === "zh" ? "感謝每一位以禱告、連結與奉獻同行的夥伴。" : "Thank you to everyone who walks with us through prayer, connection, and giving." });
  const onlineGiving = section("online-giving", { title: lang === "zh" ? "線上支持" : "Give Online", body: lang === "zh" ? "可使用線上奉獻頁支持 Face to Love 事工。" : "You can support Face to Love through the secure online giving page." });
  return <PublicPageLayout>
    {!isEnabled ? <PageUnavailable title={lang === "zh" ? "此頁面暫未開放" : "This page is temporarily unavailable"} body={lang === "zh" ? "此內容目前正在整理中，請稍後再回來看看。" : "This content is being prepared. Please return again soon."} backLabel={lang === "zh" ? "回到首頁" : "Back Home"} /> : <>
      <PublicPageHero eyebrow="SUPPORT US · 支持我們" title={hero.title} lead={hero.body} />
      <section className="bw-page"><div className="container grid gap-12 py-20 lg:grid-cols-[.8fr_1.2fr]"><div><HeartHandshake size={30} strokeWidth={1.5} /><SectionHeading eyebrow="GIVE" title={support.title} lead={support.body} /></div><div className="bw-panel p-8 md:p-10"><p className="bw-eyebrow">ONLINE GIVING</p><h2 className="mt-5 text-3xl font-semibold">{onlineGiving.title}</h2><p className="mt-5 max-w-xl leading-8 text-foreground/70">{onlineGiving.body}</p><a className="bw-button bw-button-inverse mt-8" href={contactInformation.donation.url} target="_blank" rel="noreferrer">{lang === "zh" ? "前往線上奉獻" : "Give Online"}<ExternalLink size={15} /></a><div className="mt-12 border-t border-border pt-8"><p className="bw-eyebrow">BANK TRANSFER</p><div className="mt-5 grid gap-4 text-sm leading-7 text-foreground/75"><p><span className="font-semibold text-foreground">{lang === "zh" ? "銀行：" : "Bank: "}</span>{contactInformation.donation.bank[lang]}</p><p><span className="font-semibold text-foreground">{lang === "zh" ? "戶名：" : "Account Holder: "}</span>{contactInformation.donation.holder}</p><p><span className="font-semibold text-foreground">{lang === "zh" ? "帳號：" : "Account Number: "}</span>{contactInformation.donation.account}</p></div></div></div></div></section>
    </>}
  </PublicPageLayout>;
}
