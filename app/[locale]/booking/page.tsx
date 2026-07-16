import { BookingFlow } from "@/components/booking-flow";
import type { Locale } from "@/lib/i18n";
import "@/components/page.css";

export default async function BookingPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  return (
    <>
      <section className="program-hero grid-rule">
        <div className="container">
          <p className="eyebrow">{locale === "ar" ? "الحجز" : locale === "fr" ? "Reservation" : "Booking"}</p>
          <h1 className="display h1">{locale === "ar" ? "احجز بخطوات واضحة." : locale === "fr" ? "Reserver avec un flux clair." : "Book through a clear flow."}</h1>
          <p className="lede">
            {locale === "ar"
              ? "اختيار برنامج، باقة، وقت، بيانات، مراجعة، طريقة دفع، ثم تأكيد."
              : locale === "fr"
                ? "Programme, offre, horaire, contact, revision, paiement, confirmation."
                : "Program, package, time, lead information, review, payment method, confirmation."}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <BookingFlow locale={locale} />
        </div>
      </section>
    </>
  );
}
