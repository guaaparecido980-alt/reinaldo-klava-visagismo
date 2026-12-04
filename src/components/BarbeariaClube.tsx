import { clube, linkWhats } from "@/content/site";

/** Onde o Reinaldo atende. Apresenta a casa sem transformar o site no site da barbearia. */
export function BarbeariaClube() {
  const e = clube.endereco;
  return (
    <section id="onde" className="py-24 lg:py-36" aria-labelledby="titulo-onde">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 id="titulo-onde" className="titulo max-w-[13ch]">Atendimento na {clube.nome}</h2>
          <p className="mt-6 max-w-[46ch] text-grafite lg:text-lg">
            O Reinaldo atende na {clube.nome}, no Mercês. O agendamento pode ser feito pelo WhatsApp do Reinaldo ou pela agenda on-line da barbearia.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={linkWhats()} target="_blank" rel="noopener noreferrer" data-evento="whatsapp_click" data-local="onde" className="btn btn-tinta">Agendar pelo WhatsApp</a>
            <a href={clube.agendaOnline} target="_blank" rel="noopener noreferrer" data-evento="agenda_click" className="btn btn-linha">Agenda on-line</a>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:col-start-8">
          <div>
            <h3 className="text-[0.95rem] font-medium text-grafite">Endereço</h3>
            <address className="mt-3 font-display text-[1.7rem] not-italic leading-tight">
              {e.rua}
              <br />
              {e.bairro}, {e.cidade} – {e.uf}
            </address>
            <a href={clube.mapa} target="_blank" rel="noopener noreferrer" data-evento="mapa_click" className="mt-4 inline-block border-b border-current pb-0.5 text-[0.95rem] font-medium">
              Abrir no mapa
            </a>
          </div>
          <div>
            <h3 className="text-[0.95rem] font-medium text-grafite">Horário da barbearia</h3>
            <dl className="mt-3 space-y-2">
              {clube.horarios.map((h) => (
                <div key={h.dias} className="flex justify-between gap-4 border-b border-tinta/10 pb-2">
                  <dt>{h.dias}</dt>
                  <dd className="tabular-nums text-grafite">{h.abre} às {h.fecha}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4">
              <a href={`tel:${clube.telefone}`} data-evento="telefone_click" className="font-medium tabular-nums">{clube.telefoneTexto}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
