"use client";

import { useRef } from "react";
import { Foto } from "@/components/Foto";
import { gsap, SplitText, useGSAP, movimentoReduzido } from "@/lib/gsap";
import { linkWhats, pessoa } from "@/content/site";

/**
 * Abertura editorial: o retrato é o protagonista.
 *
 * Desktop: a foto ocupa a metade direita da tela, de ponta a ponta. O nome atravessa
 * do papel para a foto e troca de cor na borda (duas camadas do mesmo texto, a clara
 * recortada exatamente na área da foto).
 * Celular: a foto quase em tela cheia, com o nome claro sobre a parte de baixo.
 *
 * Entrada: a foto abre por uma fenda vertical a partir do centro, com zoom lento.
 * Ao rolar: parallax em camadas.
 */

function Nome({ claro }: { claro?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`display block whitespace-nowrap text-[clamp(3.6rem,17.5vw,6rem)] lg:text-[clamp(6rem,12.4vw,14rem)] ${claro ? "text-papel" : "text-tinta"}`}
    >
      <span className="nome-linha block">Reinaldo</span>
      <span className="nome-linha block pl-[0.5em]">Klava</span>
    </span>
  );
}

export function Abertura() {
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(raiz);
      if (movimentoReduzido()) {
        gsap.set(q("[data-revela]"), { visibility: "visible" });
        return;
      }
      const nome = new SplitText(q(".nome-linha"), { type: "chars", mask: "chars" });
      gsap.set(q("[data-revela]"), { visibility: "visible" });

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(q(".palco"), { clipPath: "inset(0% 50% 0% 50%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" }, 0)
        .fromTo(q(".palco img"), { scale: 1.22 }, { scale: 1, duration: 2.6, ease: "power3.out" }, 0)
        .from(nome.chars, { yPercent: 118, duration: 1.2, stagger: 0.028 }, 0.55)
        .from(q(".sub"), { autoAlpha: 0, y: 16, duration: 1, stagger: 0.1 }, 1.1);

      // Rolagem: camadas em velocidades diferentes
      const st = { trigger: raiz.current, start: "top top", end: "bottom top", scrub: true } as const;
      // parallax num invólucro separado (não disputa propriedades com a entrada) e com sobra acima/abaixo: nunca aparece fundo
      gsap.to(q(".parallax"), { yPercent: 6, ease: "none", scrollTrigger: st });
      gsap.to(q(".camada-nome"), { yPercent: -28, ease: "none", scrollTrigger: st });
      return () => nome.revert();
    },
    { scope: raiz },
  );

  return (
    <section id="inicio" ref={raiz} className="relative overflow-hidden" aria-labelledby="titulo-inicio">
      <div className="relative lg:grid lg:min-h-[100svh] lg:grid-cols-2">
        {/* Retrato */}
        <div className="palco relative h-[82svh] min-h-[30rem] overflow-hidden bg-tinta lg:order-2 lg:h-auto lg:min-h-[100svh]" data-revela>
          <div className="parallax absolute inset-x-0 -top-[8%] -bottom-[8%]">
          <Foto
            id="reinaldo"
            prioridade
            alt="Reinaldo Klava, visagista, de braços cruzados na bancada de atendimento da Barbearia Clube"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover object-[50%_22%] lg:object-[50%_30%]"
          />
          </div>
          {/* véu para o texto claro no celular */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-tinta/90 via-tinta/45 to-transparent lg:hidden" aria-hidden="true" />
          {/* sombra suave na borda esquerda (desktop): o nome claro continua legível sobre a foto */}
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[42%] bg-gradient-to-r from-tinta/60 via-tinta/20 to-transparent lg:block" aria-hidden="true" />
        </div>

        {/* Texto (coluna de papel no desktop) */}
        <div className="relative z-10 lg:order-1 lg:flex lg:flex-col lg:justify-end lg:pt-28 lg:pb-14">
          <div className="wrap lg:max-w-none lg:pr-0 lg:pl-[max(var(--gutter),calc((100vw-1360px)/2+var(--gutter)))]">
            <div className="sub mt-8 lg:mt-0" data-revela>
              <p className="max-w-[22ch] font-display text-[clamp(1.7rem,1.25rem+1.5vw,2.45rem)] leading-[1.1]">Antes da tesoura, a leitura do rosto.</p>
              <p className="mt-4 max-w-[44ch] text-grafite">
                {pessoa.primeiroNome} é visagista e barbeiro há {pessoa.anosVisagismo} anos. Formato facial, proporções, rotina e
                personalidade entram na conta antes do corte e da barba.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a href={linkWhats()} target="_blank" rel="noopener noreferrer" data-evento="whatsapp_click" data-local="abertura" className="btn btn-tinta">
                  Agendar com o {pessoa.primeiroNome}
                </a>
                <a href="#visagismo" className="btn btn-linha">Entender o visagismo</a>
              </div>
            </div>
          </div>
        </div>

        {/*
          Nome: no celular fica sobre a base da foto, claro. No desktop atravessa a borda:
          camada escura no papel + camada clara recortada na área da foto (metade direita).
        */}
        <div className="camada-nome pointer-events-none absolute inset-x-0 top-[calc(82svh-11.5rem)] z-20 lg:top-[13vh]">
          <h1 id="titulo-inicio" className="wrap relative">
            <span className="sr-only">{pessoa.nome}, visagismo masculino em Curitiba</span>
            <span className="lg:hidden" data-revela><Nome claro /></span>
            <span className="relative hidden lg:block" data-revela>
              <Nome />
              <span className="absolute inset-0 [clip-path:inset(0_0_0_var(--corte))]" style={{ ["--corte" as string]: "calc(50vw - max(var(--gutter), (100vw - 1360px) / 2 + var(--gutter)))" }}>
                <Nome claro />
              </span>
            </span>
            <span className="sub mt-2 block text-[1rem] font-medium text-papel/85 lg:mt-5 lg:text-lg lg:text-grafite" aria-hidden="true" data-revela>
              Visagismo masculino em Curitiba
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}
