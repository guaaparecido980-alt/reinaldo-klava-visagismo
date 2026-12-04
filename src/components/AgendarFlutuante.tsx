"use client";

import { useEffect, useState } from "react";
import { linkWhats } from "@/content/site";

/** Botão de agendar no celular: aparece depois da abertura e some no rodapé (que já tem a chamada). */
export function AgendarFlutuante() {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const medir = () => {
      const fim = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      setVisivel(window.scrollY > window.innerHeight * 0.55 && fim > window.innerHeight * 0.9);
    };
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", medir);
    return () => { window.removeEventListener("scroll", medir); window.removeEventListener("resize", medir); };
  }, []);
  return (
    <a
      href={linkWhats()}
      target="_blank"
      rel="noopener noreferrer"
      data-evento="whatsapp_click"
      data-local="flutuante"
      tabIndex={visivel ? 0 : -1}
      aria-hidden={!visivel}
      className={`btn btn-tinta fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 !min-h-12 ring-1 ring-papel/40 shadow-[0_12px_32px_-12px_rgb(15_22_38/0.6)] transition-[transform,opacity] duration-500 ease-[var(--ease-saida)] md:hidden ${
        visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      Agendar
    </a>
  );
}
