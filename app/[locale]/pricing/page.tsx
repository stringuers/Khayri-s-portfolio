import { PricingTable } from "@/components/pricing-table";
import { providerSetupNotes } from "@/lib/payments";
import type { Locale } from "@/lib/i18n";
import "@/components/page.css";

export default async function PricingPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  return (
    <>
      <section className="program-hero grid-rule">
        <div className="container">
          <p className="eyebrow">{locale === "ar" ? "الاسعار" : locale === "fr" ? "Tarifs" : "Pricing"}</p>
          <h1 className="display h1">{locale === "ar" ? "اسعار شفافة، بدون ارقام مخترعة." : locale === "fr" ? "Tarifs transparents, sans faux prix." : "Transparent pricing, no invented numbers."}</h1>
          <p className="lede">
            {locale === "ar"
              ? "تم بناء اختيار العملة SAR/TND. الاسعار النهائية تحتاج اعتمادا من خيري قبل الاطلاق."
              : locale === "fr"
                ? "Le choix SAR/TND est pret. Les prix finaux doivent etre valides par Khayri avant lancement."
                : "SAR/TND switching is ready. Final prices must be approved by Khayri before launch."}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <PricingTable locale={locale} />
        </div>
      </section>
      <section className="section-tight bronze-band">
        <div className="container">
          <h2 className="display h2">{locale === "ar" ? "الدفع" : locale === "fr" ? "Paiement" : "Payment architecture"}</h2>
          <div className="three-col">
            {providerSetupNotes.map((note) => (
              <article className="rule-card" key={note}>{note}</article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
