import { CalendarEventsPage } from "@/app/pages/CalendarEventsPage";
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
      activePath="/calendar-events"
      language={language}
      searchParams={resolvedSearchParams}
    >
      <CalendarEventsPage language={language} />
    </SiteShell>
  );
}
