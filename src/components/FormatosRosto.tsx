"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, movimentoReduzido } from "@/lib/gsap";
import { formatos } from "@/content/site";

/**
 * Ilustração de visagismo: um rosto de frente em traço técnico.
 *
 * Cada formato é descrito por medidas (altura da linha do cabelo, larguras e alturas
 * de testa, maçãs e mandíbula, largura do queixo e o quanto a mandíbula é arredondada).
 * Todo o desenho — contorno, cabelo, orelhas, pescoço e traços — é calculado a partir
 * dessas medidas, então ao rolar a página os números são interpolados e o rosto
 * muda de formato de forma contínua, com os traços acompanhando.
 */
type Medidas = {
  topo: number; // linha do cabelo (centro)
  tY: number; tW: number; // testa
  mY: number; mW: number; // maçãs do rosto (ponto mais largo)
  jY: number; jW: number; // ângulo da mandíbula
  qY: number; qW: number; // queixo (base) e meia-largura da parte reta
  r: number; // 0 = mandíbula angulosa, 1 = arredondada
};

const C = 150;
const VB = { w: 300, h: 430 };

const MEDIDAS: Record<(typeof formatos)[number]["id"], Medidas> = {
  oval: { topo: 92, tY: 136, tW: 76, mY: 206, mW: 90, jY: 288, jW: 70, qY: 362, qW: 20, r: 0.9 },
  redondo: { topo: 102, tY: 140, tW: 86, mY: 210, mW: 104, jY: 280, jW: 94, qY: 350, qW: 34, r: 1 },
  quadrado: { topo: 94, tY: 130, tW: 90, mY: 206, mW: 94, jY: 302, jW: 92, qY: 356, qW: 50, r: 0.18 },
  retangular: { topo: 78, tY: 122, tW: 80, mY: 210, mW: 82, jY: 318, jW: 80, qY: 374, qW: 40, r: 0.3 },
  coracao: { topo: 92, tY: 140, tW: 96, mY: 204, mW: 96, jY: 286, jW: 62, qY: 364, qW: 12, r: 0.75 },
  losango: { topo: 96, tY: 138, tW: 62, mY: 210, mW: 102, jY: 290, jW: 64, qY: 364, qW: 14, r: 0.65 },
};

const n = (v: number) => v.toFixed(1);

/** Metade direita do contorno (de cima para baixo); a esquerda é o espelho. */
function contorno(m: Medidas) {
  const { topo, tY, tW, mY, mW, jY, jW, qY, qW, r } = m;
  const lado = (s: 1 | -1) => {
    const x = (v: number) => n(C + s * v);
    return [
      `C${x(tW * 0.56)},${n(topo)} ${x(tW)},${n(topo + (tY - topo) * 0.38)} ${x(tW)},${n(tY)}`,
      `C${x(tW)},${n(tY + (mY - tY) * 0.5)} ${x(mW)},${n(mY - (mY - tY) * 0.42)} ${x(mW)},${n(mY)}`,
      `C${x(mW)},${n(mY + (jY - mY) * 0.45)} ${x(jW + (mW - jW) * 0.25)},${n(jY - (jY - mY) * 0.28)} ${x(jW)},${n(jY)}`,
      `C${x(jW - (jW - qW) * (0.08 + r * 0.14))},${n(jY + (qY - jY) * (0.22 + r * 0.42))} ${x(qW + (jW - qW) * (0.12 + r * 0.4))},${n(qY)} ${x(qW)},${n(qY)}`,
      `C${x(qW * 0.55)},${n(qY + 2.5)} ${x(qW * 0.2)},${n(qY + 3)} ${x(0)},${n(qY + 3)}`,
    ];
  };
  const dir = lado(1);
  // Lado esquerdo: mesmo caminho, percorrido de baixo para cima
  const x = (v: number) => n(C - v);
  const esq = [
    `C${x(qW * 0.2)},${n(qY + 3)} ${x(qW * 0.55)},${n(qY + 2.5)} ${x(qW)},${n(qY)}`,
    `C${x(qW + (jW - qW) * (0.12 + r * 0.4))},${n(qY)} ${x(jW - (jW - qW) * (0.08 + r * 0.14))},${n(jY + (qY - jY) * (0.22 + r * 0.42))} ${x(jW)},${n(jY)}`,
    `C${x(jW + (mW - jW) * 0.25)},${n(jY - (jY - mY) * 0.28)} ${x(mW)},${n(mY + (jY - mY) * 0.45)} ${x(mW)},${n(mY)}`,
    `C${x(mW)},${n(mY - (mY - tY) * 0.42)} ${x(tW)},${n(tY + (mY - tY) * 0.5)} ${x(tW)},${n(tY)}`,
    `C${x(tW)},${n(topo + (tY - topo) * 0.38)} ${x(tW * 0.56)},${n(topo)} ${n(C)},${n(topo)}`,
  ];
  return `M${n(C)},${n(topo)} ${dir.join(" ")} ${esq.join(" ")}Z`;
}

