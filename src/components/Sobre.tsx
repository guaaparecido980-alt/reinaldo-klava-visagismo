"use client";

import { useRef } from "react";
import { Foto } from "@/components/Foto";
import { gsap, useGSAP, movimentoReduzido } from "@/lib/gsap";
import { pessoa, clube } from "@/content/site";

export function Sobre() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (movimentoReduzido()) return;
      const q = gsap.utils.selector(raiz);
      const tl = gsap.timeline({ scrollTrigger: { trigger: raiz.current, start: "top 65%" } });
      tl.fromTo(q(".moldura-foto"), { clipPath: "inset(12% 12% 12% 12%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.inOut" })
        .from(q(".moldura-foto img"), { scale: 1.2, duration: 1.8, ease: "power3.out" }, 0)
        .from(q(".cota"), { drawSVG: "50% 50%", duration: 1, stagger: 0.1, ease: "power2.inOut" }, 0.6);
    },
    { scope: raiz },
  );

  return (
    <section id="sobre" ref={raiz} className="overflow-hidden bg-tinta py-24 text-papel lg:py-36" aria-labelledby="titulo-sobre">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="relative lg:col-span-5">
          <div className="moldura-foto relative mx-auto aspect-square w-[82%] overflow-hidden lg:w-full">
            <Foto id="reinaldo-rosto" alt="Retrato de Reinaldo Klava sorrindo" sizes="(min-width: 1024px) 38vw, 80vw" className="h-full w-full object-cover" />
          </div>
          {/* Cotas de medida em volta do retrato */}
          <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <line className="cota medida-fina" x1="4" y1="-4" x2="4" y2="104" style={{ stroke: "var(--color-cobalto-claro)" }} />
            <line className="cota medida-fina" x1="96" y1="-4" x2="96" y2="104" style={{ stroke: "var(--color-cobalto-claro)" }} />
            <line className="cota medida-fina" x1="-4" y1="50" x2="104" y2="50" style={{ stroke: "var(--color-cobalto-claro)" }} />
          </svg>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="titulo-sobre" className="titulo max-w-[12ch]">{pessoa.nome}</h2>
          <p className="mt-3 text-cobalto-claro">{pessoa.funcao}</p>
          <div className="mt-8 max-w-[52ch] space-y-5 text-papel/85 lg:text-lg">
            <p>
              Há {pessoa.anosVisagismo} anos o Reinaldo trabalha com visagismo masculino. O ponto de partida é sempre o mesmo: estudar o formato do
              rosto para desenhar o corte e a barba que mais valorizam os traços de cada cliente.
            </p>
            <p>
              Hoje ele atende na {clube.nome}, no bairro Mercês, em Curitiba, casa aberta desde {clube.desde}, onde integra a equipe de visagistas.
            </p>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-2 gap-8 border-t border-papel/15 pt-8">
            <div>
              <dt className="text-[0.9rem] text-papel/60">Experiência em visagismo</dt>
              <dd className="mt-1 font-display text-5xl leading-none">{pessoa.anosVisagismo} anos</dd>
            </div>
            <div>
              <dt className="text-[0.9rem] text-papel/60">Onde atende</dt>
              <dd className="mt-1 font-display text-2xl leading-tight">{clube.nome}</dd>
            </div>
          </dl>
          {pessoa.instagram && (
            <a href={pessoa.instagram} target="_blank" rel="noopener noreferrer me" className="btn btn-linha mt-10">Ver o Instagram do Reinaldo</a>
          )}
        </div>
      </div>
    </section>
  );
}
