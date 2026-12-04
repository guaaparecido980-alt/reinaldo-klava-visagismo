"use client";

import { useEffect, useState } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CHAVE = "rk-consentimento";

type Janela = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };

function carregar(id: string) {
  const w = window as Janela;
  if (w.gtag) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    w.dataLayer!.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", id, { anonymize_ip: true });
}

/**
 * Google Analytics 4 opcional. Sem NEXT_PUBLIC_GA_ID nada aparece e nada é carregado.
 * Com o ID, um aviso pede consentimento (LGPD) antes de qualquer cookie, e os cliques
 * marcados com data-evento (WhatsApp, telefone, agenda, mapa) viram eventos.
 */
export function Medicao() {
  const [aviso, setAviso] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    let escolha: string | null = null;
    try { escolha = localStorage.getItem(CHAVE); } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (escolha === "aceito") carregar(GA_ID); else if (escolha !== "recusado") setAviso(true);
    const clique = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-evento]");
      const w = window as Janela;
      if (el && w.gtag) w.gtag("event", el.dataset.evento, { local: el.dataset.local ?? "" });
    };
    document.addEventListener("click", clique);
    return () => document.removeEventListener("click", clique);
  }, []);

  if (!GA_ID || !aviso) return null;
  const decidir = (ok: boolean) => {
    try { localStorage.setItem(CHAVE, ok ? "aceito" : "recusado"); } catch {}
    if (ok) carregar(GA_ID);
    setAviso(false);
  };
  return (
    <div role="dialog" aria-label="Aviso de cookies" className="fixed inset-x-3 bottom-3 z-[80] mx-auto max-w-lg bg-tinta p-5 text-papel shadow-2xl">
      <p className="text-[0.92rem] text-papel/85">
        Este site usa cookies de medição (Google Analytics) para entender como é visitado. Você pode aceitar ou recusar.
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => decidir(true)} className="btn btn-papel !min-h-11">Aceitar</button>
        <button type="button" onClick={() => decidir(false)} className="btn btn-linha !min-h-11">Recusar</button>
      </div>
    </div>
  );
}
