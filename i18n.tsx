import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";

export type Language = "zh" | "en" | "ja";

const copy = {
  zh: {
    home: "首頁", about: "關於我們", events: "活動訊息", resources: "影音內容", contact: "聯絡我們", contribute: "資料提交", admin: "管理後台",
    whoWeAre: "我們是誰", whatWeDo: "我們在做的事", news: "最新消息", supportUs: "支持我們", resourceLibrary: "資源",
    morning: "晨日", night: "安夜", language: "語言", openMenu: "開啟選單", closeMenu: "關閉選單",
    mission: "跨越語言與文化，把愛唱進世界。", story: "Tell the Stories, and Be the Stories.",
    explore: "認識我們", listen: "聆聽作品", upcoming: "建堂日 · 2026.09.04", days: "天後，讓我們一同見證新的篇章。",
    watch: "觀看與聆聽", connect: "與我們聯絡", support: "奉獻支持", learnMore: "了解更多", share: "分享這份喜樂",
    since: "自 2021 年起，以音樂、影像與創意，讓更多人遇見愛的真諦。", menuTitle: "Face to Love",
    footerMission: "以音樂、藝文與跨文化合作，見證愛能越過一切界線。", rights: "版權所有。",
    backToSite: "回到網站", signIn: "登入管理", signOut: "登出", dashboard: "內容總覽", content: "內容管理",
  },
  en: {
    home: "Home", about: "About", events: "Events", resources: "Music & Media", contact: "Contact", contribute: "Submit Content", admin: "Admin",
    whoWeAre: "Who We Are", whatWeDo: "What We Do", news: "News", supportUs: "Support Us", resourceLibrary: "Resources",
    morning: "Morning", night: "Night", language: "Language", openMenu: "Open menu", closeMenu: "Close menu",
    mission: "Singing love into the world, across languages and cultures.", story: "Tell the Stories, and Be the Stories.",
    explore: "Our Story", listen: "Listen to the Music", upcoming: "Building Day · 2026.09.04", days: "days until we witness a new chapter together.",
    watch: "Watch & Listen", connect: "Connect With Us", support: "Give in Support", learnMore: "Learn More", share: "Share This Joy",
    since: "Since 2021, we have used music, image, and imagination to help more people encounter the true meaning of love.", menuTitle: "Face to Love",
    footerMission: "Through music, arts, and cross-cultural collaboration, we witness a love that crosses every boundary.", rights: "All rights reserved.",
    backToSite: "Back to site", signIn: "Sign in to manage", signOut: "Sign out", dashboard: "Content overview", content: "Content management",
  },
  ja: {
    home: "ホーム", about: "私たちについて", events: "イベント", resources: "音楽・映像", contact: "お問い合わせ", contribute: "資料を送る", admin: "管理",
    whoWeAre: "私たちについて", whatWeDo: "私たちの働き", news: "ニュース", supportUs: "支援する", resourceLibrary: "リソース",
    morning: "晨日", night: "安夜", language: "言語", openMenu: "メニューを開く", closeMenu: "メニューを閉じる",
    mission: "言葉と文化を越えて、愛を世界へ歌い届けます。", story: "Tell the Stories, and Be the Stories.",
    explore: "私たちの歩み", listen: "音楽を聴く", upcoming: "建堂日 · 2026.09.04", days: "日後、新しい章をともに見届けます。",
    watch: "観る・聴く", connect: "つながる", support: "献金で支える", learnMore: "もっと見る", share: "この喜びを分かち合う",
    since: "2021年から、音楽、映像、創造性を通して、より多くの人が愛の真実に出会えるよう歩んでいます。", menuTitle: "Face to Love",
    footerMission: "音楽、芸術、異文化協働を通して、すべての境界を越える愛を証しします。", rights: "無断転載を禁じます。",
    backToSite: "サイトへ戻る", signIn: "管理にログイン", signOut: "ログアウト", dashboard: "コンテンツ概要", content: "コンテンツ管理",
  },
} as const;

type CopyKey = keyof typeof copy.zh;
type I18nValue = { lang: Language; setLang: (language: Language) => void; t: (key: CopyKey) => string };
const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem("face-to-love-language") as Language) || "zh");

  useEffect(() => {
    localStorage.setItem("face-to-love-language", lang);
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: (key: CopyKey) => copy[lang][key] }), [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used within I18nProvider");
  return context;
}

export const languageNames: Record<Language, string> = { zh: "中文", en: "EN", ja: "日本語" };
