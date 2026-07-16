import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PricingTable } from "@/components/pricing-table";
import { programs } from "@/lib/content";
import { contentCommon, localizePath, t, type Locale } from "@/lib/i18n";
import "@/components/page.css";

export function generateStaticParams() {
  return programs.flatMap((program) => [
    { locale: "en", slug: program.slug },
    { locale: "fr", slug: program.slug },
    { locale: "ar", slug: program.slug },
  ]);
}

export default async function ProgramDetailPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const resolved = await params;
  const locale = resolved.locale;
  const program = programs.find((item) => item.slug === resolved.slug);
  if (!program) notFound();

  return (
    <>
      <section className="program-hero grid-rule">
        <div className="container program-hero-grid">
          <div>
            <p className="eyebrow">{t(program.kicker, locale)}</p>
            <h1 className="display h1">{t(program.name, locale)}</h1>
            <p className="lede">{t(program.summary, locale)}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href={localizePath(locale, `/booking?program=${program.slug}`)}>
                {contentCommon[locale].book}
              </Link>
              <Link className="button button-secondary" href={localizePath(locale, "/pricing")}>
                {locale === "ar" ? "عرض الاسعار" : locale === "fr" ? "Voir tarifs" : "View pricing"}
              </Link>
            </div>
          </div>
          <div className="media-frame">
            <Image src={program.image} alt="" width={1200} height={900} priority />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container program-detail-grid">
          <article className="rule-card">
            <p className="eyebrow">{locale === "ar" ? "لمن" : locale === "fr" ? "Pour qui" : "Who it is for"}</p>
            <h2>{t(program.audience, locale)}</h2>
          </article>
          <article className="rule-card">
            <p className="eyebrow">{locale === "ar" ? "المشكلة" : locale === "fr" ? "Probleme" : "Problem solved"}</p>
            <p className="copy">{t(program.summary, locale)}</p>
          </article>
          <article className="rule-card">
            <p className="eyebrow">{locale === "ar" ? "المنهج" : locale === "fr" ? "Methode" : "Methodology"}</p>
            <ul className="stack">
              {program.method.map((item) => (
                <li key={item.en}>{t(item, locale)}</li>
              ))}
            </ul>
          </article>
          <article className="rule-card">
            <p className="eyebrow">{locale === "ar" ? "ما يتضمنه" : locale === "fr" ? "Inclus" : "What is included"}</p>
            <ul className="stack">
              {program.includes.map((item) => (
                <li key={item.en}>{t(item, locale)}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section bronze-band">
        <div className="container two-col">
          <div>
            <p className="eyebrow">{locale === "ar" ? "التتبع والاثبات" : locale === "fr" ? "Suivi et preuve" : "Tracking and proof"}</p>
            <h2 className="display h2">{locale === "ar" ? "نتائج موثقة فقط." : locale === "fr" ? "Seulement des preuves verifiees." : "Only verified proof."}</h2>
          </div>
          <div className="stack">
            <p className="copy">{t(program.proofNote, locale)}</p>
            <p className="notice">
              {locale === "ar"
                ? "لا تنشر صور العملاء او شهاداتهم الا بعد موافقة صريحة."
                : locale === "fr"
                  ? "Les photos et temoignages clients ne sont publies qu'apres consentement explicite."
                  : "Client photos and testimonials are published only with explicit consent."}
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{locale === "ar" ? "لقطة الاسعار" : locale === "fr" ? "Apercu tarifs" : "Pricing snapshot"}</p>
              <h2 className="display h2">{locale === "ar" ? "اختر الباقة ثم احجز." : locale === "fr" ? "Choisir une offre puis reserver." : "Choose a package, then book."}</h2>
            </div>
          </div>
          <PricingTable locale={locale} />
        </div>
      </section>

      <section className="section-tight dark-band">
        <div className="container two-col">
          <h2 className="display h2">FAQ</h2>
          <div className="faq-list">
            <details>
              <summary>{locale === "ar" ? "هل يمكن التدريب اونلاين؟" : locale === "fr" ? "Le coaching en ligne est-il possible ?" : "Can this be coached online?"}</summary>
              <p>{locale === "ar" ? "نعم، حسب البرنامج والمعدات والهدف." : locale === "fr" ? "Oui, selon le programme, le materiel et l'objectif." : "Yes, depending on the program, equipment, and goal."}</p>
            </details>
            <details>
              <summary>{locale === "ar" ? "هل الاسعار نهائية؟" : locale === "fr" ? "Les prix sont-ils finaux ?" : "Are prices final?"}</summary>
              <p>{locale === "ar" ? "لا. الاسعار الحقيقية تحتاج اعتمادا من خيري قبل الاطلاق." : locale === "fr" ? "Non. Les prix reels doivent etre valides par Khayri avant lancement." : "No. Final prices must be approved by Khayri before launch."}</p>
            </details>
            <details>
              <summary>{locale === "ar" ? "هل هناك وعود طبية؟" : locale === "fr" ? "Y a-t-il des promesses medicales ?" : "Are there medical promises?"}</summary>
              <p>{locale === "ar" ? "لا. التدريب موجه للياقة والاداء ولا يستبدل الاستشارة الطبية." : locale === "fr" ? "Non. Le coaching vise fitness/performance et ne remplace pas un avis medical." : "No. Coaching supports fitness and performance and does not replace medical advice."}</p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
