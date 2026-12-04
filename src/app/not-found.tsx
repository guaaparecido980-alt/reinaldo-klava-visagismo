import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página não encontrada", robots: { index: false, follow: true } };

export default function NaoEncontrada() {
  return (
    <main className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6 text-center">
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-60" aria-hidden="true">
        <line x1="50%" y1="0" x2="50%" y2="100%" className="medida-fina" />
        <line x1="0" y1="38%" x2="100%" y2="38%" className="medida-fina" />
        <line x1="0" y1="62%" x2="100%" y2="62%" className="medida-fina" />
      </svg>
      <div className="relative">
        <p className="display text-[clamp(5rem,20vw,12rem)]">404</p>
        <h1 className="mt-4 font-display text-3xl">Esta página saiu da proporção.</h1>
        <p className="mx-auto mt-3 max-w-[40ch] text-grafite">O endereço não existe ou mudou. Volte para o início para conhecer o trabalho do Reinaldo.</p>
        <Link href="/" className="btn btn-tinta mt-8">Ir para o início</Link>
      </div>
    </main>
  );
}
