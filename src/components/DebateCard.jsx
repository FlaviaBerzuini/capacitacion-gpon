import { CheckCircle2, Eye, EyeOff, MessageSquareWarning } from 'lucide-react';

export default function DebateCard({ pregunta, respuesta, revelada, onToggle }) {
  return (
    <section
      aria-label="Pausa y Debate"
      className={`rounded-2xl border transition-all duration-300 ${
        revelada
          ? 'border-emerald-500/45 bg-gradient-to-br from-[#111827] via-[#111827] to-emerald-950/25 shadow-[0_0_30px_rgba(16,185,129,0.1)]'
          : 'border-amber-500/40 bg-gradient-to-br from-[#111827] via-[#111827] to-amber-950/15 shadow-[0_0_24px_rgba(245,158,11,0.08)]'
      } p-5 sm:p-7`}
    >
      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/12 px-3 py-1">
          <MessageSquareWarning className="h-4 w-4 text-amber-400" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
            Pausa y Debate en Vivo
          </span>
        </div>

        <button
          type="button"
          onClick={onToggle}
          className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-bold transition-all cursor-pointer ${
            revelada
              ? 'border-[#374151] bg-[#0B0F19] text-slate-300 hover:border-slate-500 hover:text-white'
              : 'border-emerald-400/70 bg-emerald-500 text-[#0B0F19] shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:bg-emerald-400'
          }`}
        >
          {revelada ? (
            <>
              <EyeOff className="h-4 w-4" />
              <span>Ocultar punto clave</span>
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" />
              <span>Revelar punto clave</span>
            </>
          )}
          <kbd
            className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-bold ${
              revelada
                ? 'border border-slate-700 bg-[#111827] text-slate-400'
                : 'bg-[#0B0F19]/20 text-[#0B0F19]'
            }`}
          >
            R
          </kbd>
        </button>
      </div>

      {/* Large Projector-Readable Trigger Question */}
      <p className="mt-5 text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl lg:text-[27px] lg:leading-snug">
        “{pregunta}”
      </p>

      {/* Revealed Technical Key Point */}
      {revelada && (
        <div className="mt-6 rounded-xl border border-emerald-500/45 bg-[#0B0F19]/90 p-4 sm:p-5 animate-reveal">
          <div className="mb-2 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Punto Clave Técnico
          </div>
          <p className="text-base font-medium leading-relaxed text-emerald-50 sm:text-lg lg:text-xl">
            {respuesta}
          </p>
        </div>
      )}
    </section>
  );
}
