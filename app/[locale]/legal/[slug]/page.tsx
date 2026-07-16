import { notFound } from "next/navigation";
import { legalPages } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";
import "@/components/page.css";

export function generateStaticParams() {
  return ["privacy", "terms", "refund"].flatMap((slug) => [
    { locale: "en", slug },
    { locale: "fr", slug },
    { locale: "ar", slug },
  ]);
}

export default async function LegalPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const resolved = await params;
  const page = legalPages[resolved.slug as keyof typeof legalPages];
  if (!page) notFound();

  return (
    <section className="section">
      <div className="container two-col">
        <div>
          <p className="eyebrow">Legal draft</p>
          <h1 className="display h1">{t(page.title, resolved.locale)}</h1>
        </div>
        <div className="stack">
          <p className="lede" style={{ color: "var(--ink)" }}>{t(page.body, resolved.locale)}</p>
          <p className="notice">This content is a launch placeholder and requires professional legal review before production.</p>
        </div>
      </div>
    </section>
  );
}
