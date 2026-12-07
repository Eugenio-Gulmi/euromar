import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import { REGIONES_UE, K_COOKIES } from "@/lib/consentimiento";
import "./globals.css";
import Origen from "@/components/Origen";

const GA4_ID = "G-GBT4HYZLZD";
const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://euromar.com.ar"),
  verification: { google: "_wTW04OAV5QjqlKADmXyNFfCBR3vWAxUgxjLnees_oo" }, // Search Console (propiedad https://euromar.com.ar/)
  title: "Euromar SA | Comercialización Internacional de Mariscos",
  description:
    "Empresa argentina de exportación de pescados y mariscos con más de 45 años de experiencia. Exportamos a todo el mundo desde Mar del Plata.",
  icons: {
    icon: "/euromar-logo.svg",
    shortcut: "/euromar-logo.svg",
    apple: "/euromar-logo.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={geist.variable}>
      <head>
        <link rel="preconnect" href="https://app.gb-grp.com" crossOrigin="anonymous" />
        {/* Píxel propio (app.gb-grp.com/pi): script normal en el head, corre apenas baja (sin esperar a React) y registra la visita
            antes del aviso de cookies; sin permiso, anónimo. Generado por ~/dev/tools/medicion/hacer_pixel_solo.py */}
        <script src="/pixel.js" async />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <Origen />
        {children}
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
