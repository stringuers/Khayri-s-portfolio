import { results } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";
import "@/components/page.css";

const filters = [
  { id: "all", label: { en: "All", fr: "Tous", ar: "الكل" } },
  { id: "weight-loss", label: { en: "Weight Loss", fr: "Perte de poids", ar: "خسارة وزن" } },
  { id: "muscle-gain", label: { en: "Muscle Gain", fr: "Prise de muscle", ar: "بناء عضل" } },
  { id: "performance", label: { en: "Performance", fr: "Performance", ar: "اداء" } },
];

export default async function ResultsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ filter?: string }>;
}) {
  const { locale } = await params;
  const resolvedSearch = await searchParams;
  const active = resolvedSearch.filter ?? "all";
  const visible = active === "all" ? results : results.filter((item) => item.category === active);

  return (
    <>
      <section className="program-hero grid-rule">
        <div className="container">
          <p className="eyebrow">{locale === "ar" ? "النتائج" : locale === "fr" ? "Resultats" : "Results"}</p>
          <h1 className="display h1">{locale === "ar" ? "نظام اثبات جاهز للموافقة." : locale === "fr" ? "Un systeme de preuve pret pour consentement." : "A proof system ready for consent."}</h1>
          <p className="lede">
            {locale === "ar"
              ? "لا توجد نتائج مخترعة. هذه الصفحة تعرض بنية قابلة للنمو وتخفي اي حالة بلا موافقة نشر."
              : locale === "fr"
                ? "Aucun resultat invente. Cette page presente une structure evolutive et isole les cas sans consentement."
                : "No fabricated results. This page shows the scalable structure and isolates any case without publish consent."}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="filter-row">
            {filters.map((filter) => (
              <a className={active === filter.id ? "active" : ""} href={`?filter=${filter.id}`} key={filter.id}>
                {t(filter.label, locale)}
              </a>
            ))}
          </div>
          <div className="three-col">
            {visible.map((result) => (
              <article className="rule-card result-card" key={result.id}>
                <div>
                  <p className="result-status">{result.consentToPublish ? "Consent approved" : "Consent pending"}</p>
                  <h2 className="display h3">{result.clientInitials}</h2>
                  <p><strong>{result.program}</strong></p>
                  <p>{t(result.timeframe, locale)}</p>
                </div>
                <div>
                  <p>{t(result.outcome, locale)}</p>
                  <p className="copy">{t(result.quote, locale)}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="notice" style={{ marginTop: 28 }}>
            {locale === "ar"
              ? "النتائج الفردية تختلف. صور العملاء وشهاداتهم تنشر فقط بعد موافقة صريحة."
              : locale === "fr"
                ? "Les resultats individuels varient. Les photos et temoignages sont publies uniquement avec permission."
                : "Individual results vary. Client photos and testimonials are published with permission."}
          </p>
        </div>
      </section>
    </>
  );
}
