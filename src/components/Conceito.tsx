"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP, movimentoReduzido } from "@/lib/gsap";

const pilares = [
  { titulo: "O rosto", texto: "Formato, proporções entre testa, maçãs e queixo, linha do cabelo, crescimento dos fios e da barba." },
  { titulo: "A rotina", texto: "Quanto tempo você tem para arrumar o cabelo, o ambiente em que trabalha, com que frequência volta à barbearia." },
  { titulo: "A personalidade", texto: "O que você quer transmitir: mais sóbrio, mais marcante, mais clássico. A imagem precisa parecer sua." },
];

export function Conceito() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (movimentoReduzido()) return;
      const q = gsap.utils.selector(raiz);
      // A frase "acende" palavra por palavra conforme a leitura avança
      const frase = new SplitText(q(".frase"), { type: "words" });
      gsap.fromTo(
        frase.words,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: q(".frase")[0], start: "top 78%", end: "bottom 45%", scrub: true },
        },
      );
      gsap.from(q(".regua"), { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "power3.inOut", scrollTrigger: { trigger: q(".regua")[0], start: "top 85%" } });
      return () => frase.revert();
    },
    { scope: raiz },
  );

  return (
    <section id="visagismo" ref={raiz} className="py-24 lg:py-36" aria-labelledby="titulo-visagismo">
      <div className="wrap">
        <h2 id="titulo-visagismo" className="max-w-[20ch] text-[1.05rem] font-medium text-grafite">O que é visagismo masculino</h2>
        <p className="frase titulo mt-6 max-w-[22ch] !text-[clamp(2.1rem,1.2rem+4.2vw,5.6rem)] !leading-[1.02]">
          Visagismo é ler o rosto antes de mexer nele. Quem decide o corte são as suas proporções, não a tendência do mês.
        </p>

        <div className="regua mt-16 h-px w-full bg-tinta/20 lg:mt-24" aria-hidden="true" />
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {pilares.map((p) => (
            <div key={p.titulo}>
              <h3 className="font-display text-[2rem] leading-none">{p.titulo}</h3>
              <p className="mt-3 max-w-[36ch] text-grafite">{p.texto}</p>
            </div>
          ))}
        </div>
        <p className="mt-14 max-w-[62ch] text-grafite lg:text-lg">
          Por isso duas pessoas que pedem &ldquo;o mesmo corte&rdquo; quase nunca saem com o mesmo resultado. O visagismo junta o que o
          espelho mostra com o que a sua vida pede, e transforma isso em corte, barba e acabamento.
        </p>
      </div>
    </section>
  );
}
