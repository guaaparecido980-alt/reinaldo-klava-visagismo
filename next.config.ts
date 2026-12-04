import type { NextConfig } from "next";

/**
 * Exportação estática: o build gera HTML/CSS/JS em out/ e roda em qualquer
 * hospedagem (Vercel, GitHub Pages, Netlify). As imagens já saem otimizadas
 * de scripts/imagens.mjs (AVIF + WebP em várias larguras), por isso o
 * otimizador do next/image fica desligado.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
