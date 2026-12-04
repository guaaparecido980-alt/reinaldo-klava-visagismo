"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, movimentoReduzido } from "@/lib/gsap";
import { formatos } from "@/content/site";

/**
 * Cada formato é descrito por proporções (meia-largura e altura de testa, maçãs,
 * mandíbula e queixo) e por quão "duro" é o contorno. O caminho SVG é gerado a
 * partir desses números, então a transição entre formatos é contínua: o
 * ScrollTrigger interpola os números e o desenho se refaz a cada quadro.
 */
type P = { topo: number; queixo: number; tY: number; t: number; mY: number; m: number; jY: number; j: number; qY: number; q: number; dureza: number };

const C = 150;
const P_FORMATOS: Record<(typeof formatos)[number]["id"], P> = {
  oval: { topo: 40, queixo: 360, tY: 110, t: 86, mY: 200, m: 100, jY: 285, j: 78, qY: 340, q: 32, dureza: 1 },
  redondo: { topo: 56, queixo: 344, tY: 112, t: 100, mY: 198, m: 120, jY: 272, j: 106, qY: 326, q: 56, dureza: 1.08 },
  quadrado: { topo: 46, queixo: 350, tY: 94, t: 108, mY: 196, m: 112, jY: 300, j: 110, qY: 344, q: 72, dureza: 0.42 },
  retangular: { topo: 18, queixo: 382, tY: 88, t: 86, mY: 200, m: 90, jY: 322, j: 88, qY: 372, q: 54, dureza: 0.5 },
  coracao: { topo: 44, queixo: 366, tY: 118, t: 116, mY: 192, m: 108, jY: 290, j: 66, qY: 352, q: 20, dureza: 0.9 },
  losango: { topo: 44, queixo: 366, tY: 106, t: 68, mY: 200, m: 122, jY: 292, j: 70, qY: 350, q: 24, dureza: 0.78 },
};

/** Contorno fechado por Catmull-Rom → Bézier; "dureza" < 1 deixa os cantos mais marcados. */
function caminho(p: P) {
  const pts: [number, number][] = [
    [C, p.topo], [C + p.t * 0.64, p.topo + (p.tY - p.topo) * 0.22], [C + p.t, p.tY], [C + p.m, p.mY], [C + p.j, p.jY], [C + p.q, p.qY],
    [C + p.q * 0.4, p.queixo - (p.queixo - p.qY) * 0.12], [C, p.queixo], [C - p.q * 0.4, p.queixo - (p.queixo - p.qY) * 0.12],
    [C - p.q, p.qY], [C - p.j, p.jY], [C - p.m, p.mY], [C - p.t, p.tY], [C - p.t * 0.64, p.topo + (p.tY - p.topo) * 0.22],
  ];
  const n = pts.length;
  const k = p.dureza / 6;
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1x = p1[0] + (p2[0] - p0[0]) * k, c1y = p1[1] + (p2[1] - p0[1]) * k;
    const c2x = p2[0] - (p3[0] - p1[0]) * k, c2y = p2[1] - (p3[1] - p1[1]) * k;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + "Z";
}

function Figura({ p, className, grande }: { p: P; className?: string; grande?: boolean }) {
  return (
    <svg viewBox="0 0 300 400" className={className} aria-hidden="true">
      <line x1={C} y1={4} x2={C} y2={396} className="medida-fina medida-traco eixo" />
      <path d={caminho(p)} className="contorno-forma" fill="none" stroke="currentColor" strokeWidth={grande ? 1.6 : 1.4} vectorEffect="non-scaling-stroke" />
      {(["t", "m", "j"] as const).map((k) => {
        const y = p[`${k}Y` as "tY"], w = p[k];
        return (
          <g key={k} className={`largura largura-${k}`}>
            <line x1={C - w} y1={y} x2={C + w} y2={y} className="medida" />
            <line x1={C - w} y1={y - 5} x2={C - w} y2={y + 5} className="medida" />
            <line x1={C + w} y1={y - 5} x2={C + w} y2={y + 5} className="medida" />
          </g>
        );
      })}
    </svg>
  );
}

