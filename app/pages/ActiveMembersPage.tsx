import {
  Building2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Search,
  Users,
  Utensils,
} from "lucide-react";
import Image from "next/image";

import { Hero } from "../../components/Hero";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { createTranslator } from "@/lib/site-i18n";
import { mockMembers } from "../data/mockData";
import type { Language } from "../types";

type ActiveMembersPageProps = {
  language: Language;
  searchQuery?: string;
  typeFilter?: string;
};

const memberTypeOptions = [
  { value: "all", label: { id: "Semua Tipe", en: "All Types" } },
  { value: "hotel", label: { id: "Hotel", en: "Hotels" } },
  { value: "restaurant", label: { id: "Restoran", en: "Restaurants" } },
  { value: "education", label: { id: "Lembaga Pendidikan", en: "Education" } },
  { value: "affiliate", label: { id: "Afiliasi", en: "Affiliates" } },
];

export function ActiveMembersPage({
  language,
  searchQuery = "",
  typeFilter = "all",
}: ActiveMembersPageProps) {
  const t = createTranslator(language);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "hotel":
        return Building2;
      case "restaurant":
        return Utensils;
      default:
        return Users;
    }
  };

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredMembers = mockMembers.filter((member) => {
    const matchesSearch =
      normalizedSearch.length === 0 ||
      member.name.toLowerCase().includes(normalizedSearch) ||
      t(member.description).toLowerCase().includes(normalizedSearch);
    const matchesType = typeFilter === "all" || member.type === typeFilter;

    return matchesSearch && matchesType;
  });

  return (
    <div>
      <Hero
        language={language}
        variant="slateWithImage"
        size="large"
        backgroundImage="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1820&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        title={{ id: "Anggota Aktif", en: "Active Members" }}
        description={{
          id: "Jelajahi direktori anggota PHRI Kab Bandung yang aktif",
          en: "Explore our directory of active PHRI Kab Bandung members",
        }}
      />

      <section className="sticky top-[73px] z-40 border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <form action="/active-member" className="flex flex-col gap-4 md:flex-row">
            {language === "en" && <input type="hidden" name="lang" value="en" />}
            <div className="relative flex-1">
              <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <Input
                name="q"
                placeholder={t({
                  id: "Cari anggota...",
                  en: "Search members...",
                })}
                defaultValue={searchQuery}
                className="pl-10"
              />
            </div>
            <select
              name="type"
              defaultValue={typeFilter}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 md:w-64"
            >
              {memberTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(option.label)}
                </option>
              ))}
            </select>
            <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
              {t({ id: "Terapkan", en: "Apply" })}
            </Button>
          </form>
          <div className="mt-4 text-sm text-slate-600">
            {t({ id: "Menampilkan", en: "Showing" })} {filteredMembers.length}{" "}
            {t({ id: "dari", en: "of" })} {mockMembers.length}{" "}
            {t({ id: "anggota", en: "members" })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredMembers.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredMembers.map((member) => {
                const Icon = getTypeIcon(member.type);

                return (
                  <Card
                    key={member.id}
                    className="overflow-hidden border-0 shadow-lg transition-shadow hover:shadow-xl"
                  >
                    {member.images.length > 0 && (
                      <Image
                        src={member.images[0]}
                        alt={member.name}
                        className="h-48 w-full object-cover"
                        width={1080}
                        height={720}
                        loading="lazy"
                      />
                    )}
                    <CardContent className="p-6">
                      <div className="mb-3 flex items-start justify-between">
                        <h3 className="text-xl text-slate-900">{member.name}</h3>
                        <Icon className="h-5 w-5 shrink-0 text-purple-600" />
                      </div>
                      <Badge className="mb-3 bg-purple-100 text-purple-700">
                        {member.category}
                        {member.starRating && ` - ${member.starRating} star`}
                      </Badge>
                      <p className="mb-4 line-clamp-2 text-sm text-slate-700">
                        {t(member.description)}
                      </p>
                      <div className="space-y-2 text-sm text-slate-600">
                        <div className="flex items-start gap-2">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{t(member.address)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 shrink-0" />
                          <span>{member.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 shrink-0" />
                          <span className="truncate">{member.email}</span>
                        </div>
                        {member.website && (
                          <div className="flex items-center gap-2">
                            <Globe className="h-4 w-4 shrink-0" />
                            <a
                              href={`https://${member.website}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="truncate text-purple-600 hover:text-purple-700"
                            >
                              {member.website}
                            </a>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="border-0 shadow-md">
              <CardContent className="p-12 text-center">
                <Search className="mx-auto mb-4 h-16 w-16 text-slate-300" />
                <p className="text-slate-600">
                  {t({
                    id: "Tidak ada anggota yang cocok dengan kriteria pencarian",
                    en: "No members match your search criteria",
                  })}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
