import { BookOpen, ChevronDown, ChevronUp, Terminal } from 'lucide-react';

export default function InstructorNotes({ guion, comandosReferencia, abierto, onToggle }) {
  return (
    <div className="rounded-xl border border-[#1F2937] bg-[#111827]/70">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={abierto}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
      >
        <span className="inline-flex items-center gap-2 font-mono">
          <BookOpen className="h-3.5 w-3.5 text-cyan-400" />
          {abierto ? 'Ocultar guion de apoyo (Notas del instructor)' : 'Ver guion de apoyo (Notas del instructor)'}
        </span>
        {abierto ? <ChevronUp className="h-4 w-4 text-slate-400" /> : <ChevronDown className="h-4 w-4 text-slate-400" />}
      </button>

      {abierto && (
        <div className="border-t border-[#1F2937] bg-[#0B0F19]/80 px-4 py-4 sm:px-5 animate-reveal">
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-7">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                Guion de dictado — Laureano Hernández
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-slate-300">
                {guion.map((linea, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                    <span>{linea}</span>
                  </li>
                ))}
              </ul>
            </div>

            {comandosReferencia && comandosReferencia.length > 0 && (
              <div className="lg:col-span-5">
                <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  <Terminal className="h-3.5 w-3.5" />
                  Referencia CLI / Estándares
                </div>
                <div className="space-y-2 rounded-lg border border-[#1F2937] bg-[#070A12] p-3 font-mono text-xs text-emerald-300">
                  {comandosReferencia.map((cmd, idx) => (
                    <div key={idx} className="break-all leading-relaxed">
                      <span className="select-none text-slate-500">$ </span>
                      {cmd}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
