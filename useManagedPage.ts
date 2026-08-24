import type { PageSlug, PublicLanguage } from "@/lib/faceToLoveContent";
import { trpc } from "@/lib/trpc";
import { resolveManagedAsset, resolveManagedSection, type FallbackSection, type ManagedAssetFallback } from "@/lib/managedContent";

export function useManagedPage(pageSlug: PageSlug, lang: PublicLanguage) {
  const query = trpc.content.public.useQuery(undefined, { retry: false, staleTime: 30_000 });
  const config = query.data?.pageConfigurations.find((entry) => entry.slug === pageSlug);
  const isEnabled = config ? config.isEnabled === 1 : true;

  function section(sectionKey: string, fallback: FallbackSection): FallbackSection {
    return resolveManagedSection({ sections: query.data?.pageSections, pageSlug, sectionKey, lang, fallback });
  }

  function asset(sectionKey: string, fallback: ManagedAssetFallback): ManagedAssetFallback {
    return resolveManagedAsset({ sections: query.data?.pageSections, pageSlug, sectionKey, lang, fallback });
  }

  return { ...query, isEnabled, section, asset };
}
