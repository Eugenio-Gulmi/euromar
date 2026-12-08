import type { MetadataRoute } from "next";
import { LANGS, type Lang } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import { FICHAS, FICHA_LANGS } from "@/lib/especies";

// Cada ruta con los idiomas en los que tiene texto propio. Las fichas por especie solo existen
// traducidas en FICHA_LANGS: en el resto de los idiomas se ven en inglés y no van al sitemap.
const PAGES: { path: string; langs: readonly Lang[] }[] = [
  ...["", "/productos", "/servicios", "/nosotros", "/contacto"].map((path) => ({ path, langs: LANGS })),
  ...FICHAS.map((f) => ({ path: `/productos/${f.slug}`, langs: FICHA_LANGS })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, langs }) =>
    langs.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          ...Object.fromEntries(langs.map((l) => [l, `${SITE_URL}/${l}${path}`])),
          "x-default": `${SITE_URL}/es${path}`,
        },
      },
    }))
  );
}
