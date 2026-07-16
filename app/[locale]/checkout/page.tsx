import type { Locale } from "@/lib/i18n";
import "@/components/page.css";

export default async function CheckoutPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ booking?: string }>;
}) {
  const { locale } = await params;
  const resolvedSearch = await searchParams;
  return (
    <section className="section">
      <div className="container two-col">
        <div>
          <p className="eyebrow">{locale === "ar" ? "الدفع التجريبي" : locale === "fr" ? "Checkout sandbox" : "Sandbox checkout"}</p>
          <h1 className="display h1">{locale === "ar" ? "جاهز للمزود الحقيقي." : locale === "fr" ? "Pret pour le prestataire reel." : "Ready for the real provider."}</h1>
        </div>
        <div className="stack">
          <p className="notice">
            {locale === "ar"
              ? "هذه صفحة دفع تجريبية. الدفع الحقيقي يجب ان يستخدم hosted checkout وتحقق webhook من الخادم."
              : locale === "fr"
                ? "Cette page est un checkout sandbox. Le paiement reel doit utiliser hosted checkout et verification webhook cote serveur."
                : "This is a sandbox checkout page. Production payments must use hosted checkout and server-side webhook verification."}
          </p>
          <p>Booking reference: {resolvedSearch.booking ?? "not supplied"}</p>
        </div>
      </div>
    </section>
  );
}
