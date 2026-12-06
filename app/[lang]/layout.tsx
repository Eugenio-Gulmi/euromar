import { notFound } from "next/navigation";
import { getDictionary, isValidLang, type Lang } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ORG_JSONLD } from "@/lib/seo";
import AvisoCookies from "@/components/AvisoCookies";
import { COOKIES } from "@/lib/textos-privacidad";
import ConsultaPopup from "@/components/ConsultaPopup";
import { CONSULTA } from "@/lib/textos-consulta";

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();

  const t = await getDictionary(lang as Lang);

  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <div lang={lang} dir={dir}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }} />
      <Header lang={lang} nav={t.nav} />
      <main className="flex-1">{children}</main>
      <Footer lang={lang} t={t} />
      <WhatsAppButton label={t.whatsapp_label} />
      <AvisoCookies lang={lang} t={COOKIES[lang as Lang]} />
      <ConsultaPopup lang={lang} t={CONSULTA[lang as Lang]} />
    </div>
  );
}
