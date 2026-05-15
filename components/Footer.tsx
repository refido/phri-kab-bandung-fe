import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Link from "next/link";

import type { Language } from "@/app/types";
import { translations } from "@/app/data/translations";
import { createTranslator, withLanguageHref } from "@/lib/site-i18n";

type FooterProps = {
  language: Language;
};

const quickLinks = [
  { key: "about", path: "/about" },
  { key: "membership", path: "/membership" },
  { key: "calendar", path: "/calendar-events" },
  { key: "activeMembers", path: "/active-member" },
] as const;

export function Footer({ language }: FooterProps) {
  const t = createTranslator(language);

  return (
    <footer className="mt-20 bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-br from-purple-700 to-indigo-700">
                <span className="text-sm text-white">PHRI</span>
              </div>
              <div>
                <div className="text-white">PHRI Kab Bandung</div>
              </div>
            </div>
            <p className="text-sm text-slate-400">
              {t({
                id: "Memadukan tradisi keramahan Indonesia dengan standar bisnis modern untuk melayani hotel, restoran, dan anggota terkait.",
                en: "Blending Indonesian hospitality tradition with modern business standards serving hotels, restaurants, and allied members.",
              })}
            </p>
          </div>

          <div>
            <h3 className="mb-4">{t(translations.footer.quickLinks)}</h3>
            <div className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.key}
                  href={withLanguageHref(link.path, language)}
                  className="text-left text-sm text-slate-400 transition-colors hover:text-purple-400"
                >
                  {t(translations.nav[link.key])}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4">{t(translations.footer.contact)}</h3>
            <div className="flex flex-col gap-3 text-sm text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="mt-1 h-4 w-4 shrink-0" />
                <span>Jl. Asia Afrika No. 112, Bandung 40261, Indonesia</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+62 22 4232244</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <span>info@phribandung.or.id</span>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="mb-3 text-sm">
                {t(translations.footer.followUs)}
              </h4>
              <div className="flex gap-3">
                {[
                  { label: "Facebook", icon: Facebook },
                  { label: "Instagram", icon: Instagram },
                  { label: "LinkedIn", icon: Linkedin },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.label}
                      href="#"
                      aria-label={item.label}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-purple-600"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
          <p>Copyright 2025 PHRI Kab Bandung. {t(translations.footer.allRights)}.</p>
        </div>
      </div>
    </footer>
  );
}
