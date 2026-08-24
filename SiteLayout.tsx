import { Link, useLocation } from "wouter";
import { Globe2, LogIn, Menu, Moon, Sun, X } from "lucide-react";
import { ReactNode, useEffect, useState } from "react";
import BrandLogo from "@/components/BrandLogo";
import { languageNames, Language, useI18n } from "@/lib/i18n";
import { trpc } from "@/lib/trpc";
import { useTheme } from "@/contexts/ThemeContext";

const routes = [["/", "home", "home"], ["/who-we-are", "whoWeAre", "who-we-are"], ["/what-we-do", "whatWeDo", "what-we-do"], ["/resources", "resourceLibrary", "resources"], ["/news", "news", "news"], ["/support", "supportUs", "support"], ["/contact", "contact", "contact"]] as const;

export default function SiteLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const { data: managedContent } = trpc.content.public.useQuery(undefined, { retry: false, staleTime: 30_000 });
  const showJapanese = managedContent?.settings.find((setting) => setting.settingKey === "showJapanese")?.settingValue === "true";
  const languages: Language[] = showJapanese ? ["zh", "en", "ja"] : ["zh", "en"];
  useEffect(() => {
    if (!showJapanese && lang === "ja") setLang("zh");
  }, [lang, setLang, showJapanese]);
  const modeLabel = theme === "morning" ? t("night") : t("morning");
  const adminLabel = lang === "en" ? "Admin login" : lang === "ja" ? "管理ログイン" : "管理登入";
  const isHome = location === "/";
  const visibleRoutes = routes.filter(([, , slug]) => {
    const configuration = managedContent?.pageConfigurations.find((entry) => entry.slug === slug);
    return !configuration || (configuration.isEnabled === 1 && configuration.showInNavigation === 1);
  });

  return <div className="f2l-site relative min-h-screen overflow-x-clip">
    <div className="site-atmosphere" aria-hidden />
    <header className="sticky top-0 z-50 border-b border-border/90 bg-background/95 backdrop-blur-xl">
      <div className="container flex h-[74px] items-center justify-between gap-4">
        <Link href="/" onClick={() => setMenuOpen(false)}><BrandLogo /></Link>
        <nav className="hidden items-center gap-4 xl:flex" aria-label="主要導航">{visibleRoutes.map(([path, key]) => <Link key={path} href={path} className={`nav-link ${location === path ? "nav-link-active" : ""}`}>{t(key)}</Link>)}</nav>
        <div className="hidden items-center gap-2 xl:flex"><Link href="/admin" className="admin-entry" aria-label={adminLabel}><LogIn size={15} /><span>{adminLabel}</span></Link><div className="flex border border-border p-1" aria-label={t("language")}>{languages.map((code) => <button key={code} onClick={() => setLang(code)} className={`language-pill ${lang === code ? "language-pill-active" : ""}`}>{languageNames[code]}</button>)}</div><button onClick={toggleTheme} className="theme-toggle" aria-label={modeLabel}>{theme === "morning" ? <Moon size={16} /> : <Sun size={16} />}<span>{modeLabel}</span></button></div>
        <button className="flex h-10 w-10 items-center justify-center border border-border xl:hidden" onClick={() => setMenuOpen((value) => !value)} aria-label={menuOpen ? t("closeMenu") : t("openMenu")}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
      {menuOpen ? <div className="border-t border-border bg-background px-5 py-5 xl:hidden"><nav className="flex flex-col gap-1">{visibleRoutes.map(([path, key]) => <Link key={path} href={path} onClick={() => setMenuOpen(false)} className={`mobile-nav-link ${location === path ? "mobile-nav-link-active" : ""}`}>{t(key)}</Link>)}<Link href="/admin" onClick={() => setMenuOpen(false)} className="mobile-admin-entry"><LogIn size={19} />{adminLabel}</Link></nav><div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4"><div className="flex items-center gap-1"><Globe2 size={18} />{languages.map((code) => <button key={code} onClick={() => setLang(code)} className={`language-pill ${lang === code ? "language-pill-active" : ""}`}>{languageNames[code]}</button>)}</div><button onClick={toggleTheme} className="theme-toggle">{theme === "morning" ? <Moon size={16} /> : <Sun size={16} />}<span>{modeLabel}</span></button></div></div> : null}
    </header>
    <main className="relative z-10">{children}</main>
    <footer className={`site-footer relative z-10 ${isHome ? "mt-0" : "mt-20"} border-t border-border px-5 py-14`}><div className="container grid gap-10 md:grid-cols-[1.2fr_1fr]"><div><BrandLogo /><p className="mt-6 max-w-xl text-sm leading-7 text-current/70">{t("footerMission")}</p><p className="mt-4 font-serif-tc text-base">Tell the Stories, and Be the Stories.</p></div><div className="grid gap-6 text-sm sm:grid-cols-2"><div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em]">{t("connect")}</p><a className="footer-link break-all" href="mailto:facetolove.taiwan@gmail.com">facetolove.taiwan@gmail.com</a><a className="footer-link" href="https://www.instagram.com/facetolove.taiwan" target="_blank" rel="noreferrer">Instagram</a><a className="footer-link" href="https://www.facebook.com/facetolove.tw" target="_blank" rel="noreferrer">Facebook</a><Link href="/admin" className="footer-link mt-3 inline-flex items-center gap-2"><LogIn size={15} />{adminLabel}</Link></div><div><p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em]">Face to Love Ministry</p><p className="leading-7 text-current/70">Worship & Music<br />Training<br />Mission & Cross-Cultural</p></div></div></div><div className="container mt-12 border-t border-current/20 pt-5 text-xs text-current/60">© 2026 Face to Love. {t("rights")}</div></footer>
  </div>;
}
