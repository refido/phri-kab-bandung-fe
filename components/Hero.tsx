import Link from "next/link";
import type { ReactNode } from "react";

import type { Language, Translation } from "@/app/types";
import { createTranslator, withLanguageHref } from "@/lib/site-i18n";

import { Button } from "./ui/button";

type HeroButton = {
  className?: string;
  href: string;
  icon?: ReactNode;
  text: Translation;
  variant?: "default" | "outline" | "secondary";
};

type HeroProps = {
  backgroundImage?: string;
  buttons?: HeroButton[];
  description: Translation;
  language: Language;
  size?: "normal" | "large";
  title: Translation;
  variant?: "slate" | "purple" | "slateWithImage";
};

export function Hero({
  backgroundImage,
  buttons,
  description,
  language,
  size = "normal",
  title,
  variant = "slate",
}: HeroProps) {
  const t = createTranslator(language);

  const gradients = {
    slate: "from-slate-900 to-slate-800",
    purple: "from-purple-700 to-indigo-700",
    slateWithImage: "from-slate-900 via-slate-800 to-indigo-900",
  };

  const textColors = {
    slate: "text-slate-200",
    purple: "text-purple-50",
    slateWithImage: "text-slate-200",
  };

  const paddingClasses = size === "large" ? "py-24 md:py-32" : "py-16";

  return (
    <section
      className={`relative bg-linear-to-br ${gradients[variant]} text-white`}
    >
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      <div
        className={`${
          backgroundImage ? "relative" : ""
        } mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${paddingClasses}`}
      >
        <div className="max-w-3xl">
          <h1 className="mb-4 text-4xl md:mb-6 md:text-5xl lg:text-6xl">
            {t(title)}
          </h1>
          <p
            className={`mb-8 max-w-3xl text-xl md:text-2xl ${textColors[variant]}`}
          >
            {t(description)}
          </p>
          {buttons && buttons.length > 0 && (
            <div className="flex flex-wrap gap-4">
              {buttons.map((button) => (
                <Button
                  key={button.href}
                  size="lg"
                  variant={button.variant}
                  className={button.className}
                  asChild
                >
                  <Link href={withLanguageHref(button.href, language)}>
                    {t(button.text)}
                    {button.icon && <span className="ml-2">{button.icon}</span>}
                  </Link>
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
