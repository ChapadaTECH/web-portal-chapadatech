// Datas do conteúdo são "só data" (ex.: 2026-12-12) e o parser as lê como meia-noite UTC.
// Formatar em UTC evita exibir o dia anterior em fusos negativos (Bahia = UTC−3).
const tz = "UTC";

export const formatDate = (d: Date) =>
  new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric", timeZone: tz }).format(d);

export const formatMesAno = (d: Date) =>
  new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: tz }).format(d);

type DataEvento = { data: Date; dataFim?: Date; dataPrevista?: boolean };

const dia = (d: Date) => new Intl.DateTimeFormat("pt-BR", { day: "2-digit", timeZone: tz }).format(d);
const mesmoDia = (a: Date, b: Date) => a.toISOString().slice(0, 10) === b.toISOString().slice(0, 10);
/** Há um intervalo de dias de verdade (dataFim diferente de data)? */
export const isMultiDia = (e: DataEvento) => !e.dataPrevista && !!e.dataFim && !mesmoDia(e.data, e.dataFim);

/**
 * Data do evento por extenso: "15 de dezembro de 2026", "15 e 16 de dezembro de 2026",
 * "15 a 18 de dezembro de 2026" ou "previsto para <mês> de <ano>".
 */
export const formatEventoData = (e: DataEvento) => {
  if (e.dataPrevista) return `Previsto para ${formatMesAno(e.data)}`;
  if (!isMultiDia(e)) return formatDate(e.data);
  const fim = e.dataFim!;
  const mesmoMes = e.data.getUTCMonth() === fim.getUTCMonth() && e.data.getUTCFullYear() === fim.getUTCFullYear();
  if (!mesmoMes) return `${formatDate(e.data)} a ${formatDate(fim)}`;
  const seguidos = fim.getUTCDate() - e.data.getUTCDate() === 1;
  return `${dia(e.data)} ${seguidos ? "e" : "a"} ${formatDate(fim)}`;
};

/** Selo de data: dia (ou "15–16") + mês, ou mês + ano quando a data é prevista. */
export const formatEventoSelo = (e: DataEvento) => {
  const mes = new Intl.DateTimeFormat("pt-BR", { month: "short", timeZone: tz }).format(e.data).replace(".", "");
  if (e.dataPrevista) return { topo: mes, base: String(e.data.getUTCFullYear()) };
  return { topo: isMultiDia(e) ? `${dia(e.data)}–${dia(e.dataFim!)}` : dia(e.data), base: mes };
};

export const formatDay = (d: Date) => ({
  day: new Intl.DateTimeFormat("pt-BR", { day: "2-digit", timeZone: tz }).format(d),
  month: new Intl.DateTimeFormat("pt-BR", { month: "short", timeZone: tz }).format(d).replace(".", ""),
});

export const initials = (name: string) =>
  name
    // Remove títulos em sequência (ex.: "Prof. MSc. Welber" → "Welber")
    .replace(/^((Prof|Profa|Dr|Dra|Me|Ma|MSc|Msc|PhD|Esp)\.?\s+)+/gi, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
