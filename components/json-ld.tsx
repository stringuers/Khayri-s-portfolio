import { brand } from "@/lib/content";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: brand.name,
    founder: {
      "@type": "Person",
      name: brand.person,
      jobTitle: "Physical preparation and fitness coach",
      sameAs: [brand.instagram, brand.linkedin],
    },
    areaServed: ["Saudi Arabia", "Tunisia", "GCC", "Online"],
    serviceType: ["Hyrox preparation", "Physical preparation", "Personal training", "Lifestyle coaching"],
    email: brand.email,
    telephone: brand.phoneKsa,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
