"use client";
import { useEffect } from "react";
import { registrarVisita, evento, configurarAds } from "@/lib/origen";

/** Guarda el origen de la visita y cuenta los clics a WhatsApp como evento de GA4. */
export default function Origen() {
  useEffect(() => {
    registrarVisita();
    configurarAds();
    const clic = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a");
      if (a && /wa\.me|whatsapp\.com/.test(a.href)) evento("whatsapp_click", { pagina: location.pathname });
    };
    document.addEventListener("click", clic, true);
    return () => document.removeEventListener("click", clic, true);
  }, []);
  return null;
}
