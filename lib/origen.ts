/** Origen de cada visita (primer y último contacto), guardado en el navegador para mandarlo con el formulario. */
export type Toque = { fuente: string; campaña?: string; término?: string; gclid?: string; referrer?: string; landing: string; fecha: string };

const K1 = "euromar_primer_toque", K2 = "euromar_ultimo_toque";

// Con permiso de cookies (o fuera de Europa) el origen queda entre visitas (localStorage); sin permiso, solo en esta
// pestaña (sessionStorage), así el contacto de esa visita igual lleva su campaña. Ver lib/consentimiento.ts.
function almacen(): Storage | null {
  try { return permitidoOrigen() ? localStorage : sessionStorage; } catch { return null; }
}
function leer(k: string): Toque | null {
  try { return JSON.parse(almacen()?.getItem(k) || sessionStorage.getItem(k) || "null"); } catch { return null; }
}
function guardar(k: string, t: Toque) {
  try { almacen()?.setItem(k, JSON.stringify(t)); } catch {}
}
function permitidoOrigen(): boolean {
  try {
    const e = localStorage.getItem("euromar_cookies");
    if (e) return e === "si";
    const z = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    return !(z.startsWith("Europe/") || /^Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)$/.test(z));
  } catch { return false; }
}
if (typeof window !== "undefined") {
  window.addEventListener("gb-consent", (e) => { // aceptó: pasa a localStorage; rechazó: se borra lo guardado entre visitas
    try {
      const si = (e as CustomEvent).detail?.si;
      for (const k of [K1, K2]) {
        const v = sessionStorage.getItem(k) || localStorage.getItem(k);
        if (si && v) { localStorage.setItem(k, v); sessionStorage.removeItem(k); }
        if (!si) { if (v) sessionStorage.setItem(k, v); localStorage.removeItem(k); }
      }
    } catch {}
  });
}

export function registrarVisita() {
  const u = new URL(location.href);
  const p = u.searchParams;
  const ref = document.referrer && !document.referrer.includes(location.hostname) ? document.referrer : "";
  const gclid = p.get("gclid") || p.get("gbraid") || p.get("wbraid") || undefined; // gbraid/wbraid: clics de iPhone
  const otroClic = p.get("msclkid") ? "bing" : p.get("fbclid") ? "facebook" : "";
  const src = p.get("utm_source") || (gclid ? "google" : otroClic);
  let fuente = src ? `${src}/${p.get("utm_medium") || (gclid || otroClic ? "cpc" : "")}` : "";
  if (!fuente && ref) fuente = `${new URL(ref).hostname}/referral`;
  const t: Toque = {
    fuente: fuente || "directo", campaña: p.get("utm_campaign") || p.get("gad_campaignid") || undefined, término: p.get("utm_term") || undefined,
    gclid, referrer: ref || undefined, landing: u.pathname, fecha: new Date().toISOString(),
  };
  if (!leer(K1)) guardar(K1, t);
  if (fuente || !leer(K2)) guardar(K2, t); // el último solo cambia si la visita trae origen
}

export function origen() {
  return { primer: leer(K1), ultimo: leer(K2), pagina: location.pathname };
}

import { permitido } from "@/lib/consentimiento";

type G = (...a: unknown[]) => void;
/** gtag estándar; si el script de Analytics todavía no cargó, encola en dataLayer igual que él. */
function gtag(): G {
  const w = window as unknown as { gtag?: G; dataLayer?: unknown[] };
  if (!w.gtag) {
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
  }
  return w.gtag;
}

/** Cuenta de Google Ads GB Ventures (382-993-1395) y sus conversiones de Euromar. */
export const ADS_ID = "AW-18529180178";
const CONVERSION: Record<string, string> = {
  generate_lead: `${ADS_ID}/bQv9CN3H6MQdEJK0s4NF`,
  whatsapp_click: `${ADS_ID}/kPC0CPbO6MQdEJK0s4NF`,
};

/** Píxel de ChatGPT Ads (fuente "GB Ventures - todas las webs"); encola hasta que carga el SDK. */
const OAIQ_PIXEL = "7GXeeTcoAqiEhWnNfwZBLR";
function oaiq(): G {
  const w = window as unknown as { oaiq?: G & { q?: unknown[] } };
  if (!w.oaiq) {
    const q = function () { q.q!.push(arguments); } as G & { q?: unknown[] }; // eslint-disable-line prefer-rest-params
    q.q = [];
    w.oaiq = q;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://bzrcdn.openai.com/sdk/oaiq.min.js";
    document.head.appendChild(s);
    q("consent", permitido()); // en Europa no guarda nada hasta que aceptan
    q("init", { pixelId: OAIQ_PIXEL });
  }
  return w.oaiq;
}
const OAIQ: Record<string, unknown[]> = {
  generate_lead: ["lead_created", { type: "customer_action" }],
  whatsapp_click: ["custom", { type: "custom" }, { custom_event_name: "whatsapp_click" }],
};

/** Microsoft Clarity (grabaciones y mapas de calor) con consentimiento. */
const CLARITY_ID = "znwv3kze3u";
function clarity() {
  const w = window as unknown as { clarity?: G & { q?: unknown[] } };
  if (w.clarity) return;
  const f = function () { (f.q = f.q || []).push(arguments); } as G & { q?: unknown[] }; // eslint-disable-line prefer-rest-params
  w.clarity = f;
  const v = permitido() ? "granted" : "denied";
  f("consentv2", { ad_Storage: v, analytics_Storage: v });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  document.head.appendChild(s);
}

export function configurarAds() {
  gtag()("config", ADS_ID);
  oaiq();
  clarity();
}

/** Píxel propio (public/pixel.js define window.gbPixel). */
export function gbPixel(evento: string, dato?: string) {
  (window as unknown as { gbPixel?: (e: string, x?: string) => void }).gbPixel?.(evento, dato);
}

/** Evento de GA4 y, si corresponde, conversión de Google Ads y de ChatGPT Ads. */
export function evento(nombre: string, params: Record<string, unknown> = {}) {
  const g = gtag();
  g("event", nombre, params);
  if (CONVERSION[nombre]) g("event", "conversion", { send_to: CONVERSION[nombre], value: 1, currency: "EUR" });
  if (OAIQ[nombre]) oaiq()("measure", ...OAIQ[nombre]);
}
