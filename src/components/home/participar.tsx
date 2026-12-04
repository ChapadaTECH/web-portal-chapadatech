import Link from "next/link";
import { Container, SectionHeader } from "@/components/ui";
import { site } from "@/config/site";
import type { Entry } from "@/lib/content";
import { formatEventoData } from "@/lib/format";
import type { Evento } from "@/lib/schemas";

/*
 * Cada público tem ações concretas, cada uma com destino próprio (guia, issue, inscrição, e-mail com assunto),
 * em vez de um botão genérico que leva todo mundo para o mesmo lugar.
 */

type Acao = { label: string; desc: string; href: string; externo?: boolean };
type Porta = { id: string; quem: string; oque: string; acoes: Acao[] };

const guia = (ancora: string) => `${site.repo}/blob/main/CONTRIBUTING.md#${ancora}`;
const email = (assunto: string, corpo: string) =>
  `mailto:${site.contact.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;

function portas(proximo?: Entry<Evento>): Porta[] {
  return [
    {
      id: "estudante",
      quem: "Estuda tecnologia",
      oque: "Construa portfólio de verdade: código público, revisão de professores e projetos que resolvem problemas da região.",
      acoes: [
        {
          label: "Crie seu perfil",
          desc: "Seu primeiro Pull Request: um arquivo com seu nome.",
          href: guia("criar-seu-perfil-de-aluno"),
          externo: true,
        },
        {
          label: "Publique um projeto",
          desc: "Ganhe uma página com problema, stack e equipe.",
          href: guia("publicar-um-projeto-o-caso-mais-comum"),
          externo: true,
        },
        {
          label: "Pegue uma tarefa",
          desc: "Issues marcadas como good first issue no portal.",
          href: `${site.repo}/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22`,
          externo: true,
        },
        ...(proximo
          ? [
              {
                label: proximo.inscricao ? "Inscreva-se no próximo evento" : "Veja o próximo evento",
                desc: `${proximo.titulo} · ${formatEventoData(proximo)}`,
                href: proximo.inscricao ?? `/eventos/${proximo.slug}/`,
                externo: !!proximo.inscricao,
              },
            ]
          : []),
      ],
    },
    {
      id: "empresa",
      quem: "Tem uma empresa",
      oque: "Encontre talento formado aqui e coloque problemas reais do seu negócio nas mãos de quem está aprendendo.",
      acoes: [
        {
          label: "Divulgue uma vaga",
          desc: "Estágio, emprego ou freela para estudantes de ADS.",
          href: email(
            "Vaga para estudantes de ADS",
            "Empresa:\nTipo (estágio, emprego, freela):\nDescrição e requisitos:\nComo se candidatar:\n",
          ),
        },
        {
          label: "Proponha um desafio",
          desc: "Um problema do seu negócio pode virar projeto de semestre.",
          href: email("Desafio para projeto", "Empresa:\nQual é o problema:\nQuem é afetado por ele:\nContato para dúvidas:\n"),
        },
        {
          label: "Apoie um evento",
          desc: "Espaço, brindes ou patrocínio para os encontros.",
          href: email("Apoio a eventos da ChapadaTECH", "Empresa:\nComo gostaria de apoiar:\n"),
        },
      ],
    },
    {
      id: "profissional",
      quem: "Já trabalha com TI",
      oque: "Compartilhe o que o mercado ensinou e ajude a formar a próxima geração de devs da região.",
      acoes: [
        {
          label: "Dê uma palestra",
          desc: "No ExploreADS ou num Hands On, presencial ou online.",
          href: email("Quero palestrar", "Nome:\nTema da palestra:\nLinkedIn:\n"),
        },
        {
          label: "Seja mentor",
          desc: "Acompanhe um time de projeto durante o semestre.",
          href: email("Quero ser mentor", "Nome:\nÁreas em que posso ajudar:\nDisponibilidade:\nLinkedIn:\n"),
        },
        {
          label: "Revise código",
          desc: "Comente Pull Requests dos estudantes no GitHub.",
          href: `${site.repo}/pulls`,
          externo: true,
        },
      ],
    },
  ];
}

export function Participar({ proximo }: { proximo?: Entry<Evento> }) {
  return (
    <section id="participar" className="border-t border-line bg-white py-24 sm:py-32">
      <Container>
        <SectionHeader
          eyebrow="Participar"
          title="Tem lugar para você aqui."
          description="Escolha por onde começar. Cada caminho leva direto ao próximo passo."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {portas(proximo).map((p) => (
            <article key={p.id} className="flex flex-col rounded-3xl bg-paper p-7 ring-1 ring-line">
              <h3 className="font-display text-xl font-semibold">{p.quem}</h3>
              <p className="mt-3 leading-relaxed text-mute">{p.oque}</p>
              <ul className="mt-6 divide-y divide-line border-t border-line">
                {p.acoes.map((a) => (
                  <li key={a.label}>
                    <Link
                      href={a.href}
                      {...(a.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-start justify-between gap-4 py-4"
                    >
                      <span className="min-w-0">
                        <span className="block font-semibold text-ink underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-gold">
                          {a.label}
                        </span>
                        <span className="mt-0.5 block text-sm text-mute">{a.desc}</span>
                      </span>
                      <span aria-hidden className="mt-0.5 text-gold transition-transform group-hover:translate-x-1">
                        {a.externo ? "↗" : "→"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm text-mute">
          Outro assunto? Escreva para{" "}
          <a href={`mailto:${site.contact.email}`} className="font-medium text-ink underline decoration-gold underline-offset-4">
            {site.contact.email}
          </a>
          .
        </p>
      </Container>
    </section>
  );
}
