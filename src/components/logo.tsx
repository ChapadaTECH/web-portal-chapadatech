import { useId } from "react";

/**
 * Marca ChapadaTECH (manual completo: jacobina-tech/brand/README.md)
 * - Símbolo "Serra em circuito": o perfil da serra desenhado como trilha de circuito,
 *   nós vazados nos picos e o sol do sertão (ouro de Jacobina).
 * - Logotipo: "Chapada" em Saira Bold + "TECH" em Saira Regular, juntos.
 * O favicon (src/app/icon.svg) usa a versão reduzida do símbolo; mantenha os dois em sincronia.
 */
export function LogoMark({ className = "h-8 w-auto", tone = "light" }: { className?: string; tone?: "light" | "brand" }) {
  // Id único: o símbolo aparece mais de uma vez por página (header, hero, rodapé).
  const mask = `nos-${useId()}`;
  // "light" = traço branco (fundos escuros); "brand" = traço azul Céu (fundos claros)
  const stroke = tone === "light" ? "#ffffff" : "var(--color-ceu)";
  return (
    <svg viewBox="4 14 112 84" className={className} aria-hidden>
      <defs>
        <mask id={mask} maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120">
          <rect width="120" height="120" fill="#fff" />
          <circle cx="34" cy="54" r="3.5" fill="#000" />
          <circle cx="62" cy="40" r="3.5" fill="#000" />
        </mask>
      </defs>
      <circle cx="92" cy="30" r="9" fill="var(--color-gold)" />
      <g mask={`url(#${mask})`} fill="none" stroke={stroke} strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 92L34 54L46 66L62 40L76 40L90 62L110 92M10 92H110" strokeWidth="7" />
        <path d="M46 66V80H58M76 40V24" strokeWidth="4" />
      </g>
      <circle cx="34" cy="54" r="5.5" fill="none" stroke={stroke} strokeWidth="4" />
      <circle cx="62" cy="40" r="5.5" fill="none" stroke={stroke} strokeWidth="4" />
      <circle cx="58" cy="80" r="4.5" fill="var(--color-gold)" />
      <circle cx="76" cy="22" r="4.5" fill="var(--color-gold)" />
    </svg>
  );
}

export function Wordmark({ dark = true, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <span className={`font-brand leading-none tracking-[-0.01em] ${className}`}>
      <span className={`font-bold ${dark ? "text-paper" : "text-noite"}`}>Chapada</span>
      <span className={`font-normal ${dark ? "text-paper" : "text-ceu"}`}>TECH</span>
    </span>
  );
}

export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark tone={dark ? "light" : "brand"} />
      <Wordmark dark={dark} className="text-[1.45rem]" />
    </span>
  );
}
