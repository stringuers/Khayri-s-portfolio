import Link from "next/link";
import { brand } from "@/lib/content";
import { localizePath, type Locale } from "@/lib/i18n";
import "@/components/page.css";

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <>
      <section className="program-hero grid-rule">
        <div className="container">
          <p className="eyebrow">{locale === "ar" ? "تواصل" : locale === "fr" ? "Contact" : "Contact"}</p>
          <h1 className="display h1">{locale === "ar" ? "واتساب اولا. البريد والسوشيال دائما." : locale === "fr" ? "WhatsApp d'abord. Email et social ensuite." : "WhatsApp first. Email and social always."}</h1>
        </div>
      </section>
      <section className="section">
        <div className="container two-col">
          <div className="stack">
            <a className="button button-primary" href={`${brand.whatsappUrl}?text=${encodeURIComponent("Hi Khayri, I want to discuss coaching.")}`}>WhatsApp {brand.whatsapp}</a>
            <a className="button button-dark" href={`mailto:${brand.email}`}>{brand.email}</a>
            <a className="button button-secondary" href={brand.instagram}>Instagram @kileni.khairi_63</a>
            <a className="button button-secondary" href={brand.linkedin}>LinkedIn</a>
          </div>
          <form className="stack" aria-label="Contact form">
            <div className="form-grid">
              <label className="field"><span>{locale === "ar" ? "الاسم" : locale === "fr" ? "Nom" : "Name"}</span><input name="name" autoComplete="name" /></label>
              <label className="field"><span>Email</span><input name="email" type="email" autoComplete="email" /></label>
              <label className="field"><span>{locale === "ar" ? "الهاتف" : locale === "fr" ? "Telephone" : "Phone"}</span><input name="phone" inputMode="tel" autoComplete="tel" /></label>
              <label className="field"><span>{locale === "ar" ? "المدينة" : locale === "fr" ? "Ville" : "City"}</span><input name="city" autoComplete="address-level2" /></label>
            </div>
            <label className="field"><span>{locale === "ar" ? "رسالتك" : locale === "fr" ? "Message" : "Message"}</span><textarea name="message" /></label>
            <p className="notice">{locale === "ar" ? "النموذج جاهز للربط بمزود بريد او CRM." : locale === "fr" ? "Formulaire pret pour integration email ou CRM." : "Form ready for email provider or CRM integration."}</p>
            <Link className="button button-primary" href={localizePath(locale, "/booking")}>{locale === "ar" ? "ابدأ بالحجز" : locale === "fr" ? "Commencer par reserver" : "Start with booking"}</Link>
          </form>
        </div>
      </section>
    </>
  );
}
