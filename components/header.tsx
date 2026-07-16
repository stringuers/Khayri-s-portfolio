"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { brand, navItems } from "@/lib/content";
import { currencies, localeLabels, locales, localizePath, t, type Locale } from "@/lib/i18n";
import { useCurrency } from "@/components/currency-provider";
import "./header.css";

function pathForLocale(pathname: string, nextLocale: Locale) {
  const parts = pathname.split("/");
  if (locales.includes(parts[1] as Locale)) {
    parts[1] = nextLocale;
    return parts.join("/") || `/${nextLocale}`;
  }
  return `/${nextLocale}`;
}

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand-lockup" href={localizePath(locale)} aria-label={`${brand.name} home`}>
          <span className="monogram" aria-hidden="true">
            K
          </span>
          <span>
            <strong>KILLA</strong>
            <small>Performance</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => {
            const href = localizePath(locale, item.href);
            const active = item.href === "" ? pathname === `/${locale}` : pathname.startsWith(href);
            return (
              <Link key={item.href || "home"} className={active ? "active" : ""} href={href}>
                {t(item.label, locale)}
              </Link>
            );
          })}
        </nav>

        <div className="header-tools">
          <div className="segmented" aria-label="Language">
            {locales.map((item) => (
              <Link key={item} className={item === locale ? "selected" : ""} href={pathForLocale(pathname, item)}>
                {localeLabels[item]}
              </Link>
            ))}
          </div>
          <select aria-label="Currency" value={currency} onChange={(event) => setCurrency(event.target.value as typeof currency)}>
            {currencies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <Link className="button button-primary header-cta" href={localizePath(locale, "/booking")}>
            {locale === "ar" ? "احجز" : locale === "fr" ? "Reserver" : "Book"}
          </Link>
          <button className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            <span>{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-panel ${open ? "open" : ""}`} hidden={!open}>
        <nav aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link key={item.href || "home"} href={localizePath(locale, item.href)} onClick={() => setOpen(false)}>
              {t(item.label, locale)}
            </Link>
          ))}
          <Link className="button button-primary" href={localizePath(locale, "/booking")} onClick={() => setOpen(false)}>
            {locale === "ar" ? "احجز الان" : locale === "fr" ? "Reserver maintenant" : "Book now"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
