import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { StickyActions } from "@/components/sticky-actions";
import { CurrencyProvider } from "@/components/currency-provider";
import { JsonLd } from "@/components/json-ld";
import { brand, seoKeywords } from "@/lib/content";
import { direction, isLocale, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }, { locale: "ar" }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const resolved = await params;
  const locale = isLocale(resolved.locale) ? resolved.locale : "en";
  return {
    title: brand.name,
    description:
      locale === "ar"
        ? "منصة تدريب KILLA Performance مع خيري الكيلاني للتحضير البدني، Hyrox، اللياقة الوظيفية والتدريب الشخصي."
        : locale === "fr"
          ? "Plateforme KILLA Performance de Khayri Kilani pour preparation physique, Hyrox, conditioning et coaching personnel."
          : "KILLA Performance by Khayri Kilani for physical preparation, Hyrox, conditioning, and personal coaching.",
    keywords: seoKeywords[locale],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        fr: "/fr",
        ar: "/ar",
      },
    },
    openGraph: {
      title: `${brand.name} - ${brand.person}`,
      description: "Science. Sport. Discipline.",
      url: `/${locale}`,
      siteName: brand.name,
      locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${brand.name} - ${brand.person}`,
      description: "Science. Sport. Discipline.",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const resolved = await params;
  if (!isLocale(resolved.locale)) notFound();
  const locale = resolved.locale as Locale;

  return (
    <CurrencyProvider>
      <div className="site-shell" lang={locale} dir={direction(locale)}>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <Header locale={locale} />
        <JsonLd />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <StickyActions locale={locale} />
      </div>
    </CurrencyProvider>
  );
}
