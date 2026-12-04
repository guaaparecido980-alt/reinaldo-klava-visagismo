import { SITE_URL, pessoa, clube, servicos, perguntas } from "@/content/site";

/**
 * Dados estruturados (JSON-LD). Só descrevem o que está visível na página:
 * a pessoa, onde atende, os dois atendimentos com valor e as perguntas frequentes.
 * Sem avaliações: não há avaliações próprias publicadas no site.
 */
export function DadosEstruturados() {
  const e = clube.endereco;
  const barbearia = {
    "@type": "BarberShop",
    "@id": `${clube.site}/#barbearia`,
    name: clube.nome,
    url: clube.site,
    telephone: clube.telefone,
    address: { "@type": "PostalAddress", streetAddress: e.rua, addressLocality: e.cidade, addressRegion: e.uf, addressCountry: "BR" },
    geo: { "@type": "GeoCoordinates", latitude: clube.geo.lat, longitude: clube.geo.lng },
    openingHoursSpecification: clube.horarios.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.schema, opens: h.abre, closes: h.fecha })),
    sameAs: [clube.instagram],
  };
  const pessoaLd = {
    "@type": "Person",
    "@id": `${SITE_URL}/#reinaldo`,
    name: pessoa.nome,
    jobTitle: pessoa.funcao,
    description: `Visagista e barbeiro em Curitiba, com ${pessoa.anosVisagismo} anos de visagismo masculino.`,
    url: SITE_URL,
    image: `${SITE_URL}/img/reinaldo-900.webp`,
    knowsAbout: ["Visagismo masculino", "Corte masculino", "Design de barba", "Consultoria de imagem masculina"],
    worksFor: { "@id": `${clube.site}/#barbearia` },
    workLocation: { "@id": `${clube.site}/#barbearia` },
    ...(pessoa.instagram ? { sameAs: [pessoa.instagram] } : {}),
  };
  const grafo = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL, name: pessoa.nome, inLanguage: "pt-BR", about: { "@id": `${SITE_URL}/#reinaldo` } },
      { "@type": "ProfilePage", "@id": `${SITE_URL}/#pagina`, url: SITE_URL, mainEntity: { "@id": `${SITE_URL}/#reinaldo` }, inLanguage: "pt-BR" },
      pessoaLd,
      barbearia,
      ...servicos.map((s) => ({
        "@type": "Service",
        name: s.nome.charAt(0).toUpperCase() + s.nome.slice(1),
        serviceType: "Visagismo masculino",
        description: s.resumo,
        provider: { "@id": `${SITE_URL}/#reinaldo` },
        areaServed: { "@type": "City", name: "Curitiba" },
        offers: { "@type": "Offer", price: s.valor, priceCurrency: "BRL", availability: "https://schema.org/InStock", url: `${SITE_URL}/#servicos` },
      })),
      {
        "@type": "FAQPage",
        mainEntity: perguntas.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(grafo).replace(/</g, "\\u003c") }} />;
}
