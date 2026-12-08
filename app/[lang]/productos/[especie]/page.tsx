import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { isValidLang, LANGS } from "@/lib/i18n";
import { pageMeta, recortar, SITE_URL } from "@/lib/seo";
import { FICHAS, FICHA_LANGS, ficha, fichaLang } from "@/lib/especies";

type Params = Promise<{ lang: string; especie: string }>;

export function generateStaticParams() {
  return LANGS.flatMap((lang) => FICHAS.map((f) => ({ lang, especie: f.slug })));
}

const L = {
  title: { es: "proveedor y exportador", en: "supplier and exporter", pt: "fornecedor e exportador", ja: "サプライヤーおよび輸出業者", pl: "dostawca i eksporter", zh: "供应商和出口商", fr: "fournisseur et exportateur", nl: "leverancier en exporteur", ar: "مورّد ومصدّر", it: "fornitore ed esportatore", ru: "поставщик и экспортёр" },
  formats: { es: "Presentaciones", en: "Presentations", pt: "Apresentações", ja: "加工形態", pl: "Postać produktu", zh: "产品形态", fr: "Présentations", nl: "Presentaties", ar: "أشكال التجهيز", it: "Presentazioni", ru: "Виды продукции" },
  formatsNote: {
    es: "Se adapta a la especificación del cliente: calibre, empaque, glaseado y certificaciones.",
    en: "Adapted to the buyer's specification: size, packing, glazing and certifications.",
    pt: "Adaptado à especificação do cliente: calibre, embalagem, glaciamento e certificações.", ja: "サイズ、梱包、グレーズ、認証など、購入者の仕様に対応します。", pl: "Dostosowane do specyfikacji kupującego: rozmiar, pakowanie, glazurowanie i certyfikaty.", zh: "可根据买方规格定制：规格、包装、镀冰衣和认证。", fr: "Adapté au cahier des charges de l'acheteur : calibre, emballage, glaçage et certifications.", nl: "Aangepast aan de specificatie van de koper: maat, verpakking, glazuur en certificeringen.", ar: "يُكيَّف حسب مواصفات المشتري: الحجم، التعبئة، التزجيج والشهادات.", it: "Adattato alla specifica dell'acquirente: calibro, imballaggio, glassatura e certificazioni.", ru: "Адаптируется под спецификацию покупателя: размер, упаковка, глазировка и сертификаты.",
  },
  faq: { es: "Preguntas frecuentes", en: "Frequently asked questions", pt: "Perguntas frequentes", ja: "よくあるご質問", pl: "Często zadawane pytania", zh: "常见问题", fr: "Questions fréquentes", nl: "Veelgestelde vragen", ar: "الأسئلة الشائعة", it: "Domande frequenti", ru: "Часто задаваемые вопросы" },
  cta: { es: "Pedir cotización", en: "Request a quote", pt: "Pedir cotação", ja: "見積もりを依頼する", pl: "Poproś o wycenę", zh: "获取报价", fr: "Demander un devis", nl: "Offerte aanvragen", ar: "اطلب عرض سعر", it: "Richiedi un preventivo", ru: "Запросить цену" },
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, especie } = await params;
  const f = ficha(especie);
  if (!isValidLang(lang) || !f) return {};
  const fl = fichaLang(lang);
  const name = f.name[fl].charAt(0).toUpperCase() + f.name[fl].slice(1);
  // Sin texto propio en este idioma (zh, fr, nl, ar, it, ru): la ficha se ve en inglés, así que el canonical
  // apunta a /en y no se declara como traducción en el hreflang.
  return pageMeta({
    lang,
    path: `/productos/${f.slug}`,
    title: `${name}: ${L.title[fl]} | Euromar`,
    description: recortar(f.intro[fl]),
    image: { url: f.photo, width: 1264, height: 848, alt: `${name} — ${f.scientific}` },
    langs: FICHA_LANGS,
    canonicalLang: fl,
  });
}

export default async function FichaPage({ params }: { params: Params }) {
  const { lang, especie } = await params;
  const f = ficha(especie);
  if (!isValidLang(lang) || !f) notFound();
  const fl = fichaLang(lang);
  const name = f.name[fl].charAt(0).toUpperCase() + f.name[fl].slice(1);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: f.faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q[fl],
        acceptedAnswer: { "@type": "Answer", text: a[fl] },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: `${name} (${f.scientific})`,
      description: f.intro[fl],
      image: `${SITE_URL}${f.photo}`,
      countryOfOrigin: "AR",
      brand: { "@id": `${SITE_URL}/#org` },
      manufacturer: { "@id": `${SITE_URL}/#org` },
    },
  ];

  return (
    <div lang={fl} dir="ltr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative bg-navy-900 text-white py-20 overflow-hidden">
        <img src={f.photo} alt={`${name} — ${f.scientific}`} className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="relative max-w-4xl mx-auto px-4">
          <p className="text-gold-light text-sm italic mb-2">{f.scientific}</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            {name}: {L.title[fl]}
          </h1>
          <p className="text-slate-200 max-w-2xl leading-relaxed">{f.intro[fl]}</p>
        </div>
      </section>

      <section className="py-12 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 grid gap-8 md:grid-cols-2">
          <dl className="bg-white rounded-2xl border border-slate-100 p-6 space-y-3 text-sm">
            {f.facts.map(({ label, value }) => (
              <div key={label.en} className="flex flex-col sm:flex-row sm:gap-3">
                <dt className="font-semibold text-navy-900 sm:w-36 shrink-0">{label[fl]}</dt>
                <dd className="text-slate-600">{value[fl]}</dd>
              </div>
            ))}
          </dl>
          <div className="bg-white rounded-2xl border border-slate-100 p-6 text-sm">
            <h2 className="font-semibold text-navy-900 mb-3">{L.formats[fl]}</h2>
            <p className="text-slate-600 leading-relaxed mb-3">{f.formats[fl]}</p>
            <p className="text-slate-500 text-xs">{L.formatsNote[fl]}</p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-navy-900 mb-6">{L.faq[fl]}</h2>
          <div className="space-y-4">
            {f.faq.map(({ q, a }) => (
              <details key={q.en} open className="bg-white rounded-xl border border-slate-100 p-5">
                <summary className="font-semibold text-navy-900 cursor-pointer">{q[fl]}</summary>
                <p className="text-slate-600 mt-3 leading-relaxed text-sm">{a[fl]}</p>
              </details>
            ))}
          </div>
          <a
            href={`/${lang}/contacto`}
            className="inline-flex items-center justify-center min-h-[44px] mt-8 px-6 rounded-xl bg-gold-light text-navy-900 font-semibold"
          >
            {L.cta[fl]}
          </a>
        </div>
      </section>
    </div>
  );
}