/** Desenho completo para um conjunto de medidas. */
function desenho(m: Medidas) {
  const H = m.qY - m.topo;
  const sob = m.topo + H / 3; // sobrancelhas: fim do terço superior
  const nar = m.topo + (2 * H) / 3; // base do nariz: fim do terço médio
  const olhoY = sob + H * 0.075;
  const olhoX = Math.min(m.mW, m.tW + 8) * 0.43;
  const olhoL = Math.min(m.mW, m.tW + 8) * 0.25;
  const bocaY = nar + (m.qY - nar) * 0.36;
  const bocaW = m.mW * 0.27;
  const orelhaX = Math.max(m.mW, m.tW) - 3;
  const crista = m.topo - 40 - (m.tW - 76) * 0.12;

  const cabelo =
    `M${n(C - m.tW - 4)},${n(m.tY + 14)} C${n(C - m.tW - 16)},${n(m.topo - 14)} ${n(C - 46)},${n(crista)} ${n(C)},${n(crista)} ` +
    `C${n(C + 46)},${n(crista)} ${n(C + m.tW + 16)},${n(m.topo - 14)} ${n(C + m.tW + 4)},${n(m.tY + 14)} ` +
    `C${n(C + m.tW - 2)},${n(m.tY - 12)} ${n(C + m.tW * 0.55)},${n(m.topo - 3)} ${n(C)},${n(m.topo)} ` +
    `C${n(C - m.tW * 0.55)},${n(m.topo - 3)} ${n(C - m.tW + 2)},${n(m.tY - 12)} ${n(C - m.tW - 4)},${n(m.tY + 14)}Z`;

  const orelha = (s: 1 | -1) => {
    const x = (v: number) => n(C + s * v);
    return `M${x(orelhaX)},${n(sob - 4)} C${x(orelhaX + 15)},${n(sob - 10)} ${x(orelhaX + 18)},${n(nar - 6)} ${x(orelhaX + 1)},${n(nar + 4)}`;
  };
  const sobrancelha = (s: 1 | -1) => {
    const x = (v: number) => n(C + s * v);
    return `M${x(olhoX - olhoL * 1.1)},${n(sob + 2)} Q${x(olhoX)},${n(sob - 6)} ${x(olhoX + olhoL * 1.15)},${n(sob)}`;
  };
  const olho = (s: 1 | -1) => {
    const x = (v: number) => n(C + s * v);
    return (
      `M${x(olhoX - olhoL)},${n(olhoY)} Q${x(olhoX)},${n(olhoY - 7)} ${x(olhoX + olhoL)},${n(olhoY)} ` +
      `Q${x(olhoX)},${n(olhoY + 5.5)} ${x(olhoX - olhoL)},${n(olhoY)}Z`
    );
  };
  const nariz =
    `M${n(C - 3)},${n(sob + 12)} C${n(C - 5)},${n(nar - 26)} ${n(C - 12)},${n(nar - 10)} ${n(C - 11)},${n(nar - 2)} ` +
    `C${n(C - 7)},${n(nar + 3)} ${n(C - 3)},${n(nar)} ${n(C)},${n(nar + 1)} C${n(C + 3)},${n(nar)} ${n(C + 7)},${n(nar + 3)} ${n(C + 11)},${n(nar - 2)}`;
  const boca = `M${n(C - bocaW)},${n(bocaY)} Q${n(C)},${n(bocaY + 4)} ${n(C + bocaW)},${n(bocaY)} M${n(C - bocaW * 0.55)},${n(bocaY + 9)} Q${n(C)},${n(bocaY + 12)} ${n(C + bocaW * 0.55)},${n(bocaY + 9)}`;
  const pescoco = `M${n(C - m.jW * 0.6)},${n(m.jY + 30)} C${n(C - m.jW * 0.62)},${n(m.qY + 24)} ${n(C - m.jW * 0.66)},${n(VB.h - 20)} ${n(C - m.jW * 0.7)},${n(VB.h)} M${n(C + m.jW * 0.6)},${n(m.jY + 30)} C${n(C + m.jW * 0.62)},${n(m.qY + 24)} ${n(C + m.jW * 0.66)},${n(VB.h - 20)} ${n(C + m.jW * 0.7)},${n(VB.h)}`;

  return {
    contorno: contorno(m),
    cabelo,
    orelhas: `${orelha(1)} ${orelha(-1)}`,
    traços: `${sobrancelha(1)} ${sobrancelha(-1)} ${olho(1)} ${olho(-1)} ${nariz} ${boca}`,
    pescoco,
    larguras: [
      { k: "testa", y: m.tY, w: m.tW },
      { k: "maçãs", y: m.mY, w: m.mW },
      { k: "mandíbula", y: m.jY, w: m.jW },
    ],
    altura: { y1: m.topo, y2: m.qY + 3 },
  };
}

