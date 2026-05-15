import type { Language, Translation } from "@/app/types";

export type SiteSearchParams = Record<string, string | string[] | undefined>;

export const DEFAULT_LANGUAGE: Language = "id";

export function getLanguageFromSearchParams(
  searchParams?: SiteSearchParams | null,
): Language {
  const value = Array.isArray(searchParams?.lang)
    ? searchParams?.lang[0]
    : searchParams?.lang;

  return value === "en" ? "en" : DEFAULT_LANGUAGE;
}

export async function resolveSiteLanguage(
  searchParams?: Promise<SiteSearchParams>,
) {
  const resolvedSearchParams = searchParams ? await searchParams : {};

  return {
    language: getLanguageFromSearchParams(resolvedSearchParams),
    searchParams: resolvedSearchParams,
  };
}

export function getSearchParam(
  searchParams: SiteSearchParams | undefined,
  key: string,
) {
  const value = searchParams?.[key];

  return Array.isArray(value) ? value[0] : value;
}

export function createTranslator(language: Language = DEFAULT_LANGUAGE) {
  return (text: Translation) => text[language] ?? text[DEFAULT_LANGUAGE];
}

export function withLanguageHref(
  path: string,
  language: Language = DEFAULT_LANGUAGE,
  searchParams?: SiteSearchParams,
) {
  const params = new URLSearchParams();

  Object.entries(searchParams ?? {}).forEach(([key, value]) => {
    if (key === "lang" || value === undefined) {
      return;
    }

    const values = Array.isArray(value) ? value : [value];
    values.forEach((entry) => params.append(key, entry));
  });

  if (language !== DEFAULT_LANGUAGE) {
    params.set("lang", language);
  }

  const query = params.toString();

  return query ? `${path}?${query}` : path;
}

export function getLanguageToggleHref(
  path: string,
  language: Language,
  searchParams?: SiteSearchParams,
) {
  const nextLanguage: Language = language === "id" ? "en" : "id";

  return withLanguageHref(path, nextLanguage, searchParams);
}
