import { MembershipPage } from "@/app/pages/MembershipPage";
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
      activePath="/membership"
      language={language}
      searchParams={resolvedSearchParams}
    >
      <MembershipPage language={language} />
    </SiteShell>
  );
}
