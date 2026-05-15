import { HowToJoinPage } from "@/app/pages/HowToJoinPage";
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
      activePath="/how-to-join"
      language={language}
      searchParams={resolvedSearchParams}
    >
      <HowToJoinPage language={language} />
    </SiteShell>
  );
}
