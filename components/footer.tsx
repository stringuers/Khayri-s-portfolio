import Link from "next/link";
import { brand, navItems } from "@/lib/content";
import { contentCommon, localizePath, t, type Locale } from "@/lib/i18n";
import "./footer.css";

export function Footer({ locale }: { locale: Locale }) {
  const legalLinks = [
    { href: "/legal/privacy", label: locale === "ar" ? "الخصوصية" : locale === "fr" ? "Confidentialite" : "Privacy" },
    { href: "/legal/terms", label: locale === "ar" ? "الشروط" : locale === "fr" ? "Conditions" : "Terms" },
    { href: "/legal/refund", label: locale === "ar" ? "الاسترداد" : locale === "fr" ? "Remboursement" : "Refund" },
  ];

  return (
    <footer className="site-footer dark-band">
      <div className="container footer-grid">
        <div>
          <p className="eyebrow">{brand.tagline[locale]}</p>
          <h2 className="display h3">KILLA Performance</h2>
          <p className="footer-copy">{contentCommon[locale].placeholderMedia}</p>
        </div>
        <nav aria-label="Footer navigation">
          {navItems.map((item) => (
            <Link key={item.href || "home"} href={localizePath(locale, item.href)}>
              {t(item.label, locale)}
            </Link>
          ))}
        </nav>
        <nav aria-label="Legal navigation">
          {legalLinks.map((item) => (
            <Link key={item.href} href={localizePath(locale, item.href)}>
              {item.label}
            </Link>
          ))}
        </nav>
        <address>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
          <a href={brand.whatsappUrl}>WhatsApp {brand.whatsapp}</a>
          <span>Riyadh, Saudi Arabia / Tunisia</span>
        </address>
      </div>
    </footer>
  );
}
