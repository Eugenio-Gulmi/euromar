"use client";
import { abrirAviso } from "@/lib/consentimiento";

/** Enlace del pie para volver a elegir sobre cookies. */
export default function BotonCookies({ texto }: { texto: string }) {
  return (
    <button type="button" onClick={abrirAviso} className="hover:text-white transition-colors underline-offset-2 hover:underline">
      {texto}
    </button>
  );
}
