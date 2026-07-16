"use client";

import Link from "next/link";
import { packages } from "@/lib/content";
import { contentCommon, formatCurrency, localizePath, t, type Locale } from "@/lib/i18n";
import { useCurrency } from "@/components/currency-provider";

export function PricingTable({ locale }: { locale: Locale }) {
  const { currency } = useCurrency();

  return (
    <div className="pricing-grid">
      {packages.map((item) => (
        <article className="rule-card" key={item.id}>
          <p className="eyebrow">{item.program.replace("-", " ")}</p>
          <h3 className="h3 display">{t(item.name, locale)}</h3>
          <p className="price">{formatCurrency(item.prices[currency], currency, locale)}</p>
          <ul className="stack">
            {item.features.map((feature) => (
              <li key={feature.en}>{t(feature, locale)}</li>
            ))}
          </ul>
          <Link className="button button-dark" href={localizePath(locale, `/booking?package=${item.id}`)}>
            {contentCommon[locale].book}
          </Link>
        </article>
      ))}
    </div>
  );
}
