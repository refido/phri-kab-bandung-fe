import type { ReactNode } from "react";

import type { Language } from "@/app/types";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Toaster } from "@/components/ui/sonner";
import type { SiteSearchParams } from "@/lib/site-i18n";

type SiteShellProps = {
  activePath: string;
  children: ReactNode;
  language: Language;
  searchParams?: SiteSearchParams;
};

export function SiteShell({
  activePath,
  children,
  language,
  searchParams,
}: SiteShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header
        activePath={activePath}
        language={language}
        searchParams={searchParams}
      />
      <main>{children}</main>
      <Footer language={language} />
      <Toaster />
    </div>
  );
}
