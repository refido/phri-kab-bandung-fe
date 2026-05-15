import { OrganizationalStructurePage } from "@/app/pages/OrganizationalStructurePage";
import { SiteShell } from "@/components/site/site-shell";
import { resolveSiteLanguage, type SiteSearchParams } from "@/lib/site-i18n";

type PageProps = {
  searchParams?: Promise<SiteSearchParams>;
};

export default async function Page({ searchParams }: PageProps) {
  const { language, searchParams: resolvedSearchParams } =
    await resolveSiteLanguage(searchParams);

  return (
    <SiteShell
      activePath="/organizational-structure"
      language={language}
      searchParams={resolvedSearchParams}
    >
      <OrganizationalStructurePage language={language} />
    </SiteShell>
  );
}