/** Forma geométrica de referência de cada formato (fica atrás do rosto, tracejada). */
function arquetipo(id: (typeof formatos)[number]["id"]) {
  const m = MEDIDAS[id];
  const meio = (m.topo + m.qY) / 2, H = m.qY - m.topo;
  switch (id) {
    case "oval": return { tipo: "ellipse" as const, cx: C, cy: meio, rx: m.mW + 6, ry: H / 2 + 6 };
    case "redondo": return { tipo: "ellipse" as const, cx: C, cy: meio, rx: H / 2 + 4, ry: H / 2 + 4 };
    case "quadrado": return { tipo: "path" as const, d: `M${C - m.mW - 6},${m.topo - 6} H${C + m.mW + 6} V${m.qY + 8} H${C - m.mW - 6}Z` };
    case "retangular": return { tipo: "path" as const, d: `M${C - m.mW - 6},${m.topo - 6} H${C + m.mW + 6} V${m.qY + 8} H${C - m.mW - 6}Z` };
    case "coracao": return { tipo: "path" as const, d: `M${C - m.tW - 12},${m.tY - 12} H${C + m.tW + 12} L${C},${m.qY + 12}Z` };
    case "losango": return { tipo: "path" as const, d: `M${C},${m.topo - 12} L${C + m.mW + 12},${m.mY} L${C},${m.qY + 12} L${C - m.mW - 12},${m.mY}Z` };
  }
}

const IDS = formatos.map((f) => f.id);

