import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "wouter";

export function PublicPageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="sacred-page-hero bw-page border-b border-border">
      <div className="container grid min-h-[300px] items-end gap-8 py-16 md:min-h-[360px] md:py-20 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <p className="bw-eyebrow">{eyebrow}</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.12] tracking-[-0.03em] sm:text-6xl lg:text-7xl">{title}</h1>
        </div>
        {lead ? <p className="sacred-hero-rule max-w-xl border-l border-foreground/30 pl-5 text-base leading-8 text-foreground/72 md:text-lg">{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return <div className="max-w-3xl"><p className="bw-eyebrow">{eyebrow}</p><h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.02em] sm:text-4xl">{title}</h2>{lead ? <p className="mt-5 text-base leading-8 text-foreground/72">{lead}</p> : null}</div>;
}

export function PageUnavailable({ title, body, backLabel }: { title: string; body: string; backLabel: string }) {
  return <section className="bw-page"><div className="container py-28"><div className="max-w-xl border-y border-border py-12"><p className="bw-eyebrow">TEMPORARILY UNAVAILABLE</p><h1 className="mt-4 text-4xl font-semibold">{title}</h1><p className="mt-5 leading-8 text-foreground/72">{body}</p><Link href="/" className="bw-button mt-8">{backLabel}</Link></div></div></section>;
}

export function TextLink({ href, label, external = false }: { href: string; label: string; external?: boolean }) {
  const className = "sacred-text-link inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-semibold";
  return external ? <a className={className} href={href} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={15} /></a> : <Link className={className} href={href}>{label}<ArrowUpRight size={15} /></Link>;
}
