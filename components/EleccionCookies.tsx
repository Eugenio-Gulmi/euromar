"use client";
import { useEffect, useState } from "react";
import { aplicarConsentimiento, eleccion } from "@/lib/consentimiento";

/** Botones de la página de privacidad para aceptar o rechazar en cualquier momento. */
export default function EleccionCookies({ t }: { t: { cambiar: string; aceptar: string; rechazar: string; estado: [string, string, string] } }) {
  const [e, setE] = useState<"si" | "no" | null>(null);
  useEffect(() => setE(eleccion()), []);
  const elegir = (si: boolean) => { aplicarConsentimiento(si); setE(si ? "si" : "no"); };
  return (
    <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <h2 className="font-semibold text-navy-900">{t.cambiar}</h2>
      <p className="mt-1 text-sm text-slate-600">{e === "si" ? t.estado[0] : e === "no" ? t.estado[1] : t.estado[2]}</p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button type="button" onClick={() => elegir(true)} className="min-h-11 rounded-lg bg-navy-900 px-5 text-sm font-semibold text-white hover:bg-navy-800">
          {t.aceptar}
        </button>
        <button type="button" onClick={() => elegir(false)} className="min-h-11 rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-navy-900 hover:bg-slate-100">
          {t.rechazar}
        </button>
      </div>
    </div>
  );
}
