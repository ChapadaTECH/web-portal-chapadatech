"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";

/**
 * Partes da 404 que dependem do endereço digitado. Com `output: "export"` a 404 é um HTML estático
 * servido para qualquer rota inexistente, então o caminho só é conhecido no navegador.
 */
function useCaminho() {
  const [caminho, setCaminho] = useState("/esta-pagina");
  useEffect(() => {
    // Lido uma vez após a hidratação: o HTML estático não conhece a rota que o servidor recebeu.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCaminho(decodeURIComponent(window.location.pathname));
  }, []);
  return caminho;
}

export function TerminalErro() {
  const caminho = useCaminho();
  return (
    <div className="overflow-hidden rounded-2xl bg-black/40 font-mono text-[13px] leading-relaxed ring-1 ring-white/10 backdrop-blur sm:text-sm">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
      </div>
      <div className="space-y-1.5 px-5 py-4 [overflow-wrap:anywhere]">
        <p>
          <span className="text-gold">$</span> <span className="text-paper">git checkout {caminho}</span>
        </p>
        <p className="text-rose-300">
          error: pathspec &apos;{caminho}&apos; did not match any file(s) known to git
        </p>
        <p className="text-paper/50">hint: tente um dos caminhos abaixo</p>
      </div>
    </div>
  );
}

export function ReportarLink() {
  const caminho = useCaminho();
  const href = `${site.repo}/issues/new?title=${encodeURIComponent(`Link quebrado: ${caminho}`)}&body=${encodeURIComponent(
    `A página ${caminho} retornou 404.\n\nOnde encontrei o link: `,
  )}`;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-gold underline-offset-4 hover:text-paper">
      avise a gente no GitHub
    </a>
  );
}
