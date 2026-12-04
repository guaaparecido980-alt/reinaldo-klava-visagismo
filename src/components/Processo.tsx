"use client";

import { useRef } from "react";
import { gsap, useGSAP, movimentoReduzido } from "@/lib/gsap";
import { etapas } from "@/content/site";

/** As etapas da consultoria completa. É uma sequência real, por isso leva numeração. */
export function Processo() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (movimentoReduzido()) return;
      const q = gsap.utils.selector(raiz);
      // A linha guia cresce junto com a leitura e cada etapa "acende" ao ser alcançada
      gsap.fromTo(q(".guia"), { scaleY: 0 }, { scaleY: 1, ease: "none", transformOrigin: "top", scrollTrigger: { trigger: q(".lista")[0], start: "top 70%", end: "bottom 60%", scrub: true } });
      q(".etapa").forEach((el) => {
        gsap.fromTo(el, { opacity: 0.25 }, { opacity: 1, duration: 0.6, scrollTrigger: { trigger: el, start: "top 68%", toggleActions: "play none none reverse" } });
        gsap.fromTo(el.querySelector(".ponto"), { scale: 0.3, backgroundColor: "var(--color-papel)" }, { scale: 1, backgroundColor: "var(--color-cobalto)", duration: 0.5, scrollTrigger: { trigger: el, start: "top 68%", toggleActions: "play none none reverse" } });
      });
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} className="bg-papel-2 py-24 lg:py-36" aria-labelledby="titulo-processo">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 id="titulo-processo" className="titulo max-w-[12ch]">Como é a consultoria completa</h2>
            <p className="mt-6 max-w-[40ch] text-grafite">
              Do primeiro papo ao acompanhamento, estas são as entregas do Visagismo Premium, na ordem em que acontecem.
            </p>
          </div>
        </div>
        <ol className="lista relative lg:col-span-6 lg:col-start-7">
          <span className="absolute top-2 bottom-2 left-[0.4rem] w-px bg-tinta/15" aria-hidden="true" />
          <span className="guia absolute top-2 bottom-2 left-[0.4rem] w-px bg-cobalto" aria-hidden="true" />
          {etapas.map((e, i) => (
            <li key={e.titulo} className="etapa relative pb-12 pl-12 last:pb-0">
              <span className="ponto absolute top-[0.55rem] left-0 h-[0.85rem] w-[0.85rem] rounded-full border border-cobalto bg-cobalto" aria-hidden="true" />
              <span className="text-[0.95rem] tabular-nums text-cobalto">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-1 font-display text-[clamp(1.8rem,1.4rem+1.4vw,2.6rem)] leading-tight">{e.titulo}</h3>
              <p className="mt-2 max-w-[44ch] text-grafite">{e.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
