"use client";

import { useEffect, useRef, useState } from "react";
import { navegacao, linkWhats } from "@/content/site";

/**
 * Cabeçalho fixo. O menu do celular fica fora do <header> (um backdrop-filter no
 * header prenderia o position: fixed do painel) e acima dele em z-index.
 * Abre com o botão, fecha pelo mesmo botão, por Esc ou ao tocar num link.
 * Com o menu aberto o header sobe para z-[70], acima do painel (z-[60]): o z do
 * botão só vale dentro do header, então sem isso o painel cobria o X.
 */
export function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);
  const painel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const medir = () => setRolou(window.scrollY > 40);
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    return () => window.removeEventListener("scroll", medir);
  }, []);

  useEffect(() => {
    const raiz = document.documentElement;
    raiz.style.overflow = aberto ? "hidden" : "";
    if (aberto) window.__lenis?.stop();
    else window.__lenis?.start();
    if (!aberto) return;
    // espera o painel deixar de ser inert para mover o foco
    const foco = window.setTimeout(() => painel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true }), 60);
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        botao.current?.focus();
      }
      // Mantém o foco dentro do menu aberto
      if (e.key === "Tab" && painel.current) {
        const focaveis = [botao.current, ...painel.current.querySelectorAll<HTMLElement>("a")].filter(Boolean) as HTMLElement[];
        const i = focaveis.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); focaveis[focaveis.length - 1].focus(); }
        else if (!e.shiftKey && i === focaveis.length - 1) { e.preventDefault(); focaveis[0].focus(); }
      }
    };
    window.addEventListener("keydown", tecla);
    return () => { window.clearTimeout(foco); window.removeEventListener("keydown", tecla); };
  }, [aberto]);

  const fechar = () => setAberto(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 ${aberto ? "z-[70]" : "z-50"} transition-[background-color,box-shadow,color] duration-500 ${
          aberto ? "bg-transparent text-papel" : rolou ? "bg-papel/88 text-tinta shadow-[0_1px_0_rgb(15_22_38/0.08)] backdrop-blur-md" : "bg-transparent text-tinta lg:bg-papel/88 lg:shadow-[0_1px_0_rgb(15_22_38/0.08)] lg:backdrop-blur-md"
        }`}
      >
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
          <a href="#inicio" className="group relative z-[70] flex items-baseline gap-2" aria-label="Reinaldo Klava, visagismo masculino, início">
            <span className="font-display text-[1.4rem] leading-none tracking-[-0.02em] whitespace-nowrap sm:text-[1.65rem]">Reinaldo Klava</span>
            <span className="hidden text-[0.8rem] whitespace-nowrap opacity-60 xl:inline">visagismo masculino</span>
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-[0.95rem]">
              {navegacao.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100">
                    {n.nome}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href={linkWhats()} target="_blank" rel="noopener noreferrer" data-evento="whatsapp_click" data-local="cabecalho" className="btn btn-tinta hidden !min-h-11 !px-5 text-[0.9rem] md:inline-flex">
              Agendar
            </a>
            <button
              ref={botao}
              type="button"
              className="relative z-[70] -mr-2 grid h-12 w-12 place-items-center lg:hidden"
              aria-expanded={aberto}
              aria-controls="menu-movel"
              aria-label={aberto ? "Fechar menu" : "Abrir menu"}
              onClick={() => setAberto((v) => !v)}
            >
              <span className="relative block h-3 w-7" aria-hidden="true">
                <span className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ease-[var(--ease-medida)] ${aberto ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px bg-current transition-all duration-500 ease-[var(--ease-medida)] ${aberto ? "top-1.5 w-full -rotate-45" : "top-3 w-4/6"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu-movel"
        ref={painel}
        className={`fixed inset-0 z-[60] flex flex-col bg-tinta text-papel transition-[clip-path,visibility] duration-700 ease-[var(--ease-medida)] lg:hidden ${
          aberto ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!aberto}
        inert={!aberto}
      >
        {/* Linhas de proporção ao fundo do menu */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-40" aria-hidden="true">
          <line x1="50%" y1="0" x2="50%" y2="100%" className="medida-fina" />
          <line x1="0" y1="33.3%" x2="100%" y2="33.3%" className="medida-fina" />
          <line x1="0" y1="66.6%" x2="100%" y2="66.6%" className="medida-fina" />
        </svg>
        <nav aria-label="Menu" className="wrap relative flex flex-1 flex-col justify-center pt-20 pb-10">
          <ul className="space-y-1">
            {[{ href: "#inicio", nome: "Início" }, ...navegacao].map((n, i) => (
              <li
                key={n.href}
                className="overflow-hidden"
              >
                <a
                  href={n.href}
                  onClick={fechar}
                  className="block py-2 font-display text-[clamp(2.2rem,9vw,3.4rem)] leading-[1.05] transition-[transform,opacity] duration-700 ease-[var(--ease-saida)]"
                  style={{ transitionDelay: aberto ? `${120 + i * 50}ms` : "0ms", transform: aberto ? "none" : "translateY(110%)", opacity: aberto ? 1 : 0 }}
                >
                  {n.nome}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={linkWhats()} target="_blank" rel="noopener noreferrer" onClick={fechar} data-evento="whatsapp_click" data-local="menu" className="btn btn-papel">
              Agendar pelo WhatsApp
            </a>
          </div>
          <p className="nota mt-6 !text-papel/60">Atende na Barbearia Clube, no Mercês, em Curitiba</p>
        </nav>
      </div>
    </>
  );
}
