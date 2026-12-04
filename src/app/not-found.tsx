import Link from "next/link";
import { ReportarLink, TerminalErro } from "@/components/caminho-perdido";
import { AccentBar, Button, Container, Eyebrow, NightBackdrop } from "@/components/ui";
import { contactHref } from "@/config/site";
import { splitEventos } from "@/lib/content";
import { formatEventoData } from "@/lib/format";

/**
 * Serra em circuito com uma trilha rompida: o símbolo da marca "sem conexão".
 * A ligação entre o vale e o 2º pico some (fica só um tracejado) e a ponta solta pisca (desligado com prefers-reduced-motion).
 */
function SerraDesconectada() {
  return (
    <svg viewBox="0 0 120 104" className="h-auto w-full max-w-[13rem] sm:max-w-[18rem] lg:max-w-[22rem]" role="img" aria-label="Símbolo da ChapadaTECH com a trilha rompida">
      <defs>
        <mask id="nos-404" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120">
          <rect width="120" height="120" fill="#fff" />
          <circle cx="34" cy="54" r="3.5" fill="#000" />
          <circle cx="62" cy="40" r="3.5" fill="#000" />
        </mask>
      </defs>
      <circle cx="92" cy="30" r="7.5" fill="none" stroke="var(--color-gold)" strokeWidth="3" strokeOpacity=".7" />
      <g mask="url(#nos-404)" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round">
        {/* encosta esquerda até o 1º pico e o vale */}
        <path d="M10 92L34 54L46 66" strokeWidth="7" />
        {/* a ligação vale → 2º pico que deveria existir: só o fantasma tracejado */}
        <path d="M51 58L57 48" strokeWidth="4" strokeOpacity=".3" strokeDasharray="1 7" />
        {/* 2º pico em diante, sem ligação com o vale */}
        <path d="M62 40L76 40L90 62L110 92M10 92H110" strokeWidth="7" />
        <path d="M46 66V80H58M76 40V24" strokeWidth="4" />
      </g>
      <circle cx="34" cy="54" r="5.5" fill="none" stroke="#fff" strokeWidth="4" />
      <circle cx="62" cy="40" r="5.5" fill="none" stroke="#fff" strokeWidth="4" />
      <circle cx="58" cy="80" r="4.5" fill="var(--color-gold)" />
      <circle cx="76" cy="22" r="4.5" fill="var(--color-gold)" />
      {/* ponta solta piscando no ponto da ruptura */}
      <circle cx="46" cy="66" r="4.5" fill="var(--color-gold)" className="motion-safe:animate-pulse" />
    </svg>
  );
}

export default function NotFound() {
  // Próximo evento com página de inscrição; sem link definido, o atalho vira "Participar"
  const proximo = splitEventos().proximos.find((e) => e.link);

  const caminhos: { href: string; titulo: string; desc: string; externo?: boolean }[] = [
    { href: "/", titulo: "Início", desc: "A comunidade, o curso e quem faz parte." },
    { href: "/projetos/", titulo: "Projetos", desc: "O que os estudantes já construíram." },
    proximo?.link
      ? { href: proximo.link, titulo: proximo.titulo, desc: `Próximo evento · ${formatEventoData(proximo)}`, externo: true }
      : { href: "/#participar", titulo: "Participar", desc: "Como entrar na comunidade." },
    { href: contactHref, titulo: "Contato", desc: "Fale com os professores." },
  ];

  return (
    <section className="relative overflow-hidden bg-night text-paper">
      <NightBackdrop />
      <Container className="relative grid min-h-[100svh] items-center gap-14 pb-20 pt-32 sm:pt-40 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
        <div>
          <Eyebrow dark>Erro 404</Eyebrow>
          <h1 className="mt-6 font-display text-4xl font-bold tracking-[-0.035em] text-balance sm:text-5xl lg:text-6xl">
            Essa trilha perdeu a conexão.
          </h1>
          <div className="mt-7">
            <AccentBar />
          </div>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/70 text-pretty">
            A página que você procura não existe ou mudou de endereço. Acontece até no melhor repositório.
          </p>

          <div className="mt-8 max-w-xl">
            <TerminalErro />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/">Voltar ao início</Button>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <SerraDesconectada />
        </div>

        <nav aria-label="Caminhos sugeridos" className="lg:col-span-2">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {caminhos.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  {...(c.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full flex-col rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 transition-colors hover:bg-white/[0.08] hover:ring-gold/50"
                >
                  <span className="flex items-center justify-between gap-3 font-display font-semibold text-paper">
                    {c.titulo}
                    <span aria-hidden className="text-gold transition-transform group-hover:translate-x-1">
                      {c.externo ? "↗" : "→"}
                    </span>
                  </span>
                  <span className="mt-1.5 text-sm text-paper/60">{c.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-paper/50">
            Chegou aqui por um link do próprio site? <ReportarLink /> para a gente corrigir.
          </p>
        </nav>
      </Container>
    </section>
  );
}
