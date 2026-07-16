import type { Locale } from "@/lib/i18n";
import "@/components/page.css";

export default async function InsightsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <section className="section">
      <div className="container two-col">
        <div>
          <p className="eyebrow">{locale === "ar" ? "المقالات" : locale === "fr" ? "Insights" : "Insights"}</p>
          <h1 className="display h1">{locale === "ar" ? "محرك محتوى SEO جاهز." : locale === "fr" ? "Moteur SEO pret." : "SEO content engine ready."}</h1>
        </div>
        <div className="stack">
          <p className="copy">
            {locale === "ar"
              ? "الفئات المقترحة: Hyrox، القوة، conditioning، خسارة الدهون، بناء العضلات، الاستشفاء، الاعداد البدني."
              : locale === "fr"
                ? "Categories prevues: Hyrox, force, conditioning, perte de graisse, prise de muscle, recuperation, preparation physique."
                : "Planned categories: Hyrox, strength, conditioning, fat loss, muscle gain, recovery, physical preparation."}
          </p>
          <p className="notice">Phase 1 includes architecture; published articles should be added after copy review and translation.</p>
        </div>
      </div>
    </section>
  );
}
