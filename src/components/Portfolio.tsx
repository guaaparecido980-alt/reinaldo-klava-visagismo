"use client";

import { useEffect, useRef, useState } from "react";
import { Foto } from "@/components/Foto";
import { gsap, ScrollTrigger, useGSAP, movimentoReduzido } from "@/lib/gsap";
import { portfolio, type Angulo } from "@/content/site";

const NOME: Record<Angulo, string> = { frente: "Frente", "tres-quartos": "Três quartos", perfil: "Perfil", nuca: "Nuca" };

function Ficha({ item, indice }: { item: (typeof portfolio)[number]; indice: number }) {
  const raiz = useRef<HTMLElement>(null);
  // ângulo atual e o anterior (que fica por baixo enquanto a cortina passa)
  const ANGULOS = item.angulos;
  const [vista, setVista] = useState<{ ang: Angulo; anterior: Angulo | null }>({ ang: ANGULOS[0], anterior: null });
  const { ang, anterior } = vista;
  const mexeu = useRef(false);
  const toque = useRef<number | null>(null);
  const trocar = (a: Angulo) => setVista((v) => (v.ang === a ? v : { ang: a, anterior: v.ang }));

  // Troca de ângulo: a nova foto entra por cortina e uma linha de leitura atravessa a foto
  useEffect(() => {
    const el = raiz.current;
    if (!el || movimentoReduzido()) return;
    const img = el.querySelector(`[data-ang="${ang}"]`);
    const linha = el.querySelector(".scan");
    gsap.fromTo(img, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.inOut" });
    gsap.fromTo(linha, { left: "0%", autoAlpha: 1 }, { left: "100%", duration: 0.9, ease: "power3.inOut", onComplete: () => { gsap.set(linha, { autoAlpha: 0 }); } });
  }, [ang]);

  // Ao aparecer na tela pela primeira vez, mostra os três ângulos em sequência
  useGSAP(
    () => {
      if (movimentoReduzido()) return;
      const st = ScrollTrigger.create({
        trigger: raiz.current,
        start: "top 60%",
        once: true,
        onEnter: () => {
          ANGULOS.slice(1).concat(ANGULOS[0]).forEach((a, i) => {
            gsap.delayedCall(1.3 + i * 1.6, () => { if (!mexeu.current) trocar(a); });
          });
        },
      });
      gsap.from(raiz.current, { y: 60, autoAlpha: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: raiz.current, start: "top 88%" } });
      return () => st.kill();
    },
    { scope: raiz },
  );

  const escolher = (a: Angulo) => { mexeu.current = true; trocar(a); };
  const passo = (d: number) => escolher(ANGULOS[(ANGULOS.indexOf(ang) + d + ANGULOS.length) % ANGULOS.length]);

  return (
    <article ref={raiz} className={`relative ${indice % 2 === 1 ? "md:mt-40" : ""}`} aria-label={`Trabalho ${indice + 1}: ${item.legenda}`}>
      <div
        className="relative aspect-[4/5] touch-pan-y overflow-hidden bg-papel-2 select-none"
        onPointerDown={(e) => { toque.current = e.clientX; }}
        onPointerUp={(e) => {
          if (toque.current === null) return;
          const dx = e.clientX - toque.current;
          toque.current = null;
          if (Math.abs(dx) > 40) passo(dx < 0 ? 1 : -1);
        }}
      >
        {ANGULOS.map((a) => (
          <div key={a} data-ang={a} className={`absolute inset-0 ${a === ang ? "z-10" : a === anterior ? "z-[5]" : "z-0"}`} aria-hidden={a !== ang}>
            <Foto id={`${item.id}-${a}` as "p3-frente"} alt={item.alt[a] ?? ""} sizes="(min-width: 768px) 45vw, 92vw" className="h-full w-full object-cover" />
          </div>
        ))}
        <span className="scan pointer-events-none invisible absolute top-0 bottom-0 z-20 w-px bg-cobalto shadow-[0_0_0_1px_rgb(45_70_214/0.25),0_0_24px_rgb(45_70_214/0.6)]" aria-hidden="true" />
        <span className="absolute top-3 left-3 z-20 rounded-full bg-papel/90 px-3 py-1 text-[0.8rem] font-medium text-tinta backdrop-blur-sm">{NOME[ang]}</span>
      </div>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <p className="max-w-[30ch] font-display text-[1.45rem] leading-tight">{item.legenda}</p>
        <div role="group" aria-label="Ângulo da foto" className="flex gap-1 rounded-full border border-tinta/15 p-1">
          {ANGULOS.map((a) => (
            <button
              key={a}
              type="button"
              aria-pressed={a === ang}
              onClick={() => escolher(a)}
              className={`min-h-10 rounded-full px-3.5 text-[0.85rem] transition-colors duration-300 ${a === ang ? "bg-tinta text-papel" : "text-grafite hover:text-tinta"}`}
            >
              {NOME[a]}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 lg:py-36" aria-labelledby="titulo-portfolio">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="titulo-portfolio" className="titulo max-w-[12ch] lg:col-span-6">Três ângulos de cada trabalho</h2>
          <p className="max-w-[46ch] text-grafite lg:col-span-5 lg:col-start-8">
            O visagismo considera o rosto inteiro, não só a vista de frente. Por isso cada trabalho aparece em mais de um ângulo: frente, perfil e nuca.
            Toque nos ângulos ou deslize a foto.
          </p>
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:mt-20 lg:gap-x-16">
          {portfolio.map((p, i) => <Ficha key={p.id} item={p} indice={i} />)}
        </div>
      </div>
    </section>
  );
}
