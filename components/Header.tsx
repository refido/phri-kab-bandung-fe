"use client";

import { ChevronDown, Globe, Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import type { Language } from "@/app/types";
import { translations } from "@/app/data/translations";
import { getLanguageToggleHref, type SiteSearchParams, withLanguageHref } from "@/lib/site-i18n";
import { cn } from "@/lib/utils";

import { Button } from "./ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

type NavItem = {
  description?: {
    id: string;
    en: string;
  };
  key: keyof typeof translations.nav;
  path: string;
};

type HeaderProps = {
  activePath: string;
  language: Language;
  searchParams?: SiteSearchParams;
};

const primaryNavItems: NavItem[] = [
  { key: "home", path: "/" },
  { key: "about", path: "/about" },
  { key: "membership", path: "/membership" },
  { key: "activeMembers", path: "/active-member" },
  { key: "contact", path: "/contact" },
];

const secondaryNavItems: NavItem[] = [
  {
    key: "howToJoin",
    path: "/how-to-join",
    description: {
      id: "Pelajari cara menjadi anggota",
      en: "Learn how to become a member",
    },
  },
  {
    key: "orgStructure",
    path: "/organizational-structure",
    description: {
      id: "Struktur dan tata kelola organisasi",
      en: "Organization structure and governance",
    },
  },
  {
    key: "calendar",
    path: "/calendar-events",
    description: {
      id: "Acara dan kegiatan mendatang",
      en: "Upcoming events and activities",
    },
  },
  {
    key: "gallery",
    path: "/gallery",
    description: {
      id: "Foto dan dokumentasi acara",
      en: "Photos and event documentation",
    },
  },
  {
    key: "articles",
    path: "/artikel",
    description: {
      id: "Berita dan artikel industri",
      en: "News and industry articles",
    },
  },
  {
    key: "associatedMembers",
    path: "/associated-member",
    description: {
      id: "Organisasi mitra kami",
      en: "Our partner organizations",
    },
  },
];

export function Header({ activePath, language, searchParams }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const t = (text: { id: string; en: string }) => text[language] ?? text.id;

  const languageToggleHref = getLanguageToggleHref(
    activePath,
    language,
    searchParams,
  );

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 shadow-sm backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3">
          <Link
            href={withLanguageHref("/", language)}
            className="flex items-center gap-3 transition-opacity hover:opacity-80"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-linear-to-br from-purple-700 to-indigo-700 shadow-md">
              <span className="text-lg font-semibold text-white">PHRI</span>
            </div>
            <div className="hidden md:block">
              <div className="text-lg font-semibold text-slate-900">
                PHRI Kab Bandung
              </div>
              <div className="text-xs text-slate-600">
                {language === "id"
                  ? "Perhimpunan Hotel & Restoran Indonesia"
                  : "Indonesian Hotel & Restaurant Association"}
              </div>
            </div>
          </Link>

          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="flex items-center gap-1">
              {primaryNavItems.map((item) => (
                <NavigationMenuItem key={item.key}>
                  <Link
                    href={withLanguageHref(item.path, language)}
                    className={cn(
                      "rounded-md px-4 py-2 text-sm font-medium transition-all duration-200",
                      activePath === item.path
                        ? "bg-purple-50 text-purple-700 shadow-sm"
                        : "text-slate-700 hover:bg-slate-100 hover:text-slate-900",
                    )}
                  >
                    {t(translations.nav[item.key])}
                  </Link>
                </NavigationMenuItem>
              ))}

              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900">
                  {t(translations.nav.more)}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[420px] p-6">
                    <div className="mb-4">
                      <h3 className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                        {t({
                          id: "Informasi Tambahan",
                          en: "Additional Information",
                        })}
                      </h3>
                    </div>
                    <div className="grid gap-2">
                      {secondaryNavItems.map((item) => (
                        <NavigationMenuLink key={item.key} asChild>
                          <Link
                            href={withLanguageHref(item.path, language)}
                            className={cn(
                              "group flex w-full items-start gap-3 rounded-lg px-4 py-3 text-left transition-all duration-200",
                              activePath === item.path
                                ? "bg-purple-50 text-purple-700 shadow-sm"
                                : "hover:bg-slate-50 hover:shadow-sm",
                            )}
                          >
                            <div className="flex-1">
                              <div
                                className={cn(
                                  "mb-1 font-medium",
                                  activePath === item.path
                                    ? "text-purple-700"
                                    : "text-slate-900 group-hover:text-purple-700",
                                )}
                              >
                                {t(translations.nav[item.key])}
                              </div>
                              {item.description && (
                                <p className="line-clamp-1 text-xs text-slate-600">
                                  {t(item.description)}
                                </p>
                              )}
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      ))}
                    </div>
                    <div className="mt-4 border-t pt-4">
                      <Button
                        asChild
                        className="w-full bg-linear-to-r from-purple-600 to-indigo-600 text-sm font-medium shadow-sm transition-all duration-200 hover:from-purple-700 hover:to-indigo-700 hover:shadow-md"
                      >
                        <Link
                          href={withLanguageHref(
                            "/ajukan-listing-perusahaan",
                            language,
                          )}
                        >
                          {t(translations.nav.submitListing)}
                        </Link>
                      </Button>
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild className="gap-2 font-medium">
              <Link href={languageToggleHref}>
                <Globe className="h-4 w-4" />
                {language === "id" ? "ID" : "EN"}
              </Link>
            </Button>

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 overflow-y-auto">
                <nav className="mt-8 flex flex-col gap-2">
                  {primaryNavItems.map((item) => (
                    <Link
                      key={item.key}
                      href={withLanguageHref(item.path, language)}
                      onClick={closeMobileMenu}
                      className={cn(
                        "rounded-lg px-4 py-3 text-left font-medium transition-all duration-200",
                        activePath === item.path
                          ? "bg-purple-50 text-purple-700 shadow-sm"
                          : "text-slate-700 hover:bg-slate-100",
                      )}
                    >
                      {t(translations.nav[item.key])}
                    </Link>
                  ))}

                  <div className="my-2 border-t" />

                  <Collapsible
                    open={mobileMoreOpen}
                    onOpenChange={setMobileMoreOpen}
                  >
                    <CollapsibleTrigger className="flex w-full items-center justify-between rounded-lg px-4 py-3 font-medium text-slate-700 transition-all duration-200 hover:bg-slate-100">
                      <span>{t(translations.nav.more)}</span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          mobileMoreOpen && "rotate-180",
                        )}
                      />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-1">
                      <div className="flex flex-col gap-1 pl-4">
                        {secondaryNavItems.map((item) => (
                          <Link
                            key={item.key}
                            href={withLanguageHref(item.path, language)}
                            onClick={closeMobileMenu}
                            className={cn(
                              "rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-all duration-200",
                              activePath === item.path
                                ? "bg-purple-50 text-purple-700"
                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                            )}
                          >
                            {t(translations.nav[item.key])}
                          </Link>
                        ))}
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  <div className="my-2 border-t" />

                  <Button
                    asChild
                    className="bg-linear-to-r from-purple-600 to-indigo-600 font-medium shadow-sm transition-all duration-200 hover:from-purple-700 hover:to-indigo-700 hover:shadow-md"
                  >
                    <Link
                      href={withLanguageHref(
                        "/ajukan-listing-perusahaan",
                        language,
                      )}
                      onClick={closeMobileMenu}
                    >
                      {t(translations.nav.submitListing)}
                    </Link>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
