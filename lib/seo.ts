import type { Metadata } from "next";
import { LANGS, type Lang } from "@/lib/i18n";

export const SITE_URL = "https://euromar.com.ar";

/**
 * Canonical + hreflang de una página. Cada idioma apunta a sí mismo como canonical
 * y declara sus traducciones, para que Google no las trate como duplicados.
 * path: "" para el inicio, "/productos", "/servicios", etc.
 * langs: idiomas en los que la página tiene texto propio (por defecto, todos).
 */
export function alternatesFor(lang: Lang, path: string, langs: readonly Lang[] = LANGS): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of langs) languages[l] = `/${l}${path}`;
  languages["x-default"] = `/es${path}`;
  return { canonical: `/${lang}${path}`, languages };
}

/** og:locale de cada idioma (formato de Open Graph). */
export const OG_LOCALE: Record<Lang, string> = {
  es: "es_ES", en: "en_US", zh: "zh_CN", fr: "fr_FR", nl: "nl_NL", ar: "ar_AR",
  pt: "pt_BR", it: "it_IT", ru: "ru_RU", ja: "ja_JP", pl: "pl_PL",
};

export const SITE_NAME = "Euromar SA";
/** Imagen para compartir cuando la página no tiene una propia (1280×720). */
export const OG_IMAGE = { url: "/images/hero-muelle-grok.jpg", width: 1280, height: 720 };

const FIN_DE_FRASE = /[.!?。！？]$/;
const FRASES = /.+?(?:[.!?](?=\s+[\p{Lu}\p{Lo}])|[。！？]|$)\s*/gu;
/** Corta en una palabra y agrega "…" (solo cuando ni la primera frase entra). */
function cortar(texto: string, max: number): string {
  if (texto.length <= max) return texto;
  const corte = texto.slice(0, max - 1);
  const esp = corte.lastIndexOf(" ");
  return `${(esp > max * 0.6 ? corte.slice(0, esp) : corte).replace(/[\s,;:·—-]+$/, "")}…`;
}
/** Puntuación propia de cada escritura: punto final, separador de listas y espacio entre frases. */
const PUNTUACION: Partial<Record<Lang, { fin: string; lista: string; sep: string }>> = {
  zh: { fin: "。", lista: "、", sep: "" },
  ja: { fin: "。", lista: "、", sep: "" },
  ar: { fin: ".", lista: "، ", sep: " " },
};

/**
 * Arma una descripción con textos que ya existen traducidos, sin cortar ninguno por la mitad.
 * Cada parte es un texto (se suma frase por frase, entera, mientras entre en `max`) o una lista
 * (se suman los elementos que entren, mínimo dos). La primera frase va siempre.
 */
export function describir(lang: Lang, partes: (string | string[])[], max = 160): string {
  const { fin, lista, sep } = PUNTUACION[lang] ?? { fin: ".", lista: ", ", sep: " " };
  let out = "";
  const sumar = (frase: string) => {
    const f = frase.trim();
    if (!f) return false;
    // Sin punto final detrás de un mail o un teléfono.
    const conPunto = FIN_DE_FRASE.test(f) || f.includes("@") ? f : `${f}${fin}`;
    if (!out) out = cortar(conPunto, max);
    else if (out.length + sep.length + conPunto.length <= max) out += sep + conPunto;
    else return false;
    return true;
  };
  for (const parte of partes) {
    if (Array.isArray(parte)) {
      for (let n = parte.length; n >= 2; n--) if (sumar(parte.slice(0, n).join(lista))) break;
    } else {
      for (const frase of parte.match(FRASES) ?? [parte]) if (!sumar(frase)) break;
    }
  }
  return out;
}

/** Corta un texto largo en frases enteras hasta `max`; si la primera se pasa por más de 10 caracteres, corta en una palabra y agrega "…". */
export function recortar(texto: string, max = 160): string {
  if (texto.length <= max) return texto;
  let out = "";
  for (const f of texto.match(FRASES) ?? [texto]) {
    if ((out + f).trimEnd().length > max) break;
    out += f;
  }
  if (out.trim()) return out.trim();
  // Una primera frase apenas más larga que `max` se deja entera antes que cortarla.
  const primera = (texto.match(FRASES) ?? [texto])[0].trim();
  return primera.length <= max + 10 ? primera : cortar(texto, max);
}

/**
 * Metadatos completos de una página: title, description, canonical, hreflang, Open Graph y Twitter.
 * - langs: idiomas con texto propio; solo esos entran en el hreflang.
 * - canonicalLang: si la página se muestra en otro idioma (no hay traducción), el canonical apunta
 *   a esa versión y no se declara hreflang.
 */
export function pageMeta(o: {
  lang: Lang;
  path: string;
  title: string;
  description: string;
  image?: { url: string; width: number; height: number; alt?: string };
  langs?: readonly Lang[];
  canonicalLang?: Lang;
}): Metadata {
  const langs = o.langs ?? LANGS;
  const contenido = o.canonicalLang ?? o.lang; // idioma real del texto
  const alternates: Metadata["alternates"] =
    contenido === o.lang ? alternatesFor(o.lang, o.path, langs) : { canonical: `/${contenido}${o.path}` };
  const image = o.image ?? OG_IMAGE;
  return {
    title: o.title,
    description: o.description,
    alternates,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: o.title,
      description: o.description,
      url: `/${contenido}${o.path}`,
      locale: OG_LOCALE[contenido],
      alternateLocale: langs.filter((l) => l !== contenido).map((l) => OG_LOCALE[l]),
      images: [image],
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [image.url] },
  };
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
