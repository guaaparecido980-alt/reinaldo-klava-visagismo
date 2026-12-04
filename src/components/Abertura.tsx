"use client";

import { useRef } from "react";
import { Foto } from "@/components/Foto";
import { gsap, SplitText, useGSAP, movimentoReduzido } from "@/lib/gsap";
import { linkWhats, pessoa } from "@/content/site";

/**
 * Linhas do estudo de proporção, em coordenadas da foto original (900 × 1350),
 * medidas sobre o retrato. Marcam as referências clássicas dos terços do rosto.
 * É uma ilustração do método, não o resultado de uma análise.
 */
const W = 900, H = 1350;
const EIXO = 445;
const LINHAS = [
  { y: 238, nome: "linha do cabelo" },
  { y: 318, nome: "sobrancelhas" },
  { y: 392, nome: "base do nariz" },
  { y: 492, nome: "queixo" },
];
const OLHOS: [number, number][] = [[401, 348], [494, 348]];

function Retrato() {
  return (
    <figure className="m-0 lg:ml-auto lg:w-[min(100%,calc((100svh-10rem)*2/3))]">
      <div className="retrato relative aspect-[2/3] w-full overflow-hidden bg-papel-2" data-revela>
        <Foto
          id="reinaldo"
          prioridade
          alt="Reinaldo Klava, visagista, de braços cruzados na bancada de atendimento da Barbearia Clube"
          sizes="(min-width: 1024px) 34vw, 100vw"
          className="h-full w-full object-cover"
        />
        <svg className="estudo pointer-events-none absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <line className="linha-medida medida" x1={EIXO} y1={140} x2={EIXO} y2={620} />
          {LINHAS.map((l) => (
            <line key={l.y} className="linha-medida medida-fina" x1={0} y1={l.y} x2={W} y2={l.y} />
          ))}
          <ellipse className="contorno medida medida-traco" cx={EIXO} cy={368} rx={114} ry={140} />
          {OLHOS.map(([x, y]) => (
            <g key={x} className="marca">
              <line className="medida" x1={x - 10} y1={y} x2={x + 10} y2={y} />
              <line className="medida" x1={x} y1={y - 10} x2={x} y2={y + 10} />
            </g>
          ))}
        </svg>
        {LINHAS.map((l) => (
          <span
            key={l.nome}
            className="rotulo absolute left-3 -translate-y-full pb-1 text-[0.72rem] italic leading-none text-cobalto sm:text-[0.8rem]"
            style={{ top: `${(l.y / H) * 100}%` }}
            data-revela
          >
            {l.nome}
          </span>
        ))}
      </div>
      <figcaption className="sub nota mt-3" data-revela>Estudo ilustrativo de proporção sobre o retrato.</figcaption>
    </figure>
  );
}

export function Abertura() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (movimentoReduzido()) return;
      const q = gsap.utils.selector(raiz);
      const nome = new SplitText(q(".nome-linha"), { type: "chars", mask: "chars" });

      gsap.set(q("[data-revela]"), { visibility: "visible" });
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from(nome.chars, { yPercent: 115, duration: 1.1, stagger: 0.035 }, 0.1)
        .fromTo(q(".retrato"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.inOut" }, 0.2)
        .fromTo(q(".retrato img"), { scale: 1.18 }, { scale: 1, duration: 2, ease: "power3.out" }, 0.2)
        .from(q(".linha-medida"), { drawSVG: "50% 50%", duration: 1.1, stagger: 0.12, ease: "power2.inOut" }, 1.1)
        .from(q(".contorno"), { autoAlpha: 0, scale: 0.86, transformOrigin: "50% 50%", duration: 1.4, ease: "power3.out" }, 1.3)
        .from(q(".marca"), { scale: 0, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.08 }, 1.7)
        .from(q(".rotulo"), { autoAlpha: 0, x: -8, duration: 0.6, stagger: 0.1 }, 1.6)
        .from(q(".sub"), { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.1 }, 0.9);

      // Ao rolar: a foto anda um pouco mais devagar que a página e o estudo se desfaz
      gsap.to(q(".retrato img"), { yPercent: 7, ease: "none", scrollTrigger: { trigger: raiz.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(q(".estudo"), { opacity: 0.2, ease: "none", scrollTrigger: { trigger: raiz.current, start: "20% top", end: "bottom top", scrub: true } });
      return () => nome.revert();
    },
    { scope: raiz },
  );

  return (
    <section id="inicio" ref={raiz} className="relative pt-[4.5rem]" aria-labelledby="titulo-inicio">
      <div className="wrap grid gap-x-10 pt-6 pb-16 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:content-center lg:py-8">
        {/* Nome (H1) */}
        <h1 id="titulo-inicio" className="lg:col-span-7 lg:row-start-1 lg:self-end">
          <span className="display block text-[clamp(4rem,19vw,6.5rem)] lg:text-[clamp(5.5rem,8.6vw,9.75rem)]">
            <span className="nome-linha block" data-revela>Reinaldo</span>
            <span className="nome-linha block pl-[0.42em]" data-revela>Klava</span>
          </span>
          <span className="sub mt-3 block text-[1.05rem] font-medium text-grafite lg:mt-6 lg:text-xl" data-revela>
            Visagismo masculino em Curitiba
          </span>
        </h1>

        {/* Retrato */}
        <div className="mt-8 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center">
          <Retrato />
        </div>

        {/* Chamada */}
        <div className="mt-10 lg:col-span-6 lg:row-start-2 lg:mt-10">
          <p className="sub max-w-[22ch] font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.1]" data-revela>
            Antes da tesoura, a leitura do rosto.
          </p>
          <p className="sub mt-4 max-w-[46ch] text-grafite" data-revela>
            {pessoa.primeiroNome} é visagista e barbeiro há {pessoa.anosVisagismo} anos. Formato facial, proporções, rotina e
            personalidade entram na conta antes do corte e da barba.
          </p>
          <div className="sub mt-7 flex flex-col gap-3 sm:flex-row" data-revela>
            <a href={linkWhats()} target="_blank" rel="noopener noreferrer" data-evento="whatsapp_click" data-local="abertura" className="btn btn-tinta">
              Agendar com o {pessoa.primeiroNome}
            </a>
            <a href="#visagismo" className="btn btn-linha">
              Entender o visagismo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
