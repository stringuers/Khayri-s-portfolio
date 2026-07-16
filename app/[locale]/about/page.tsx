import Image from "next/image";
import { biography, certifications, education, timeline } from "@/lib/content";
import { t, type Locale } from "@/lib/i18n";
import "@/components/page.css";

export default async function AboutPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  return (
    <>
      <section className="program-hero grid-rule">
        <div className="container program-hero-grid">
          <div>
            <p className="eyebrow">{locale === "ar" ? "عن خيري الكيلاني" : locale === "fr" ? "A propos de Khayri Kilani" : "About Khayri Kilani"}</p>
            <h1 className="display h1">{locale === "ar" ? "مدرب مبني على التعليم والتطبيق." : locale === "fr" ? "Un coach forme par l'etude et le terrain." : "A coach built by study and the floor."}</h1>
            <p className="lede">{t(biography.intro, locale)}</p>
          </div>
          <div className="media-frame">
            <Image src="/media/portrait-placeholder.svg" alt="Approved Khayri Kilani portrait placeholder" width={1200} height={900} priority />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <p className="eyebrow">{locale === "ar" ? "السيرة" : locale === "fr" ? "Biographie" : "Biography"}</p>
            <h2 className="display h2">{locale === "ar" ? "قيروان. تعليم رياضي. تدريب احترافي. الرياض." : locale === "fr" ? "Kairouan. Education sportive. Coaching. Riyad." : "Kairouan. Sport education. Coaching. Riyadh."}</h2>
          </div>
          <p className="copy">{t(biography.story, locale)}</p>
        </div>
      </section>

      <section className="section bronze-band">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{locale === "ar" ? "التعليم" : locale === "fr" ? "Education" : "Education"}</p>
              <h2 className="display h2">{locale === "ar" ? "قاعدة اكاديمية موثقة." : locale === "fr" ? "Base academique verifiee." : "Verified academic base."}</h2>
            </div>
          </div>
          <div className="three-col">
            {education.map((item) => (
              <article className="rule-card" key={item.period}>
                <p className="eyebrow">{item.period} / {item.place}</p>
                <h3>{t(item.title, locale)}</h3>
                {item.body ? <p className="copy">{t(item.body, locale)}</p> : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <p className="eyebrow">{locale === "ar" ? "الشهادات" : locale === "fr" ? "Certifications" : "Certifications"}</p>
            <h2 className="display h2">{locale === "ar" ? "اعتمادات لا شعارات." : locale === "fr" ? "Des credentials, pas des slogans." : "Credentials, not slogans."}</h2>
          </div>
          <div>
            <h3>{locale === "ar" ? "مهني / اكاديمي" : locale === "fr" ? "Professionnel / academique" : "Professional / academic"}</h3>
            <ul className="cert-grid">
              {certifications.professional.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3>{locale === "ar" ? "Les Mills" : "Les Mills"}</h3>
            <ul className="cert-grid">
              {certifications.lesMills.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="notice">
              {locale === "ar"
                ? "يجب تأكيد حالة الترخيص التجاري الحالية قبل تسويق اسماء البرامج كخدمة مباشرة."
                : locale === "fr"
                  ? "Le statut de licence commerciale doit etre confirme avant promotion directe des noms de programmes."
                  : "Current commercial licensing should be confirmed before prominently marketing trademarked program names."}
            </p>
          </div>
        </div>
      </section>

      <section className="section dark-band">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{locale === "ar" ? "المسار المهني" : locale === "fr" ? "Parcours" : "Career timeline"}</p>
              <h2 className="display h2">{locale === "ar" ? "تجربة في القاعة، الملعب، والمدرسة." : locale === "fr" ? "Experience en salle, terrain et ecole." : "Experience in gym, field, and school."}</h2>
            </div>
          </div>
          <div className="timeline">
            {timeline.map((item) => (
              <article className="timeline-row" key={item.period}>
                <time>{item.period}</time>
                <div>
                  <h3>{t(item.title, locale)}</h3>
                  <p>{t(item.body, locale)}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="metric-row" style={{ marginTop: 40 }}>
            <div className="metric-cell"><strong>Arabic</strong><span>Mother tongue</span></div>
            <div className="metric-cell"><strong>French</strong><span>B1 all skills</span></div>
            <div className="metric-cell"><strong>English</strong><span>B1 all skills</span></div>
            <div className="metric-cell"><strong>Riyadh</strong><span>Current base</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
