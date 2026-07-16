import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/icon";
import { PricingTable } from "@/components/pricing-table";
import { SectionTitle } from "@/components/section-title";
import "@/components/page.css";
import { biography, brand, homeCopy, methodology, programs, results } from "@/lib/content";
import { contentCommon, direction, isLocale, localizePath, t } from "@/lib/i18n";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <section className="hero grid-rule">
        <div className="hero-media" aria-hidden="true">
          <Image src="/media/hero-placeholder.svg" alt="" fill priority sizes="100vw" />
        </div>
        <div className="container hero-content">
          <div className="hero-title">
            <p className="eyebrow">{t(homeCopy.heroKicker, locale)}</p>
            <h1 className="display h1 brand-heading">
              <span>KILLA</span>
              <span>Performance</span>
            </h1>
            <p className="lede">{brand.person}. {t(brand.tagline, locale)} {t(homeCopy.heroBody, locale)}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href={localizePath(locale, "/booking")}>
                {contentCommon[locale].consultation}
                <ArrowIcon mirrored={direction(locale) === "rtl"} />
              </Link>
              <Link className="button button-secondary" href={localizePath(locale, "/programs")}>
                {contentCommon[locale].explore}
              </Link>
            </div>
          </div>
          <div className="hero-bottom">
            <div className="trust-strip" aria-label="Verified credibility signals">
              {homeCopy.trust.map((item) => (
                <div className="trust-item" key={item.label.en}>
                  <strong>{t(item.label, locale)}</strong>
                  <span>{t(item.value, locale)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            locale={locale}
            eyebrow={{ en: "Choose your path", fr: "Choisir votre axe", ar: "اختر مسارك" }}
            title={{ en: "Four ways into structured performance.", fr: "Quatre portes vers la performance structuree.", ar: "اربعة مسارات نحو اداء منظم." }}
            body={{
              en: "Each program has a different training problem, but the operating system is consistent: assessment, progression, technical coaching, and measurable feedback.",
              fr: "Chaque programme traite un probleme different, avec un systeme commun: evaluation, progression, coaching technique et feedback mesurable.",
              ar: "كل برنامج يعالج مشكلة تدريبية مختلفة، لكن النظام واحد: تقييم، تدرج، تدريب تقني، وملاحظات قابلة للقياس.",
            }}
          />
          <div className="program-editorial">
            <Link className="program-feature media-frame" href={localizePath(locale, "/programs/hyrox")}>
              <Image src="/media/hyrox-placeholder.svg" alt="" fill sizes="(max-width: 980px) 100vw, 58vw" />
              <div className="program-feature-body">
                <p className="eyebrow">{t(programs[0].kicker, locale)}</p>
                <h3 className="display h3">{t(programs[0].name, locale)}</h3>
                <p>{t(programs[0].audience, locale)}</p>
              </div>
            </Link>
            <div className="program-side">
              {programs.slice(1).map((program) => (
                <Link key={program.slug} className="program-tile" href={localizePath(locale, `/programs/${program.slug}`)}>
                  <Image src={program.image} alt="" fill sizes="(max-width: 980px) 100vw, 40vw" />
                  <div className="program-tile-body">
                    <p className="eyebrow">{t(program.kicker, locale)}</p>
                    <h3 className="display h3">{t(program.name, locale)}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section dark-band">
        <div className="container two-col">
          <div>
            <p className="eyebrow">{locale === "ar" ? "عن المدرب" : locale === "fr" ? "A propos du coach" : "About the coach"}</p>
            <h2 className="display h2">{locale === "ar" ? "من القيروان الى الرياض." : locale === "fr" ? "De Kairouan a Riyad." : "From Kairouan to Riyadh."}</h2>
          </div>
          <div className="stack">
            <p className="lede">{t(biography.intro, locale)}</p>
            <p>{t(biography.story, locale)}</p>
            <Link className="button button-secondary" href={localizePath(locale, "/about")}>
              {locale === "ar" ? "اقرا المسار" : locale === "fr" ? "Lire le parcours" : "Read the story"}
            </Link>
          </div>
        </div>
      </section>

      <section className="section bronze-band">
        <div className="container">
          <SectionTitle
            locale={locale}
            eyebrow={{ en: "Method", fr: "Methode", ar: "المنهج" }}
            title={{ en: "A coaching loop, not a slogan.", fr: "Une boucle de coaching, pas un slogan.", ar: "دورة تدريبية وليست شعارا." }}
            body={{
              en: "The design motif is a performance system because the coaching itself works as one: inputs, intervention, output, feedback, adaptation.",
              fr: "Le motif visuel vient du systeme de performance: donnees, intervention, resultat, feedback, adaptation.",
              ar: "الفكرة البصرية هي نظام اداء لان التدريب نفسه يعمل كنظام: مدخلات، تدخل، نتائج، ملاحظات، تعديل.",
            }}
          />
          <div className="method-grid">
            {methodology.map((item) => (
              <article className="method-step" key={item.step}>
                <strong>{item.step}</strong>
                <h3>{t(item.title, locale)}</h3>
                <p className="copy">{t(item.body, locale)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            locale={locale}
            eyebrow={{ en: "Results system", fr: "Systeme resultats", ar: "نظام النتائج" }}
            title={{ en: "Proof will be published with consent.", fr: "La preuve sera publiee avec consentement.", ar: "تنشر النتائج بالموافقة فقط." }}
            body={{
              en: "The result model is ready for before/after imagery, quotes, program attribution, video, and consent status. Current entries are clearly labeled placeholders.",
              fr: "Le modele accepte photos avant/apres, citations, programme, video et consentement. Les entrees actuelles sont des placeholders explicites.",
              ar: "النموذج جاهز لصور قبل/بعد، اقتباسات، البرنامج، الفيديو وحالة الموافقة. العناصر الحالية مؤقتة وواضحة.",
            }}
          />
          <div className="three-col">
            {results.map((result) => (
              <article className="rule-card result-card" key={result.id}>
                <div>
                  <p className="result-status">{result.consentToPublish ? "Approved" : "Consent pending"}</p>
                  <h3 className="display h3">{result.clientInitials}</h3>
                  <p>{t(result.outcome, locale)}</p>
                </div>
                <p className="copy">{t(result.quote, locale)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark-band">
        <div className="container">
          <SectionTitle
            locale={locale}
            eyebrow={{ en: "Pricing architecture", fr: "Architecture tarifs", ar: "هيكلة الاسعار" }}
            title={{ en: "Transparent packages, pending final prices.", fr: "Offres claires, prix finaux a confirmer.", ar: "باقات واضحة والاسعار النهائية قيد الاعتماد." }}
            body={{
              en: "SAR and TND switching is implemented. Real prices remain centralized and can be edited from content/CMS before launch.",
              fr: "Le switch SAR/TND est implemente. Les prix reels restent centralises et modifiables depuis le contenu/CMS avant lancement.",
              ar: "تم تنفيذ اختيار SAR/TND. الاسعار الحقيقية مركزية ويمكن تعديلها من المحتوى/CMS قبل الاطلاق.",
            }}
          />
          <PricingTable locale={locale} />
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <p className="eyebrow">{locale === "ar" ? "الخطوة التالية" : locale === "fr" ? "Prochaine etape" : "Next step"}</p>
            <h2 className="display h2">{locale === "ar" ? "تدرب بهيكل واضح." : locale === "fr" ? "S'entrainer avec structure." : "Train with structure."}</h2>
          </div>
          <div className="stack">
            <p className="copy">
              {locale === "ar"
                ? "ابدأ باستشارة مجانية لتحديد البرنامج، اللغة، المنطقة الزمنية، وخطوة الدفع المناسبة."
                : locale === "fr"
                  ? "Commencez par une consultation gratuite pour definir programme, langue, fuseau horaire et mode de paiement."
                  : "Start with a free consultation to match the program, language, timezone, and payment route."}
            </p>
            <Link className="button button-primary" href={localizePath(locale, "/booking")}>
              {contentCommon[locale].consultation}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
