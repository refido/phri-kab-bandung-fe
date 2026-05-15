import { ActiveMembersPage } from "@/app/pages/ActiveMembersPage";
import { SiteShell } from "@/components/site/site-shell";
import {
  getSearchParam,
  resolveSiteLanguage,
  type SiteSearchParams,
} from "@/lib/site-i18n";

type PageProps = {
  searchParams?: Promise<SiteSearchParams>;
};

const validMemberTypes = new Set([
  "all",
  "hotel",
  "restaurant",
  "education",
  "affiliate",
]);

export default async function Page({ searchParams }: PageProps) {
  const { language, searchParams: resolvedSearchParams } =
    await resolveSiteLanguage(searchParams);
  const requestedType = getSearchParam(resolvedSearchParams, "type") ?? "all";
  const typeFilter = validMemberTypes.has(requestedType)
    ? requestedType
    : "all";

  return (
    <SiteShell
      activePath="/active-member"
      language={language}
      searchParams={resolvedSearchParams}
    >
      <ActiveMembersPage
        language={language}
        searchQuery={getSearchParam(resolvedSearchParams, "q") ?? ""}
        typeFilter={typeFilter}
      />
    </SiteShell>
  );
}
