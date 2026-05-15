import { GalleryPage } from "@/app/pages/GalleryPage";
import { SiteShell } from "@/components/site/site-shell";
import {
  getSearchParam,
  resolveSiteLanguage,
  type SiteSearchParams,
} from "@/lib/site-i18n";

type PageProps = {
  searchParams?: Promise<SiteSearchParams>;
};

const validGalleryCategories = new Set([
  "all",
  "events",
  "members",
  "sustainability",
  "awards",
  "regional",
]);

export default async function Page({ searchParams }: PageProps) {
  const { language, searchParams: resolvedSearchParams } =
    await resolveSiteLanguage(searchParams);
  const requestedCategory =
    getSearchParam(resolvedSearchParams, "category") ?? "all";
  const categoryFilter = validGalleryCategories.has(requestedCategory)
    ? requestedCategory
    : "all";

  return (
    <SiteShell
      activePath="/gallery"
      language={language}
      searchParams={resolvedSearchParams}
    >
      <GalleryPage language={language} categoryFilter={categoryFilter} />
    </SiteShell>
  );
}
