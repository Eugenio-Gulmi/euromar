"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { aplicarConsentimiento, hayQuePreguntar, EV_ABRIR } from "@/lib/consentimiento";
import type { TextosCookies } from "@/lib/textos-privacidad";

/** Aviso de cookies: solo en Europa y si no eligió antes. No bloquea la página; "Aceptar" y "No, gracias" igual de a mano. */
export default function AvisoCookies({ lang, t }: { lang: string; t: TextosCookies }) {
  const [ver, setVer] = useState(false);

  useEffect(() => {
    // Orden: primero el píxel propio registra la visita (anónima) y recién ahí sale el aviso,
    // así la visita cuenta aunque la rechacen enseguida. Mínimo 1,2 s; si el píxel no responde, a los 3,5 s igual.
    const w = window as unknown as { gbPixelOk?: number };
    const inicio = Date.now();
    let hecho = false;
    let id = 0;
    const mostrar = () => {
      if (hecho) return;
      hecho = true;
      id = window.setTimeout(() => { if (hayQuePreguntar()) setVer(true); }, Math.max(0, 1200 - (Date.now() - inicio)));
    };
    if (w.gbPixelOk) mostrar();
    window.addEventListener("gb-pixel-ok", mostrar);
    const tope = window.setTimeout(mostrar, 3500);
    const abrir = () => setVer(true);
    window.addEventListener(EV_ABRIR, abrir);
    return () => {
      window.clearTimeout(id); window.clearTimeout(tope);
      window.removeEventListener("gb-pixel-ok", mostrar); window.removeEventListener(EV_ABRIR, abrir);
    };
  }, []);

  if (!ver) return null;
  const elegir = (si: boolean) => { aplicarConsentimiento(si); setVer(false); };

  return (
    <div
      role="dialog"
      data-aviso-cookies
      aria-live="polite"
      aria-label={t.ajustes}
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-4 text-navy-900 shadow-2xl sm:bottom-5 sm:p-5"
    >
      <p className="text-sm leading-relaxed">
        <span aria-hidden="true" className="mr-1.5">🍪</span>
        {t.aviso}{" "}
        <Link href={`/${lang}/privacidad`} className="underline underline-offset-2 text-navy-700 hover:text-navy-900">
          {t.mas}
        </Link>
      </p>
      <div className="mt-3 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => elegir(false)}
          className="min-h-11 rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-navy-900 hover:bg-slate-50"
        >
          {t.rechazar}
        </button>
        <button
          type="button"
          onClick={() => elegir(true)}
          autoFocus
          className="min-h-11 rounded-lg bg-navy-900 px-6 text-sm font-semibold text-white hover:bg-navy-800"
        >
          {t.aceptar}
        </button>
      </div>
    </div>
  );
}
