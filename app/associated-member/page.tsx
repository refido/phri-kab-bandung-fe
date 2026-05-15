import { AssociatedMembersPage } from "@/app/pages/AssociatedMembersPage";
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
      activePath="/associated-member"
      language={language}
      searchParams={resolvedSearchParams}
    >
      <AssociatedMembersPage language={language} />
    </SiteShell>
  );
}