function Rosto({ m, className, mostrarArquetipo = "oval" }: { m: Medidas; className?: string; mostrarArquetipo?: (typeof formatos)[number]["id"] | "todos" }) {
  const d = desenho(m);
  const ladoMedidas = C + 112;
  return (
    <svg viewBox={`0 0 ${VB.w} ${VB.h}`} className={className} aria-hidden="true" overflow="visible">
      {/* formas de referência */}
      <g fill="none" stroke="var(--color-cobalto)" strokeWidth="2.2" vectorEffect="non-scaling-stroke">
        {IDS.map((id) => {
          const a = arquetipo(id);
          const vis = mostrarArquetipo === "todos" ? 0 : id === mostrarArquetipo ? 1 : 0;
          return a.tipo === "ellipse" ? (
            <ellipse key={id} data-arq={id} cx={a.cx} cy={a.cy} rx={a.rx} ry={a.ry} opacity={vis} vectorEffect="non-scaling-stroke" />
          ) : (
            <path key={id} data-arq={id} d={a.d} opacity={vis} vectorEffect="non-scaling-stroke" />
          );
        })}
      </g>
      {/* eixo central */}
      <line x1={C} y1={30} x2={C} y2={VB.h - 6} className="medida-fina medida-traco" style={{ stroke: "var(--color-cobalto-claro)", opacity: 0.45 }} />
      {/* rosto */}
      <path data-p="contorno" d={d.contorno} fill="var(--color-papel)" fillOpacity="0.04" stroke="var(--color-papel)" strokeOpacity="0.9" strokeWidth="1.3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {/* medidas de largura */}
      {d.larguras.map((l, i) => (
        <g key={l.k} data-larg={i}>
          <line x1={C - l.w} y1={l.y} x2={C + l.w} y2={l.y} stroke="var(--color-cobalto)" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
          <line x1={C - l.w} y1={l.y - 5} x2={C - l.w} y2={l.y + 5} stroke="var(--color-cobalto)" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
          <line x1={C + l.w} y1={l.y - 5} x2={C + l.w} y2={l.y + 5} stroke="var(--color-cobalto)" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
          <line x1={C + l.w + 6} y1={l.y} x2={ladoMedidas} y2={l.y} stroke="var(--color-cobalto-claro)" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
          <text x={ladoMedidas + 6} y={l.y + 4} fontSize="12" fontStyle="italic" fill="var(--color-cobalto-claro)">{l.k}</text>
        </g>
      ))}
      {/* altura do rosto */}
      <g data-alt="1" stroke="var(--color-cobalto-claro)" strokeOpacity="0.6" strokeWidth="1" fill="none">
        <line x1={C - 122} y1={d.altura.y1} x2={C - 122} y2={d.altura.y2} vectorEffect="non-scaling-stroke" />
        <line x1={C - 127} y1={d.altura.y1} x2={C - 117} y2={d.altura.y1} vectorEffect="non-scaling-stroke" />
        <line x1={C - 127} y1={d.altura.y2} x2={C - 117} y2={d.altura.y2} vectorEffect="non-scaling-stroke" />
      </g>
      <text x={C - 130} y={(d.altura.y1 + d.altura.y2) / 2} fontSize="12" fontStyle="italic" fill="var(--color-cobalto-claro)" textAnchor="middle" transform={`rotate(-90 ${C - 130} ${(d.altura.y1 + d.altura.y2) / 2})`} data-alt-txt="1">
        altura
      </text>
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
      const el = (sel: string) => svg.querySelector(sel)!;
      const partes = { contorno: el('[data-p="contorno"]') };
      const larg = [0, 1, 2].map((i) => svg.querySelectorAll(`[data-larg="${i}"] line`));
      const largTxt = [0, 1, 2].map((i) => svg.querySelector(`[data-larg="${i}"] text`)!);
      const alt = svg.querySelectorAll('[data-alt="1"] line');
      const altTxt = el("[data-alt-txt]");
      const arqs = IDS.map((id) => el(`[data-arq="${id}"]`));
      const lado = C + 112;

      const estado: Medidas = { ...MEDIDAS.oval };
      const prog = { v: 0 };
      const set = (e: Element, a: Record<string, string | number>) => { for (const k in a) e.setAttribute(k, String(a[k])); };
      const desenhar = () => {
        const d = desenho(estado);
        partes.contorno.setAttribute("d", d.contorno);
        d.larguras.forEach((l, i) => {
          const [a, b, c, guia] = larg[i];
          set(a, { x1: C - l.w, x2: C + l.w, y1: l.y, y2: l.y });
          set(b, { x1: C - l.w, x2: C - l.w, y1: l.y - 5, y2: l.y + 5 });
          set(c, { x1: C + l.w, x2: C + l.w, y1: l.y - 5, y2: l.y + 5 });
          set(guia, { x1: C + l.w + 6, x2: lado, y1: l.y, y2: l.y });
          set(largTxt[i], { y: l.y + 4 });
        });
        const { y1, y2 } = d.altura;
        set(alt[0], { y1, y2 }); set(alt[1], { y1, y2: y1 }); set(alt[2], { y1: y2, y2 });
        const meio = (y1 + y2) / 2;
        set(altTxt, { y: meio, transform: `rotate(-90 ${C - 130} ${meio})` });
        // a forma de referência do formato mais próximo aparece; as outras somem
        const pos = prog.v * (IDS.length - 1);
        arqs.forEach((a, i) => a.setAttribute("opacity", String(Math.max(0, 1 - Math.abs(pos - i) * 2.2))));
      };

      const tl = gsap.timeline({ defaults: { ease: "power2.inOut", duration: 1 }, onUpdate: desenhar });
      IDS.slice(1).forEach((id) => tl.to(estado, { ...MEDIDAS[id] }).to({}, { duration: 0.7 }));
      tl.to(prog, { v: 1, duration: tl.duration(), ease: "none" }, 0);

      const mm = gsap.matchMedia();
      mm.add({ desk: "(min-width: 1024px)", movel: "(max-width: 1023px)" }, (ctx) => {
        const desk = ctx.conditions?.desk;
        ScrollTrigger.create({
          trigger: raiz.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (desk ? 0.85 : 0.75) * IDS.length}`,
          pin: true,
          scrub: 0.6,
          animation: tl,
          onUpdate: (st) => setAtivo(Math.min(IDS.length - 1, Math.round(st.progress * (IDS.length - 1)))),
        });
      });

      // Entrada: contorno e forma de referência são desenhados uma única vez
      gsap.from([partes.contorno, ...arqs], {
        drawSVG: 0, duration: 1.6, stagger: 0.15, ease: "power2.inOut",
        scrollTrigger: { trigger: raiz.current, start: "top 70%" },
      });
      return () => mm.revert();
    },
    { scope: raiz },
  );

  const f = formatos[ativo];

  return (
    <section id="formatos" ref={raiz} className="relative overflow-hidden bg-tinta text-papel" aria-labelledby="titulo-formatos">
      {estatico ? (
        <div className="wrap py-24">
          <h2 id="titulo-formatos" className="titulo max-w-[16ch]">Seis formatos, nenhuma regra fixa</h2>
          <ul className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {formatos.map((x) => (
              <li key={x.id}>
                <Rosto m={MEDIDAS[x.id]} mostrarArquetipo={x.id} className="h-64 w-auto text-papel" />
                <h3 className="mt-4 font-display text-3xl">{x.nome}</h3>
                <p className="mt-2 text-papel/75">{x.texto}</p>
              </li>
            ))}
          </ul>
          <p className="nota mt-12 max-w-[60ch] !text-papel/55">Ilustrações de referência do visagismo. Na prática, cada rosto é avaliado pessoalmente e quase nunca cabe em um formato só.</p>
        </div>
      ) : (
        <div className="wrap grid h-[100svh] grid-rows-[auto_1fr_auto] gap-3 pt-[5.25rem] pb-6 lg:grid-cols-12 lg:grid-rows-1 lg:items-center lg:gap-8 lg:py-0">
          <div className="lg:col-span-4">
            <h2 id="titulo-formatos" className="titulo max-w-[14ch] !text-[clamp(1.9rem,1.2rem+3vw,4rem)]">Seis formatos, nenhuma regra fixa</h2>
            <p className="mt-4 hidden max-w-[40ch] text-papel/70 lg:block">
              O formato do rosto é o primeiro dado da leitura. Role a página: testa, maçãs e mandíbula mudam de largura, e a forma geométrica de referência aparece atrás do rosto.
            </p>
            <ol className="mt-8 hidden space-y-1 lg:block" aria-label="Formatos de rosto">
              {formatos.map((x, i) => (
                <li key={x.id} className={`font-display text-[1.6rem] leading-tight transition-[color,transform] duration-500 ${i === ativo ? "translate-x-3 text-papel" : "text-papel/30"}`}>
                  {x.nome}
                </li>
              ))}
            </ol>
          </div>

          <div className="relative flex min-h-0 items-center justify-center lg:col-span-5">
            <Rosto m={MEDIDAS.oval} className="figura-principal h-full max-h-[56svh] w-auto max-w-full text-papel lg:max-h-[78vh]" />
          </div>

          <div className="lg:col-span-3" aria-live="polite">
            <p className="font-display text-[clamp(2.1rem,8vw,3rem)] leading-none">{f.nome}</p>
            <p className="mt-3 min-h-[4.8em] max-w-[42ch] text-[0.97rem] text-papel/80 lg:text-[1.05rem]">{f.texto}</p>
            <div className="mt-3 flex gap-1.5" aria-hidden="true">
              {formatos.map((x, i) => (
                <span key={x.id} className={`h-px flex-1 transition-colors duration-500 ${i <= ativo ? "bg-cobalto-claro" : "bg-papel/20"}`} />
              ))}
            </div>
            <p className="nota mt-4 hidden max-w-[40ch] !text-papel/45 lg:block">Ilustração de referência do visagismo. Cada rosto é avaliado pessoalmente.</p>
          </div>
        </div>
      )}
    </section>
  );
}