export function FormatosRosto() {
  const raiz = useRef<HTMLElement>(null);
  const [ativo, setAtivo] = useState(0);
  const [estatico, setEstatico] = useState(false);

  useGSAP(
    () => {
      if (movimentoReduzido()) { setEstatico(true); return; }
      const svg = raiz.current!.querySelector<SVGSVGElement>(".figura-principal")!;
      const contorno = svg.querySelector("path")!;
      const larguras = (["t", "m", "j"] as const).map((k) => [k, svg.querySelectorAll(`.largura-${k} line`)] as const);
      const estado: P = { ...P_FORMATOS.oval };
      const desenhar = () => {
        contorno.setAttribute("d", caminho(estado));
        for (const [k, ls] of larguras) {
          const y = estado[`${k}Y` as "tY"], w = estado[k];
          ls[0].setAttribute("x1", `${C - w}`); ls[0].setAttribute("x2", `${C + w}`); ls[0].setAttribute("y1", `${y}`); ls[0].setAttribute("y2", `${y}`);
          ls[1].setAttribute("x1", `${C - w}`); ls[1].setAttribute("x2", `${C - w}`); ls[1].setAttribute("y1", `${y - 5}`); ls[1].setAttribute("y2", `${y + 5}`);
          ls[2].setAttribute("x1", `${C + w}`); ls[2].setAttribute("x2", `${C + w}`); ls[2].setAttribute("y1", `${y - 5}`); ls[2].setAttribute("y2", `${y + 5}`);
        }
      };

      const ids = formatos.map((f) => f.id);
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut", duration: 1 }, onUpdate: desenhar });
      ids.slice(1).forEach((id) => tl.to(estado, { ...P_FORMATOS[id] }).to({}, { duration: 0.6 }));

      const mm = gsap.matchMedia();
      mm.add({ desk: "(min-width: 1024px)", movel: "(max-width: 1023px)" }, (ctx) => {
        const desk = ctx.conditions?.desk;
        ScrollTrigger.create({
          trigger: raiz.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (desk ? 0.85 : 0.7) * ids.length}`,
          pin: true,
          scrub: 0.6,
          animation: tl,
          onUpdate: (st) => setAtivo(Math.min(ids.length - 1, Math.round(st.progress * (ids.length - 1)))),
        });
      });

      // Entrada: o contorno é desenhado uma vez
      gsap.from(contorno, { drawSVG: 0, duration: 1.8, ease: "power2.inOut", scrollTrigger: { trigger: raiz.current, start: "top 70%" } });
      return () => mm.revert();
    },
    { scope: raiz },
  );

  const f = formatos[ativo];

  return (
    <section id="formatos" ref={raiz} className="relative bg-tinta text-papel" aria-labelledby="titulo-formatos">
      {estatico ? (
        <div className="wrap py-24">
          <h2 id="titulo-formatos" className="titulo max-w-[16ch]">Seis formatos, nenhuma regra fixa</h2>
          <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {formatos.map((x) => (
              <li key={x.id}>
                <Figura p={P_FORMATOS[x.id]} className="h-48 w-auto text-cobalto-claro" />
                <h3 className="mt-4 font-display text-3xl">{x.nome}</h3>
                <p className="mt-2 text-papel/75">{x.texto}</p>
              </li>
            ))}
          </ul>
          <p className="nota mt-12 max-w-[60ch] !text-papel/55">Referências gerais de visagismo. Na prática, cada rosto é avaliado pessoalmente e quase nunca cabe em um formato só.</p>
        </div>
      ) : (
        <div className="wrap grid h-[100svh] grid-rows-[auto_1fr_auto] gap-4 pt-[5.5rem] pb-8 lg:grid-cols-12 lg:grid-rows-1 lg:items-center lg:gap-8 lg:py-0">
          <div className="lg:col-span-5">
            <h2 id="titulo-formatos" className="titulo max-w-[14ch] !text-[clamp(2rem,1.3rem+3vw,4.25rem)]">Seis formatos, nenhuma regra fixa</h2>
            <p className="mt-4 hidden max-w-[44ch] text-papel/70 lg:block">
              O formato do rosto é o primeiro dado da leitura. Role a página e veja como as larguras de testa, maçãs e mandíbula mudam de um formato para outro.
            </p>
            <ol className="mt-8 hidden space-y-1 lg:block" aria-label="Formatos de rosto">
              {formatos.map((x, i) => (
                <li key={x.id} className={`font-display text-[1.65rem] leading-tight transition-[color,transform] duration-500 ${i === ativo ? "translate-x-3 text-papel" : "text-papel/30"}`}>
                  {x.nome}
                </li>
              ))}
            </ol>
          </div>

          <div className="relative flex min-h-0 items-center justify-center lg:col-span-4">
            <Figura p={P_FORMATOS.oval} grande className="figura-principal h-full max-h-[62svh] w-auto text-cobalto-claro lg:max-h-[70vh]" />
            <span className="pointer-events-none absolute right-0 bottom-2 hidden text-right text-[0.75rem] italic text-cobalto-claro/80 sm:block lg:-right-6">
              larguras de testa, maçãs e mandíbula
            </span>
          </div>

          <div className="lg:col-span-3" aria-live="polite">
            <p className="font-display text-[clamp(2.2rem,8vw,3rem)] leading-none lg:hidden">{f.nome}</p>
            <p className="mt-3 min-h-[5.5em] max-w-[42ch] text-[0.98rem] text-papel/80 lg:mt-0 lg:text-[1.05rem]">{f.texto}</p>
            <div className="mt-4 flex gap-1.5 lg:hidden" aria-hidden="true">
              {formatos.map((x, i) => (
                <span key={x.id} className={`h-px flex-1 transition-colors duration-500 ${i <= ativo ? "bg-cobalto-claro" : "bg-papel/20"}`} />
              ))}
            </div>
            <p className="nota mt-5 max-w-[40ch] !text-papel/45">Referências gerais de visagismo, em ilustração. Cada rosto é avaliado pessoalmente.</p>
          </div>
        </div>
      )}
    </section>
  );
}
