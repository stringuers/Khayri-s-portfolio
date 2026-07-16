export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
  en: "EN",
  fr: "FR",
  ar: "AR",
};

export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Francais",
  ar: "العربية",
};

export const rtlLocales = new Set<Locale>(["ar"]);

export function isLocale(value: string | undefined): value is Locale {
  return Boolean(value && locales.includes(value as Locale));
}

export function direction(locale: Locale) {
  return rtlLocales.has(locale) ? "rtl" : "ltr";
}

export function localizePath(locale: Locale, path = "") {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean === "/" ? "" : clean}`;
}

export const currencies = ["SAR", "TND"] as const;
export type Currency = (typeof currencies)[number];

export const currencyLabels: Record<Currency, string> = {
  SAR: "SAR",
  TND: "TND",
};

export function formatCurrency(amount: number | null, currency: Currency, locale: Locale) {
  if (amount === null) return contentCommon[locale].pricePlaceholder;
  return new Intl.NumberFormat(locale === "ar" ? "ar-SA" : locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export type LocalizedString = Record<Locale, string>;

export function t(value: LocalizedString, locale: Locale) {
  return value[locale] ?? value.en;
}

export const contentCommon: Record<Locale, Record<string, string>> = {
  en: {
    pricePlaceholder: "Price pending",
    book: "Book now",
    consultation: "Book a free consultation",
    explore: "Explore programs",
    viewAll: "View all",
    verifiedOnly: "Verified CV source",
    placeholderMedia: "Placeholder media. Replace with approved KILLA Performance photography before launch.",
  },
  fr: {
    pricePlaceholder: "Prix a confirmer",
    book: "Reserver",
    consultation: "Reserver une consultation gratuite",
    explore: "Explorer les programmes",
    viewAll: "Tout voir",
    verifiedOnly: "Source CV verifiee",
    placeholderMedia: "Media provisoire. A remplacer par une photographie KILLA Performance approuvee avant lancement.",
  },
  ar: {
    pricePlaceholder: "السعر قيد الاعتماد",
    book: "احجز الان",
    consultation: "احجز استشارة مجانية",
    explore: "استكشف البرامج",
    viewAll: "عرض الكل",
    verifiedOnly: "مصدر موثق من السيرة الذاتية",
    placeholderMedia: "وسائط مؤقتة. تستبدل بصور KILLA Performance المعتمدة قبل الاطلاق.",
  },
};
