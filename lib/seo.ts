import type { Metadata } from "next";
import { LANGS, type Lang } from "@/lib/i18n";

export const SITE_URL = "https://euromar.com.ar";

/**
 * Canonical + hreflang de una página. Cada idioma apunta a sí mismo como canonical
 * y declara sus traducciones, para que Google no las trate como duplicados.
 * path: "" para el inicio, "/productos", "/servicios", etc.
 */
export function alternatesFor(lang: Lang, path: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of LANGS) languages[l] = `/${l}${path}`;
  languages["x-default"] = `/es${path}`;
  return { canonical: `/${lang}${path}`, languages };
}

/** Datos estructurados (schema.org) de la empresa: los leen Google y los asistentes de IA. */
export const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: "Euromar S.A.",
  url: SITE_URL,
  logo: `${SITE_URL}/euromar-logo.svg`,
  foundingDate: "1975",
  description:
    "Argentine seafood trading and export company based in Mar del Plata since 1975: hake, Argentine red shrimp, Illex squid, toothfish, mussels, breaded products, fishmeal and fish oil.",
  address: { "@type": "PostalAddress", addressLocality: "Mar del Plata", addressRegion: "Buenos Aires", addressCountry: "AR" },
  areaServed: ["US", "BR", "EU", "CN", "Worldwide"],
  knowsAbout: [
    "Argentine hake (Merluccius hubbsi)", "Argentine red shrimp (Pleoticus muelleri)", "Illex squid (Illex argentinus)",
    "Patagonian toothfish", "frozen seafood export", "fishmeal", "fish oil",
  ],
  contactPoint: [
    { "@type": "ContactPoint", contactType: "sales", telephone: "+54-223-594-2314", availableLanguage: ["es", "en", "zh", "pt"] },
    { "@type": "ContactPoint", contactType: "customer service", telephone: "+54-223-421-7777", email: "hpedeconi@euromar.com.ar", availableLanguage: ["es", "en"] },
  ],
};
