import { format } from "date-fns";
import { enUS, id as idLocale } from "date-fns/locale";
import Image from "next/image";
import Link from "next/link";

import { Hero } from "../../components/Hero";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { createTranslator, withLanguageHref } from "@/lib/site-i18n";
import { mockGalleryItems } from "../data/mockData";
import type { Language } from "../types";

type GalleryPageProps = {
  categoryFilter?: string;
  language: Language;
};

const categories = [
  { value: "all", label: { id: "Semua", en: "All" } },
  { value: "events", label: { id: "Acara", en: "Events" } },
  { value: "members", label: { id: "Anggota", en: "Members" } },
  {
    value: "sustainability",
    label: { id: "Keberlanjutan", en: "Sustainability" },
  },
  { value: "awards", label: { id: "Penghargaan", en: "Awards" } },
  { value: "regional", label: { id: "Regional", en: "Regional" } },
] as const;

export function GalleryPage({
  categoryFilter = "all",
  language,
}: GalleryPageProps) {
  const t = createTranslator(language);
  const dateLocale = language === "id" ? idLocale : enUS;
  const filteredItems =
    categoryFilter === "all"
      ? mockGalleryItems
      : mockGalleryItems.filter((item) => item.category === categoryFilter);

  const getCategoryLabel = (category: string) => {
    const match = categories.find((item) => item.value === category);

    return match ? t(match.label) : category;
  };

  return (
    <div>
      <Hero
        language={language}
        variant="slate"
        title={{ id: "Galeri", en: "Gallery" }}
        description={{
          id: "Jelajahi momen berkesan dari acara, anggota, dan kegiatan PHRI Bandung",
          en: "Explore memorable moments from PHRI Bandung events, members, and activities",
        }}
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category.value}
                    variant={categoryFilter === category.value ? "default" : "outline"}
                    className={
                      categoryFilter === category.value
                        ? "bg-purple-600 hover:bg-purple-700"
                        : ""
                    }
                    asChild
                  >
                    <Link
                      href={withLanguageHref(
                        "/gallery",
                        language,
                        category.value === "all"
                          ? undefined
                          : { category: category.value },
                      )}
                    >
                      {t(category.label)}
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
            <p className="text-slate-600">
              {t({ id: "Menampilkan", en: "Showing" })} {filteredItems.length}{" "}
              {t({ id: "foto", en: "photos" })}
            </p>
          </div>

          <div className="columns-1 gap-4 space-y-4 md:columns-2 lg:columns-3">
            {filteredItems.map((item) => (
              <Card
                key={item.id}
                className="break-inside-avoid overflow-hidden border-0 shadow-md transition-shadow hover:shadow-xl"
              >
                <a href={item.image} target="_blank" rel="noopener noreferrer">
                  <Image
                    src={item.image}
                    alt={t(item.caption)}
                    className="w-full object-cover"
                    width={1080}
                    height={720}
                    loading="lazy"
                  />
                </a>
                <div className="p-4">
                  <Badge className="mb-2 bg-purple-100 text-purple-700">
                    {getCategoryLabel(item.category)}
                  </Badge>
                  <p className="text-sm text-slate-700">{t(item.caption)}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {format(new Date(item.date), "dd MMMM yyyy", {
                      locale: dateLocale,
                    })}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-slate-600">
                {t({
                  id: "Tidak ada foto dalam kategori ini",
                  en: "No photos in this category",
                })}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
