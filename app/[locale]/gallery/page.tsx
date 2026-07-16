import Image from "next/image";
import { gallery } from "@/lib/content";
import { contentCommon, t, type Locale } from "@/lib/i18n";
import "@/components/page.css";

export default async function GalleryPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;

  return (
    <>
      <section className="program-hero grid-rule">
        <div className="container">
          <p className="eyebrow">{locale === "ar" ? "المعرض" : locale === "fr" ? "Galerie" : "Gallery"}</p>
          <h1 className="display h1">{locale === "ar" ? "مكان الصور المهنية القادمة." : locale === "fr" ? "La place des prochains visuels pro." : "The frame for professional media."}</h1>
          <p className="lede">{contentCommon[locale].placeholderMedia}</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {gallery.map((item) => (
              <figure className="gallery-item media-frame" key={item.category}>
                <Image src={item.src} alt={t(item.alt, locale)} width={1200} height={900} loading="lazy" />
                <figcaption>{item.category}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
