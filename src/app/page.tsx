import { Contato } from "@/components/home/contato";
import { Agenda } from "@/components/home/agenda";
import { Curso } from "@/components/home/curso";
import { Hero } from "@/components/home/hero";
import { Participar } from "@/components/home/participar";
import { Comunidade } from "@/components/home/comunidade";
import { Projetos } from "@/components/home/projetos";
import { getAlunos, getProfessores, getProjetos, splitEventos } from "@/lib/content";

/*
 * Landing (formato híbrido): todas as seções institucionais vivem aqui como âncoras.
 * Só projetos e eventos têm páginas próprias (URLs compartilháveis / portfólio).
 */
export default function Home() {
  const projetos = getProjetos();
  const { proximos } = splitEventos();
  return (
    <>
      <Hero projeto={projetos[0]} />
      <Projetos projetos={projetos.slice(0, 3)} />
      <Agenda proximos={proximos} />
      <Curso />
      <Comunidade professores={getProfessores()} alunos={getAlunos()} />
      <Participar proximo={proximos[0]} />
      <Contato />
    </>
  );
}
