import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import { notFound } from "next/navigation";
import { REGIONES_UE, K_COOKIES } from "@/lib/consentimiento";
import "../globals.css";
import Origen from "@/components/Origen";
import { getDictionary, isValidLang, LANGS, type Lang } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { ORG_JSONLD, SITE_NAME, SITE_URL } from "@/lib/seo";
import AvisoCookies from "@/components/AvisoCookies";
import { COOKIES } from "@/lib/textos-privacidad";
import ConsultaPopup from "@/components/ConsultaPopup";
import { CONSULTA } from "@/lib/textos-consulta";

const GA4_ID = "G-GBT4HYZLZD";
const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist-sans" });

// Este es el layout raíz (no hay app/layout.tsx): así <html> lleva el idioma y la dirección de cada versión.
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const base: Metadata = {
    metadataBase: new URL(SITE_URL),
    verification: { google: "_wTW04OAV5QjqlKADmXyNFfCBR3vWAxUgxjLnees_oo" }, // Search Console (propiedad https://euromar.com.ar/)
    icons: {
      icon: "/euromar-logo.svg",
      shortcut: "/euromar-logo.svg",
      apple: "/euromar-logo.svg",
    },
  };
  if (!isValidLang(lang)) return base;
  // Título y descripción por defecto, en el idioma de la versión; cada página define los suyos.
  const t = await getDictionary(lang);
  return { ...base, title: `${SITE_NAME} | ${t.hero.headline}`, description: t.hero.sub };
}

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
    <html lang={lang} dir={dir} className={geist.variable}>
      <head>
        <link rel="preconnect" href="https://app.gb-grp.com" crossOrigin="anonymous" />
        {/* Píxel propio (app.gb-grp.com/pi): script normal en el head, corre apenas baja (sin esperar a React) y registra la visita
            antes del aviso de cookies; sin permiso, anónimo. Generado por ~/dev/tools/medicion/hacer_pixel_solo.py */}
        <script src="/pixel.js" async />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Origen />
        <div lang={lang} dir={dir}>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }} />
          <Header lang={lang} nav={t.nav} />
          <main className="flex-1">{children}</main>
          <Footer lang={lang} t={t} />
          <WhatsAppButton label={t.whatsapp_label} />
          <AvisoCookies lang={lang} t={COOKIES[lang as Lang]} />
          <ConsultaPopup lang={lang} t={CONSULTA[lang as Lang]} />
        </div>
      </body>
      {/* Consent Mode v2: denegado en Europa (por IP, lo decide Google) hasta que acepten; la elección guardada se aplica antes de medir. */}
      <Script id="consentimiento" strategy="beforeInteractive">{`
window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){dataLayer.push(arguments);};
var g=["ad_storage","ad_user_data","ad_personalization","analytics_storage"],d={},a={};g.forEach(function(k){d[k]="denied";a[k]="granted";});
gtag("consent","default",Object.assign({region:${JSON.stringify(REGIONES_UE)},wait_for_update:500},d));
gtag("consent","default",a);
try{var e=localStorage.getItem("${K_COOKIES}");if(e==="si")gtag("consent","update",a);if(e==="no")gtag("consent","update",d);}catch(x){}
gtag("set","ads_data_redaction",true);gtag("set","url_passthrough",true);
gtag("js",new Date());gtag("config","${GA4_ID}");`}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
    </html>
  );
}
