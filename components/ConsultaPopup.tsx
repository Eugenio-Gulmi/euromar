"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X, Send, CheckCircle } from "lucide-react";
import Link from "next/link";
import { origen, evento, gbPixel } from "@/lib/origen";
import { hayQuePreguntar } from "@/lib/consentimiento";
import type { TextosConsulta } from "@/lib/textos-consulta";

const GFORM = "https://docs.google.com/forms/d/e/1FAIpQLSfU2rwS0KxiEBVa6AEqKbFHd7jla0n0Z6874cYsocp_CebyGQ/formResponse";
const K_VISTO = "euromar_consulta_vista"; // sessionStorage: ya se mostró en esta visita
const K_ENVIADO = "euromar_consulta_enviada"; // localStorage: ya consultó, no se vuelve a mostrar solo
const EV_ABRIR = "euromar-consulta-abrir";

function leer(s: Storage | undefined, k: string) { try { return s?.getItem(k) ?? null; } catch { return null; } }
function poner(s: Storage | undefined, k: string) { try { s?.setItem(k, "1"); } catch { /* sin storage */ } }

/**
 * Popup "Pedir cotización": nombre, empresa, email, país, producto y mensaje.
 * Se abre solo una vez por visita, cuando hay interés: 35 s en la web, 55 % de la página leída o intención de salir
 * (escritorio). Nunca en Contacto ni Privacidad, ni mientras está el aviso de cookies. Además hay un botón fijo "Cotizar".
 * Va al mismo Google Form que el formulario de Contacto, con empresa/país/producto y el origen de la visita.
 */
