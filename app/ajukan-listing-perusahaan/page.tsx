import { SubmitListingPage } from "@/app/pages/SubmitListingPage";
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
      activePath="/ajukan-listing-perusahaan"
      language={language}
      searchParams={resolvedSearchParams}
    >
      <SubmitListingPage language={language} />
    </SiteShell>
  );
}
