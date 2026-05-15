import Link from "next/link";
import type { ReactNode } from "react";

import type { Language, Translation } from "@/app/types";
import { createTranslator, withLanguageHref } from "@/lib/site-i18n";

import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

type CallToActionButton = {
  href: string;
  icon?: ReactNode;
  text: Translation;
  variant?: "default" | "outline" | "secondary";
};

type CallToActionProps = {
  buttons: CallToActionButton[];
  description: Translation;
  language: Language;
  title: Translation;
  useCard?: boolean;
  variant?: "purple" | "slate";
};

export function CallToAction({
  buttons,
  description,
  language,
  title,
  useCard = false,
  variant = "purple",
}: CallToActionProps) {
  const t = createTranslator(language);

  const gradients = {
    purple: "from-purple-700 to-indigo-700",
    slate: "from-slate-900 to-slate-800",
  };

  const textColors = {
    purple: "text-purple-50",
    slate: "text-slate-200",
  };

  const getButtonClasses = (buttonVariant?: string) => {
    if (buttonVariant === "default") {
      return "bg-white text-purple-700 hover:bg-slate-100";
    }

    if (buttonVariant === "outline") {
      return "border-2 border-white bg-transparent text-white hover:bg-white/10";
    }

    if (buttonVariant === "secondary") {
      return "bg-white text-neutral-950 hover:bg-slate-100";
    }

    return "";
  };

  const content = (
    <div className="text-center">
      <h2 className="mb-4 text-3xl md:text-4xl">{t(title)}</h2>
      <p className={`mx-auto mb-8 max-w-2xl text-xl ${textColors[variant]}`}>
        {t(description)}
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        {buttons.map((button) => (
          <Button
            key={button.href}
            size="lg"
            className={getButtonClasses(button.variant)}
            asChild
          >
            <Link href={withLanguageHref(button.href, language)}>
              {t(button.text)}
              {button.icon && <span className="ml-2">{button.icon}</span>}
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );

  if (useCard) {
    return (
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card
            className={`border-0 bg-linear-to-br ${gradients[variant]} text-white shadow-xl`}
          >
            <CardContent className="p-8 md:p-12">{content}</CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`bg-linear-to-br ${gradients[variant]} py-16 text-white`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{content}</div>
    </section>
  );
}
