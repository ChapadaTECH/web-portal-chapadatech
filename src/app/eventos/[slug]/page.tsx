import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, Container, PageHero, Section } from "@/components/ui";
import { tiposEvento } from "@/config/site";
import { getEvento, getEventos } from "@/lib/content";
import { formatEventoData } from "@/lib/format";

export const dynamicParams = false;

// Com output: "export", a rota precisa gerar ao menos uma página. Eventos são raros e a lista pode
// ficar vazia: nesse caso geramos uma sentinela que responde 404 (getEvento não a encontra).
export function generateStaticParams() {
  const params = getEventos().map((e) => ({ slug: e.slug }));
  return params.length ? params : [{ slug: "_sem-eventos" }];
}

export async function generateMetadata(props: PageProps<"/eventos/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const e = getEvento(slug);
  if (!e) return {};
  return {
    title: e.titulo,
    description: e.resumo,
    ...(e.capa && { openGraph: { title: e.titulo, description: e.resumo, images: [e.capa] } }),
  };
}

export default async function EventoPage(props: PageProps<"/eventos/[slug]">) {
  const { slug } = await props.params;
  const e = getEvento(slug);
  if (!e) notFound();

  return (
    <>
      <PageHero eyebrow={tiposEvento[e.tipo]} title={e.titulo} description={e.resumo}>
        <Link href="/" className="mt-6 inline-block text-sm text-paper/60 hover:text-paper">
          ← Início
        </Link>
        <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 text-sm">
          <div>
            <dt className="text-sm text-paper/50">Data</dt>
            <dd className="mt-1 font-medium">
              <time dateTime={e.dataPrevista ? e.data.toISOString().slice(0, 7) : e.data.toISOString().slice(0, 10)}>{formatEventoData(e)}</time>
            </dd>
          </div>
          {e.horario && (
            <div>
              <dt className="text-sm text-paper/50">Horário</dt>
              <dd className="mt-1 font-medium">{e.horario}</dd>
            </div>
          )}
          <div>
            <dt className="text-sm text-paper/50">Local</dt>
            <dd className="mt-1 font-medium">{e.local}</dd>
          </div>
        </dl>
        {e.inscricao && (
          <div className="mt-10">
            <Button href={e.inscricao} external>
              Fazer inscrição
            </Button>
          </div>
        )}
      </PageHero>
      <Section>
        <Container className={e.capa ? "grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start" : ""}>
          <div className="prose max-w-3xl" dangerouslySetInnerHTML={{ __html: e.html }} />
          {e.capa && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={e.capa}
              alt={`Cartaz: ${e.titulo}`}
              loading="lazy"
              className="w-full max-w-sm rounded-2xl border border-line shadow-xl shadow-ink/10 lg:sticky lg:top-28"
            />
          )}
        </Container>
      </Section>
    </>
  );
}
