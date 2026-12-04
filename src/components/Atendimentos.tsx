import { servicos, linkWhats, clube } from "@/content/site";

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

/** Os dois atendimentos de visagismo, com hierarquia diferente: o completo ganha o fundo escuro. */
export function Atendimentos() {
  const [corte, premium] = servicos;
  return (
    <section id="servicos" className="py-24 lg:py-36" aria-labelledby="titulo-servicos">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="titulo-servicos" className="titulo max-w-[13ch] lg:col-span-7">Dois jeitos de começar</h2>
          <p className="max-w-[44ch] text-grafite lg:col-span-5">
            Os dois partem da análise do seu rosto. A diferença está na profundidade: um concentra a leitura no corte, o outro trata a imagem inteira.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-12 lg:gap-6">
          <article className="flex flex-col bg-papel-2 p-7 sm:p-10 lg:col-span-5 lg:mt-24" aria-labelledby="s-corte">
            <h3 id="s-corte" className="font-display text-[clamp(2.2rem,1.6rem+2vw,3.2rem)] leading-none">{corte.nome}</h3>
            <p className="mt-5 max-w-[40ch] text-grafite">{corte.resumo}</p>
            <ul className="mt-7 space-y-2.5">
              {corte.inclui.map((i) => (
                <li key={i} className="flex gap-3"><span className="mt-[0.7em] h-px w-4 shrink-0 bg-cobalto" aria-hidden="true" />{i}</li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <p className="font-display text-[2.6rem] leading-none">{brl(corte.valor)}</p>
              <a href={linkWhats(corte.mensagem)} target="_blank" rel="noopener noreferrer" data-evento="whatsapp_click" data-local="servico-corte" className="btn btn-tinta mt-6 w-full sm:w-auto">
                Agendar corte visagismo
              </a>
            </div>
          </article>

          <article className="relative flex flex-col overflow-hidden bg-tinta p-7 text-papel sm:p-10 lg:col-span-7" aria-labelledby="s-premium">
            <svg className="pointer-events-none absolute -right-16 -top-10 h-[120%] w-auto opacity-30" viewBox="0 0 300 400" aria-hidden="true">
              <ellipse cx="150" cy="200" rx="104" ry="160" className="medida-fina medida-traco" style={{ stroke: "var(--color-cobalto-claro)" }} />
              <line x1="150" y1="0" x2="150" y2="400" className="medida-fina" style={{ stroke: "var(--color-cobalto-claro)" }} />
              <line x1="0" y1="140" x2="300" y2="140" className="medida-fina" style={{ stroke: "var(--color-cobalto-claro)" }} />
              <line x1="0" y1="250" x2="300" y2="250" className="medida-fina" style={{ stroke: "var(--color-cobalto-claro)" }} />
            </svg>
            <p className="relative text-[0.95rem] text-cobalto-claro">Consultoria completa</p>
            <h3 id="s-premium" className="relative mt-3 font-display text-[clamp(2.6rem,1.8rem+3vw,4.4rem)] leading-[0.95]">{premium.nome}</h3>
            <p className="relative mt-5 max-w-[46ch] text-papel/80">{premium.resumo}</p>
            <ul className="relative mt-8 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {premium.inclui.map((i) => (
                <li key={i} className="flex gap-3"><span className="mt-[0.7em] h-px w-4 shrink-0 bg-cobalto-claro" aria-hidden="true" />{i}</li>
              ))}
            </ul>
            <div className="relative mt-auto flex flex-wrap items-end justify-between gap-6 pt-12">
              <p className="font-display text-[3.2rem] leading-none">{brl(premium.valor)}</p>
              <a href={linkWhats(premium.mensagem)} target="_blank" rel="noopener noreferrer" data-evento="whatsapp_click" data-local="servico-premium" className="btn btn-papel w-full sm:w-auto">
                Agendar a consultoria
              </a>
            </div>
          </article>
        </div>
        <p className="nota mt-6">Valores praticados na {clube.nome}, onde o Reinaldo atende. Confirme disponibilidade e valores no agendamento.</p>
      </div>
    </section>
  );
}
