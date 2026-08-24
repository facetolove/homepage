import PublicPageLayout from "@/components/SiteLayout";
import { PageUnavailable, PublicPageHero, TextLink } from "@/components/PublicPage";
import { useManagedPage } from "@/hooks/useManagedPage";
import { useI18n } from "@/lib/i18n";
import { trpc } from "@/lib/trpc";

export default function News() {
  const { lang: selectedLanguage } = useI18n();
  const lang = selectedLanguage === "en" ? "en" : "zh";
  const { isEnabled, section } = useManagedPage("news", lang);
  const hero = section("hero", { title: lang === "zh" ? "正在發生的事，會在合適的時候被述說。" : "What is happening will be shared at the right time.", body: lang === "zh" ? "每一段新的同行、聚集與見證，都會在預備好時與你分享。" : "Every new gathering, shared journey, and testimony will be shared when it is ready." });
  const emptyState = section("empty-state", { title: lang === "zh" ? "目前尚無公開消息。" : "There is no published news yet.", body: lang === "zh" ? "請之後再回來看看，或從資源頁探索已分享的音樂、影片與故事。" : "Please return again soon, or explore music, videos, and stories in Resources." });
  const { data, isLoading } = trpc.content.public.useQuery(undefined, { retry: false, staleTime: 30_000 });
  const announcements = data?.announcements ?? [];
  const events = data?.events ?? [];
  const newsItems = [
    ...events.map((item) => ({ id: `event-${item.id}`, kind: "event" as const, date: item.eventAt || item.createdAt, title: lang === "en" ? item.titleEn || item.titleZh : item.titleZh, body: lang === "en" ? item.descriptionEn || item.descriptionZh : item.descriptionZh, imageUrl: item.imageUrl, actionUrl: item.externalUrl })),
    ...announcements.map((item) => ({ id: `announcement-${item.id}`, kind: "announcement" as const, date: item.startsAt || item.createdAt, title: lang === "en" ? item.titleEn || item.titleZh : item.titleZh, body: lang === "en" ? item.bodyEn || item.bodyZh : item.bodyZh, imageUrl: undefined, actionUrl: item.actionUrl })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const actionLabel = (url: string) => {
    const isNavigation = /google\.(com|[a-z.]+)\/maps|maps\.apple\.com/i.test(url);
    if (lang === "zh") return isNavigation ? "開啟導航" : "開啟活動連結";
    return isNavigation ? "Open directions" : "Open event link";
  };
  return <PublicPageLayout>
    {!isEnabled ? <PageUnavailable title={lang === "zh" ? "此頁面暫未開放" : "This page is temporarily unavailable"} body={lang === "zh" ? "此內容目前正在整理中，請稍後再回來看看。" : "This content is being prepared. Please return again soon."} backLabel={lang === "zh" ? "回到首頁" : "Back Home"} /> : <>
      <PublicPageHero eyebrow="NEWS · 最新消息" title={hero.title} lead={hero.body} />
      <section className="bw-page"><div className="container py-20">{isLoading ? <div className="mx-auto max-w-2xl border-y border-border py-16 text-center" aria-live="polite"><p className="bw-eyebrow">LOADING NEWS</p><p className="mt-5 text-lg leading-8 text-foreground/68">{lang === "zh" ? "正在帶來最新的同行消息…" : "Bringing the latest shared moments…"}</p></div> : newsItems.length === 0 ? <div className="mx-auto max-w-2xl border-y border-border py-16 text-center"><p className="bw-eyebrow">NO PUBLISHED NEWS</p><h2 className="mt-5 text-3xl font-semibold">{emptyState.title}</h2><p className="mx-auto mt-5 max-w-lg leading-8 text-foreground/68">{emptyState.body}</p><div className="mt-8"><TextLink href="/resources" label={lang === "zh" ? "探索資源" : "Explore Resources"} /></div></div> : <div className="grid gap-10">{newsItems.map((item) => <article className={`overflow-hidden border border-border bg-background ${item.imageUrl ? "grid md:grid-cols-[minmax(19rem,.92fr)_1.08fr]" : "p-7 md:p-10"}`} key={item.id}>{item.imageUrl ? <figure className="flex aspect-[4/5] items-center justify-center bg-black p-3 md:aspect-auto md:min-h-[590px] md:p-5"><img src={item.imageUrl} alt={item.title} className="h-full w-full object-contain" /></figure> : null}<div className={item.imageUrl ? "flex flex-col justify-center p-7 md:p-12" : ""}><div className="flex flex-wrap items-center gap-3"><p className="text-sm text-foreground/55">{new Date(item.date).toLocaleDateString(lang === "zh" ? "zh-TW" : "en-US")}</p><span className="border border-border px-2 py-1 text-[.62rem] font-semibold tracking-[.12em] text-foreground/58">{item.kind === "event" ? (lang === "zh" ? "活動" : "EVENT") : (lang === "zh" ? "消息" : "NEWS")}</span></div><h2 className="mt-5 text-3xl font-semibold leading-snug md:text-4xl">{item.title}</h2>{item.body ? <p className="mt-7 whitespace-pre-line leading-8 text-foreground/72">{item.body}</p> : null}{item.actionUrl ? <div className="mt-9"><a className="bw-button" href={item.actionUrl} target="_blank" rel="noreferrer">{actionLabel(item.actionUrl)}</a></div> : null}</div></article>)}</div>}</div></section>
    </>}
  </PublicPageLayout>;
}
