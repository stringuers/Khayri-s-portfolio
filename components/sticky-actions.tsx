"use client";

import Link from "next/link";
import { brand } from "@/lib/content";
import { contentCommon, localizePath, type Locale } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";
import "./sticky-actions.css";

export function StickyActions({ locale }: { locale: Locale }) {
  const message =
    locale === "ar"
      ? "مرحبا خيري، اريد معرفة المزيد عن برامج KILLA Performance."
      : locale === "fr"
        ? "Bonjour Khayri, je souhaite en savoir plus sur les programmes KILLA Performance."
        : "Hi Khayri, I am interested in KILLA Performance coaching.";

  return (
    <div className="sticky-actions" aria-label="Quick actions">
      <a
        href={`${brand.whatsappUrl}?text=${encodeURIComponent(message)}`}
        onClick={() => trackEvent("whatsapp_clicked", { locale })}
      >
        WhatsApp
      </a>
      <Link href={localizePath(locale, "/booking")}>{contentCommon[locale].book}</Link>
    </div>
  );
}
