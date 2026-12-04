import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Geist } from "next/font/google";
import "./globals.css";
import { SITE_URL, pessoa } from "@/content/site";
import { RolagemSuave } from "@/components/RolagemSuave";
import { Medicao } from "@/components/Medicao";

const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--fonte-bodoni", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--fonte-geist", display: "swap" });

const titulo = `${pessoa.nome} | Visagismo masculino em Curitiba`;
const descricao =
  "Reinaldo Klava, visagista e barbeiro com 10 anos de visagismo masculino. Corte e barba desenhados a partir do seu rosto, na Barbearia Clube, em Curitiba.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: titulo, template: `%s | ${pessoa.nome}` },
  description: descricao,
  applicationName: pessoa.nome,
  authors: [{ name: pessoa.nome }],
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: "/",
    siteName: pessoa.nome,
    title: titulo,
    description: descricao,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Reinaldo Klava, visagismo masculino em Curitiba" }],
  },
  twitter: { card: "summary_large_image", title: titulo, description: descricao, images: ["/og-image.jpg"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  verification: process.env.NEXT_PUBLIC_GSC ? { google: process.env.NEXT_PUBLIC_GSC } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#e4e6e3",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bodoni.variable} ${geist.variable}`}>
      <head>
        {/* Esconde o que será revelado pela animação de abertura (só quando há animação). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('js-anima');setTimeout(function(){d.classList.remove('js-anima')},4500)}}catch(e){}",
          }}
        />
      </head>
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-tinta focus:px-4 focus:py-3 focus:text-papel">
          Pular para o conteúdo
        </a>
        <RolagemSuave />
        {children}
        <Medicao />
      </body>
    </html>
  );
}
