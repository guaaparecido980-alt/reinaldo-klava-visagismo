"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, movimentoReduzido } from "@/lib/gsap";

declare global {
  interface Window { __lenis?: Lenis }
}

/**
 * Rolagem suave (Lenis) sincronizada com o ScrollTrigger.
 * Desligada para quem prefere movimento reduzido. Links "#secao" passam por aqui.
 */
export function RolagemSuave() {
  useEffect(() => {
    const irPara = (hash: string) => {
      const alvo = document.querySelector(hash);
      if (!alvo) return;
      if (window.__lenis) {
        // o menu do celular para a rolagem enquanto está aberto: libera antes de rolar
        document.documentElement.style.overflow = "";
        window.__lenis.start();
        window.__lenis.scrollTo(alvo as HTMLElement, { offset: -72, duration: 1.4 });
      }
      else alvo.scrollIntoView({ behavior: movimentoReduzido() ? "auto" : "smooth" });
    };
    const aoClicar = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.getAttribute("href") === "#") return;
      e.preventDefault();
      const hash = a.getAttribute("href")!;
      history.pushState(null, "", hash);
      irPara(hash);
    };
    document.addEventListener("click", aoClicar);

    if (movimentoReduzido()) return () => document.removeEventListener("click", aoClicar);

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1 });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      document.removeEventListener("click", aoClicar);
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);
  return null;
}
