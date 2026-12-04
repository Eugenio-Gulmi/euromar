/** Origen de cada visita (primer y último contacto), guardado en el navegador para mandarlo con el formulario. */
export type Toque = { fuente: string; campaña?: string; término?: string; gclid?: string; referrer?: string; landing: string; fecha: string };

const K1 = "euromar_primer_toque", K2 = "euromar_ultimo_toque";

function leer(k: string): Toque | null {
  try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; }
}
function guardar(k: string, t: Toque) {
  try { localStorage.setItem(k, JSON.stringify(t)); } catch {}
}

export function registrarVisita() {
  const u = new URL(location.href);
  const p = u.searchParams;
  const ref = document.referrer && !document.referrer.includes(location.hostname) ? document.referrer : "";
  const gclid = p.get("gclid") || undefined;
  const src = p.get("utm_source") || (gclid ? "google" : "");
  let fuente = src ? `${src}/${p.get("utm_medium") || (gclid ? "cpc" : "")}` : "";
  if (!fuente && ref) fuente = `${new URL(ref).hostname}/referral`;
  const t: Toque = {
    fuente: fuente || "directo", campaña: p.get("utm_campaign") || undefined, término: p.get("utm_term") || undefined,
    gclid, referrer: ref || undefined, landing: u.pathname, fecha: new Date().toISOString(),
  };
  if (!leer(K1)) guardar(K1, t);
  if (fuente || !leer(K2)) guardar(K2, t); // el último solo cambia si la visita trae origen
}

export function origen() {
  return { primer: leer(K1), ultimo: leer(K2), pagina: location.pathname };
}

type G = (...a: unknown[]) => void;
export function evento(nombre: string, params: Record<string, unknown> = {}) {
  const g = (window as unknown as { gtag?: G }).gtag;
  if (g) g("event", nombre, params);
}
