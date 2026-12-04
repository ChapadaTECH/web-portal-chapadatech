import Link from "next/link";
import { Avatar, Container, SectionHeader, Tag } from "@/components/ui";
import { site } from "@/config/site";
import { projetosDoAluno, type Entry } from "@/lib/content";
import { initials } from "@/lib/format";
import type { Aluno, Professor } from "@/lib/schemas";

/*
 * Comunidade = quem orienta (professores) + quem constrói (alunos).
 * Perfis de alunos são opt-in: cada estudante cria o próprio arquivo em content/alunos/ via Pull Request.
 */

const guiaPerfil = `${site.repo}/blob/main/CONTRIBUTING.md#criar-seu-perfil-de-aluno`;

function Redes({
  github,
  linkedin,
  portfolio,
  nome,
}: {
  github?: string;
  linkedin?: string;
  portfolio?: string;
  nome: string;
}) {
  const links = [
    { href: github, label: "GitHub" },
    { href: linkedin, label: "LinkedIn" },
    { href: portfolio, label: "Portfólio" },
  ].filter((l): l is { href: string; label: string } => !!l.href);
  if (!links.length) return null;
  return (
    <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${l.label} de ${nome}`}
          className="font-medium text-ink/70 underline decoration-gold decoration-2 underline-offset-4 hover:text-ink"
        >
          {l.label}
        </a>
      ))}
    </p>
  );
}

function CardProfessor({ p }: { p: Entry<Professor> }) {
  const link = p.linkedin ?? p.lattes ?? p.github;
  return (
    <article className="rounded-3xl bg-white p-6 ring-1 ring-line">
      <div className="flex items-center gap-4">
        <Avatar src={p.foto} name={p.nome} initials={initials(p.nome)} />
        <div className="min-w-0">
          <h4 className="font-display text-lg font-semibold leading-snug">
            {link ? (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-600"
              >
                {p.nome}
              </a>
            ) : (
              p.nome
            )}
          </h4>
          <p className="text-sm text-mute">{p.titulacao}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.areas.map((a) => (
          <Tag key={a}>{a}</Tag>
        ))}
      </div>
    </article>
  );
}

function CardAluno({ a }: { a: Entry<Aluno> }) {
  const projetos = projetosDoAluno(a);
  return (
    <article className="flex h-full flex-col rounded-3xl bg-white p-5 ring-1 ring-line">
      <div className="flex items-center gap-3.5">
        <Avatar
          src={a.foto}
          name={a.nome}
          initials={initials(a.nome)}
          size="sm"
        />
        <div className="min-w-0">
          <h4 className="font-display font-semibold leading-snug">{a.nome}</h4>
          {a.ingresso && (
            <p className="text-sm text-mute">ADS desde {a.ingresso}</p>
          )}
        </div>
      </div>
      {a.interesses.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {a.interesses.map((i) => (
            <Tag key={i}>{i}</Tag>
          ))}
        </div>
      )}
      {projetos.length > 0 && (
        <p className="mt-3 text-sm text-mute">
          {projetos.length === 1 ? "Projeto: " : "Projetos: "}
          {projetos.map((p, i) => (
            <span key={p.slug}>
              {i > 0 && ", "}
              <Link
                href={`/projetos/${p.slug}/`}
                className="font-medium text-ink hover:text-indigo-600"
              >
                {p.titulo}
              </Link>
            </span>
          ))}
        </p>
      )}
      <Redes
        github={a.github}
        linkedin={a.linkedin}
        portfolio={a.portfolio}
        nome={a.nome}
      />
    </article>
  );
}

/** Convite permanente no fim da lista: o próprio perfil é o primeiro PR de muita gente. */
function CardConvite({ vazio }: { vazio: boolean }) {
  return (
    <a
      href={guiaPerfil}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col justify-between rounded-3xl border-2 border-dashed border-line p-5 transition-colors hover:border-gold hover:bg-white"
    >
      <div>
        <p className="font-display font-semibold">
          {vazio ? "Seja o primeiro perfil aqui" : "Seu perfil aqui"}
        </p>
        <p className="mt-2 text-sm text-mute">
          Estuda ADS na {site.institution.name}? Crie seu arquivo em{" "}
          <code className="rounded bg-ink/5 px-1 py-0.5 font-mono text-[0.8em]">
            content/alunos/
          </code>{" "}
          e abra um Pull Request.
        </p>
      </div>
      <p className="mt-4 text-sm font-semibold text-ink">
        Como criar meu perfil{" "}
        <span
          aria-hidden
          className="inline-block transition-transform group-hover:translate-x-1"
        >
          →
        </span>
      </p>
    </a>
  );
}

export function Comunidade({
  professores,
  alunos,
}: {
  professores: Entry<Professor>[];
  alunos: Entry<Aluno>[];
}) {
  return (
    <section id="comunidade" className="py-24 sm:py-32">
      {/* Âncora antiga mantida para links já compartilhados */}
      <span id="professores" className="block scroll-mt-20" aria-hidden />
      <Container>
        <SectionHeader
          eyebrow="Comunidade"
          title="Quem faz a ChapadaTECH."
          description={`Professores que orientam e estudantes de ADS da ${site.institution.name} que constroem os projetos, aprendendo com as práticas do mercado.`}
        />

        {/* Professores numa coluna à esquerda, alunos ocupando o resto: equilibrado com poucos ou muitos perfis */}
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10">
          {professores.length > 0 && (
            <div>
              <h3 className="font-display text-xl font-semibold">
                Professores
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {professores.map((p) => (
                  <CardProfessor key={p.slug} p={p} />
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="font-display text-xl font-semibold">Alunos</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {alunos.map((a) => (
                <CardAluno key={a.slug} a={a} />
              ))}
              <CardConvite vazio={alunos.length === 0} />
            </div>
            <p className="mt-6 text-sm text-mute">
              Os perfis são criados pelos próprios alunos. Quer alterar ou
              remover o seu? Edite o arquivo ou fale com a gente pelo{" "}
              <Link
                href="/#contato"
                className="underline decoration-gold underline-offset-4 hover:text-ink"
              >
                contato
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
