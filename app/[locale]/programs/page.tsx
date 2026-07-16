import Image from "next/image";
import Link from "next/link";
import { programs } from "@/lib/content";
import { localizePath, t, type Locale } from "@/lib/i18n";
import "@/components/page.css";

export default async function ProgramsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  return (
    <>
      <section className="program-hero grid-rule">
        <div className="container">
          <p className="eyebrow">{locale === "ar" ? "البرامج" : locale === "fr" ? "Programmes" : "Programs"}</p>
          <h1 className="display h1">{locale === "ar" ? "اختر مشكلة التدريب الصحيحة." : locale === "fr" ? "Choisir le bon probleme d'entrainement." : "Choose the right training problem."}</h1>
          <p className="lede">
            {locale === "ar"
              ? "كل صفحة برنامج تشرح الجمهور، المنهج، ما يتضمنه التدريب، التتبع، الاثبات المطلوب، وخطوة الحجز."
              : locale === "fr"
                ? "Chaque page explique audience, methode, inclusions, suivi, preuve necessaire et reservation."
                : "Each program page explains audience, method, inclusions, tracking, proof needs, and booking route."}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="two-col">
            {programs.map((program) => (
              <Link className="rule-card" href={localizePath(locale, `/programs/${program.slug}`)} key={program.slug}>
                <div className="media-frame" style={{ minHeight: 250 }}>
                  <Image src={program.image} alt="" width={1200} height={900} />
                </div>
                <p className="eyebrow">{t(program.kicker, locale)}</p>
                <h2 className="display h3">{t(program.name, locale)}</h2>
                <p className="copy">{t(program.summary, locale)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
