import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isValidLang, type Lang } from "@/lib/i18n";
import { alternatesFor } from "@/lib/seo";
import { PRIVACIDAD } from "@/lib/textos-privacidad";
import EleccionCookies from "@/components/EleccionCookies";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  const t = PRIVACIDAD[lang as Lang];
  return { title: `${t.titulo} | Euromar SA`, description: t.meta, alternates: alternatesFor(lang as Lang, "/privacidad"), robots: { index: false, follow: true } };
}

export default async function PrivacidadPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();
  const t = PRIVACIDAD[lang as Lang];
  return (
    <section className="py-16">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-navy-900">{t.titulo}</h1>
        <div className="mt-8 space-y-6">
          {t.secciones.map(([h, p]) => (
            <div key={h}>
              <h2 className="font-semibold text-navy-900">{h}</h2>
              <p className="mt-1 text-slate-600 leading-relaxed">{p}</p>
            </div>
          ))}
        </div>
        <EleccionCookies t={t} />
      </div>
    </section>
  );
}
