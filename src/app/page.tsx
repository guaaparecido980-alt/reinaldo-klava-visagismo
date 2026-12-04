import { Cabecalho } from "@/components/Cabecalho";
import { Abertura } from "@/components/Abertura";
import { Conceito } from "@/components/Conceito";
import { FormatosRosto } from "@/components/FormatosRosto";
import { Atendimentos } from "@/components/Atendimentos";
import { Processo } from "@/components/Processo";
import { Portfolio } from "@/components/Portfolio";
import { Sobre } from "@/components/Sobre";
import { BarbeariaClube } from "@/components/BarbeariaClube";
import { Perguntas } from "@/components/Perguntas";
import { Fechamento } from "@/components/Fechamento";
import { AgendarFlutuante } from "@/components/AgendarFlutuante";
import { DadosEstruturados } from "@/components/DadosEstruturados";

export default function Inicio() {
  return (
    <>
      <DadosEstruturados />
      <Cabecalho />
      <main id="conteudo">
        <Abertura />
        <Conceito />
        <FormatosRosto />
        <Atendimentos />
        <Processo />
        <Portfolio />
        <Sobre />
        <BarbeariaClube />
        <Perguntas />
      </main>
      <Fechamento />
      <AgendarFlutuante />
    </>
  );
}