export default function ConsultaPopup({ lang, t }: { lang: string; t: TextosConsulta }) {
  const path = usePathname() || "";
  const [abierto, setAbierto] = useState(false);
  const [estado, setEstado] = useState<"idle" | "enviando" | "ok" | "error">("idle");
  const [f, setF] = useState({ nombre: "", empresa: "", email: "", pais: "", producto: "", mensaje: "", web: "" });
  const desde = useRef(0);
  const excluida = /\/(contacto|privacidad)(\/|$)/.test(path);

  const abrir = (motivo: string) => {
    if (excluida) return false;
    // Solo, nunca encima del aviso de cookies: espera a que la persona elija. Con el botón "Cotizar" se abre siempre.
    if (motivo !== "boton" && (hayQuePreguntar() || document.querySelector("[data-aviso-cookies]"))) return false;
    desde.current = Date.now();
    setAbierto(true);
    poner(window.sessionStorage, K_VISTO);
    evento("popup_consulta_mostrado", { motivo, pagina: location.pathname });
    return true;
  };

  useEffect(() => {
    const manual = () => abrir("boton");
    window.addEventListener(EV_ABRIR, manual);
    if (excluida || leer(window.sessionStorage, K_VISTO) || leer(window.localStorage, K_ENVIADO)) {
      return () => window.removeEventListener(EV_ABRIR, manual);
    }
    let listo = false;
    const intentar = (motivo: string) => { if (!listo && abrir(motivo)) { listo = true; limpiar(); } };
    const reloj = window.setTimeout(() => intentar("tiempo"), 35000);
    const scroll = () => {
      const h = document.documentElement;
      if ((h.scrollTop + h.clientHeight) / h.scrollHeight > 0.55) intentar("scroll");
    };
    const salida = (e: MouseEvent) => { if (e.clientY <= 0 && window.innerWidth >= 768) intentar("salida"); };
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("mouseout", salida);
    function limpiar() {
      window.clearTimeout(reloj);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("mouseout", salida);
    }
    return () => { limpiar(); window.removeEventListener(EV_ABRIR, manual); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [excluida]);

  useEffect(() => {
    if (!abierto) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setAbierto(false); };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [abierto]);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (f.web || Date.now() - desde.current < 2500) { setEstado("ok"); return; } // bot: campo trampa o demasiado rápido
    setEstado("enviando");
    try {
      const o = origen();
      const tq = (x: ReturnType<typeof origen>["primer"]) =>
        x ? [x.fuente, x.campaña, x.término && `"${x.término}"`, x.gclid && "gclid", x.referrer, x.landing].filter(Boolean).join(" · ") : "-";
      const fd = new FormData();
      fd.append("entry.584675570", `${f.nombre} — ${f.empresa}`);
      fd.append("entry.1275762920", f.email);
      fd.append("entry.1074231515",
        `[Popup cotización]\nEmpresa: ${f.empresa}\nPaís: ${f.pais || "-"}\nProducto: ${f.producto || "-"}\n\n${f.mensaje || "(sin mensaje)"}\n\n---\nOrigen (primer contacto): ${tq(o.primer)}\nOrigen (último contacto): ${tq(o.ultimo)}\nEnviado desde: ${o.pagina}`);
      // Copia a la consola (CRM de Euromar): no frena el envío si falla.
      fetch("https://app.gb-grp.com/pi/lead", { method: "POST", headers: { "Content-Type": "text/plain" }, keepalive: true,
        body: JSON.stringify({ nombre: f.nombre, empresa: f.empresa, email: f.email, pais: f.pais,
          mensaje: `${f.producto ? "Producto: " + f.producto + "\n" : ""}${f.mensaje || ""}`, origen: o }) }).catch(() => {});
      await fetch(GFORM, { method: "POST", mode: "no-cors", body: fd });
      setEstado("ok");
      poner(window.localStorage, K_ENVIADO);
      evento("generate_lead", { form: "popup", producto: f.producto, pagina: location.pathname, fuente: o.ultimo?.fuente || "directo" });
      gbPixel("form_submit");
    } catch {
      setEstado("error");
    }
  }

  const campo = "w-full border border-slate-200 rounded-lg px-3 min-h-11 text-[16px] sm:text-sm focus:outline-none focus:ring-2 focus:ring-navy-700 focus:border-transparent bg-white";

  return (
    <>
      {!excluida && !abierto && (
        <button
          type="button"
          onClick={() => abrir("boton")}
          className="fixed bottom-24 right-6 z-50 min-h-11 rounded-full bg-gold px-4 text-sm font-semibold text-navy-950 shadow-xl hover:bg-gold-light"
        >
          {t.boton}
        </button>
      )}
      {abierto && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-navy-950/50 sm:items-center sm:p-4" onClick={() => setAbierto(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="consulta-titulo"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 shadow-2xl sm:max-w-lg sm:rounded-2xl sm:p-6"
          >
            <button type="button" onClick={() => setAbierto(false)} aria-label={t.cerrar}
              className="absolute end-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100">
              <X className="h-5 w-5" />
            </button>
            {estado === "ok" ? (
              <div className="py-8 text-center">
                <CheckCircle className="mx-auto h-12 w-12 text-green-600" />
                <h2 className="mt-3 text-xl font-bold text-navy-900">{t.gracias}</h2>
                <p className="mt-1 text-slate-600">{t.graciasTexto}</p>
              </div>
            ) : (
              <form onSubmit={enviar} className="space-y-3">
                <h2 id="consulta-titulo" className="pe-10 text-xl font-bold text-navy-900">{t.titulo}</h2>
                <p className="text-sm text-slate-600">{t.bajada}</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input required placeholder={t.nombre} aria-label={t.nombre} autoComplete="name" value={f.nombre}
                    onChange={(e) => setF((p) => ({ ...p, nombre: e.target.value }))} className={campo} />
                  <input required placeholder={t.empresa} aria-label={t.empresa} autoComplete="organization" value={f.empresa}
                    onChange={(e) => setF((p) => ({ ...p, empresa: e.target.value }))} className={campo} />
                  <input required type="email" placeholder={t.email} aria-label={t.email} autoComplete="email" value={f.email}
                    onChange={(e) => setF((p) => ({ ...p, email: e.target.value }))} className={campo} />
                  <input placeholder={t.pais} aria-label={t.pais} autoComplete="country-name" value={f.pais}
                    onChange={(e) => setF((p) => ({ ...p, pais: e.target.value }))} className={campo} />
                </div>
                <select aria-label={t.producto} value={f.producto} onChange={(e) => setF((p) => ({ ...p, producto: e.target.value }))} className={campo}>
                  <option value="">{t.producto}</option>
                  {t.productos.map((x) => <option key={x} value={x}>{x}</option>)}
                </select>
                <textarea rows={3} placeholder={t.mensaje} aria-label={t.mensaje} value={f.mensaje}
                  onChange={(e) => setF((p) => ({ ...p, mensaje: e.target.value }))} className={`${campo} py-2`} />
                {/* campo trampa para bots: invisible para personas */}
                <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.web}
                  onChange={(e) => setF((p) => ({ ...p, web: e.target.value }))} className="absolute -left-[9999px] h-0 w-0 opacity-0" name="web" />
                {estado === "error" && <p className="text-sm text-red-600">{t.error}</p>}
                <button type="submit" disabled={estado === "enviando"}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60">
                  <Send className="h-4 w-4" /> {estado === "enviando" ? t.enviando : t.enviar}
                </button>
                <p className="text-center text-xs text-slate-400">
                  <Link href={`/${lang}/privacidad`} className="underline underline-offset-2 hover:text-slate-600">{t.privacidad}</Link>
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
