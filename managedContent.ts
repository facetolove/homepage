export type FallbackSection = { title: string; body?: string };
export type ManagedSectionRecord = {
  pageSlug: string;
  sectionKey: string;
  titleZh: string;
  titleEn?: string | null;
  bodyZh?: string | null;
  bodyEn?: string | null;
  imageUrl?: string | null;
  actionLabelZh?: string | null;
  actionLabelEn?: string | null;
  actionUrl?: string | null;
  isEnabled: number;
};

export type ManagedAssetFallback = FallbackSection & {
  imageUrl?: string;
  actionUrl?: string;
  actionLabel?: string;
};

export function resolveManagedSection({
  sections,
  pageSlug,
  sectionKey,
  lang,
  fallback,
}: {
  sections?: ManagedSectionRecord[];
  pageSlug: string;
  sectionKey: string;
  lang: "zh" | "en";
  fallback: FallbackSection;
}): FallbackSection {
  const stored = sections?.find((entry) => entry.pageSlug === pageSlug && entry.sectionKey === sectionKey);
  if (!stored || stored.isEnabled !== 1) return fallback;
  return {
    title: lang === "en" ? stored.titleEn || stored.titleZh : stored.titleZh,
    body: lang === "en" ? stored.bodyEn || stored.bodyZh || undefined : stored.bodyZh || undefined,
  };
}

export function resolveManagedAsset({
  sections,
  pageSlug,
  sectionKey,
  lang,
  fallback,
}: {
  sections?: ManagedSectionRecord[];
  pageSlug: string;
  sectionKey: string;
  lang: "zh" | "en";
  fallback: ManagedAssetFallback;
}): ManagedAssetFallback {
  const stored = sections?.find((entry) => entry.pageSlug === pageSlug && entry.sectionKey === sectionKey);
  if (!stored || stored.isEnabled !== 1) return fallback;
  return {
    ...fallback,
    title: lang === "en" ? stored.titleEn || stored.titleZh : stored.titleZh,
    body: lang === "en" ? stored.bodyEn || stored.bodyZh || fallback.body : stored.bodyZh || fallback.body,
    imageUrl: stored.imageUrl || fallback.imageUrl,
    actionUrl: stored.actionUrl || fallback.actionUrl,
    actionLabel: lang === "en" ? stored.actionLabelEn || stored.actionLabelZh || fallback.actionLabel : stored.actionLabelZh || fallback.actionLabel,
  };
}
