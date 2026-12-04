"use client";

import { useId, useState } from "react";
import { perguntas } from "@/content/site";

/** Perguntas frequentes em acordeão acessível (botão + região), abrindo uma por vez. */
export function Perguntas() {
  const [aberta, setAberta] = useState<number | null>(0);
  const base = useId();
  return (
    <section id="perguntas" className="bg-papel-2 py-24 lg:py-36" aria-labelledby="titulo-perguntas">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <h2 id="titulo-perguntas" className="titulo max-w-[11ch] lg:col-span-4">Perguntas frequentes</h2>
        <div className="lg:col-span-7 lg:col-start-6">
          {perguntas.map((q, i) => {
            const on = aberta === i;
            return (
              <div key={q.p} className="border-b border-tinta/15">
                <h3>
                  <button
                    type="button"
                    id={`${base}-b${i}`}
                    aria-expanded={on}
                    aria-controls={`${base}-r${i}`}
                    onClick={() => setAberta(on ? null : i)}
                    className="flex w-full items-start justify-between gap-6 py-6 text-left font-display text-[clamp(1.35rem,1.1rem+0.9vw,1.85rem)] leading-snug"
                  >
                    {q.p}
                    <span className="relative mt-3 h-4 w-4 shrink-0" aria-hidden="true">
                      <span className="absolute top-1/2 left-0 h-px w-4 bg-current" />
                      <span className={`absolute top-0 left-1/2 h-4 w-px bg-current transition-transform duration-500 ease-[var(--ease-medida)] ${on ? "scale-y-0" : ""}`} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`${base}-r${i}`}
                  role="region"
                  aria-labelledby={`${base}-b${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-medida)] ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden" inert={!on}>
                    <p className="max-w-[60ch] pb-7 text-grafite">{q.r}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
