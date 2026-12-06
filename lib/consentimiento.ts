/**
 * Consentimiento de cookies (misma regla que las otras webs de GB).
 * - Europa (EEE, Reino Unido, Suiza): Google arranca denegado (Consent Mode v2 avanzado: solo pings sin cookies)
 *   y ChatGPT Ads / Clarity no guardan nada hasta que la persona acepta en el aviso.
 * - Resto del mundo: medición normal; el aviso no aparece.
 * - El píxel propio (public/pixel.js) mide desde la entrada: sin permiso, sin identificadores ni cookies.
 * La elección se guarda en localStorage "euromar_cookies" ("si" | "no") y se puede cambiar desde el pie.
 */
export const K_COOKIES = "euromar_cookies";

/** Regiones donde Google arranca denegado (lo decide Google por IP). Va también en el script inline del layout. */
export const REGIONES_UE = ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IS", "IE", "IT", "LV",
  "LI", "LT", "LU", "MT", "NL", "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "GB", "CH"];

export function eleccion(): "si" | "no" | null {
  try {
    const v = localStorage.getItem(K_COOKIES);
    return v === "si" || v === "no" ? v : null;
  } catch {
    return null;
  }
}

/** Europa por zona horaria (para mostrar el aviso). */
export function enEuropa(): boolean {
  let z = "";
  try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch { /* sin zona */ }
  return z.startsWith("Europe/") || /^Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)$/.test(z);
}

/** ¿Se puede medir con cookies? Eligió "si", o no eligió y está fuera de Europa. */
export function permitido(): boolean {
  const e = eleccion();
  return e ? e === "si" : !enEuropa();
}

export function hayQuePreguntar(): boolean {
  return !eleccion() && enEuropa();
}

type F = (...a: unknown[]) => void;

/** Guarda la elección y avisa a Google, ChatGPT Ads, Clarity y al píxel propio. */
export function aplicarConsentimiento(si: boolean) {
  try { localStorage.setItem(K_COOKIES, si ? "si" : "no"); } catch { /* sin storage */ }
  const w = window as unknown as { gtag?: F; oaiq?: F; clarity?: F };
  const v = si ? "granted" : "denied";
  w.gtag?.("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
  w.oaiq?.("consent", si);
  w.clarity?.("consentv2", { ad_Storage: v, analytics_Storage: v });
  window.dispatchEvent(new CustomEvent("gb-consent", { detail: { si } }));
}

/** Para el botón "Cookies" del pie: vuelve a mostrar el aviso. */
export const EV_ABRIR = "euromar-cookies-abrir";
export function abrirAviso() {
  window.dispatchEvent(new Event(EV_ABRIR));
}
