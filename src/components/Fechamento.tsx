"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, movimentoReduzido } from "@/lib/gsap";
import { linkWhats, pessoa, clube, navegacao } from "@/content/site";

/** Chamada final + rodapé. As linhas de proporção se desenham quando a seção chega. */
export function Fechamento() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (movimentoReduzido()) return;
      const q = gsap.utils.selector(raiz);
      const t = new SplitText(q(".chamada"), { type: "lines", mask: "lines" });
      const tl = gsap.timeline({ scrollTrigger: { trigger: q(".chamada")[0], start: "top 80%" } });
      tl.from(t.lines, { yPercent: 105, duration: 1.1, stagger: 0.1, ease: "power4.out" })
        .from(q(".linha-final"), { drawSVG: 0, duration: 1.4, stagger: 0.12, ease: "power2.inOut" }, 0);
      return () => t.revert();
    },
    { scope: raiz },
  );

  const ano = new Date().getFullYear();
  return (
    <footer ref={raiz} className="relative overflow-hidden bg-tinta text-papel">
      <svg className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
        <line className="linha-final medida-fina" x1="62" y1="0" x2="62" y2="100" style={{ stroke: "var(--color-cobalto-claro)", opacity: 0.35 }} />
        <line className="linha-final medida-fina" x1="0" y1="34" x2="100" y2="34" style={{ stroke: "var(--color-cobalto-claro)", opacity: 0.35 }} />
        <line className="linha-final medida-fina" x1="0" y1="58" x2="100" y2="58" style={{ stroke: "var(--color-cobalto-claro)", opacity: 0.35 }} />
      </svg>

      <div className="wrap relative pt-28 pb-16 lg:pt-40">
        <p className="chamada display max-w-[14ch] text-[clamp(3rem,1.5rem+7vw,8.5rem)]">O seu rosto já diz muito. Venha ouvir.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={linkWhats()} target="_blank" rel="noopener noreferrer" data-evento="whatsapp_click" data-local="fechamento" className="btn btn-papel">
            Agendar com o {pessoa.primeiroNome}
          </a>
          <a href={clube.agendaOnline} target="_blank" rel="noopener noreferrer" data-evento="agenda_click" className="btn btn-linha">
            Agenda on-line
          </a>
        </div>

        <div className="mt-24 grid gap-10 border-t border-papel/15 pt-10 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl">{pessoa.nome}</p>
            <p className="mt-1 text-papel/60">Visagismo masculino em Curitiba</p>
          </div>
          <div>
            <p className="text-papel/50">Atendimento</p>
            <p className="mt-2">{clube.nome}</p>
            <p className="text-papel/70">{clube.endereco.rua}, {clube.endereco.bairro}</p>
            <p className="text-papel/70">{clube.endereco.cidade} – {clube.endereco.uf}</p>
          </div>
          <div>
            <p className="text-papel/50">Contato</p>
            <ul className="mt-2 space-y-1.5">
              <li><a href={linkWhats()} target="_blank" rel="noopener noreferrer" className="hover:text-cobalto-claro">WhatsApp</a></li>
              <li><a href={`tel:${clube.telefone}`} className="tabular-nums hover:text-cobalto-claro">{clube.telefoneTexto}</a></li>
              {pessoa.instagram && <li><a href={pessoa.instagram} target="_blank" rel="noopener noreferrer me" className="hover:text-cobalto-claro">Instagram do Reinaldo</a></li>}
              <li><a href={clube.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-cobalto-claro">Instagram da {clube.nome}</a></li>
            </ul>
          </div>
          <nav aria-label="Rodapé">
            <p className="text-papel/50">Navegação</p>
            <ul className="mt-2 space-y-1.5">
              {navegacao.map((n) => <li key={n.href}><a href={n.href} className="hover:text-cobalto-claro">{n.nome}</a></li>)}
            </ul>
          </nav>
        </div>
        <p className="mt-14 text-[0.85rem] text-papel/45">
          © {ano} {pessoa.nome}. As ilustrações de proporção e de formatos de rosto são representações conceituais de visagismo.
        </p>
      </div>
    </footer>
  );
}
