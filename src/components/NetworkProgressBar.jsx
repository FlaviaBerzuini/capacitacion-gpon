import { ChevronRight, Home, Keyboard, Presentation, Radio } from 'lucide-react';
import { CURSO_META, TRAMOS_RED } from '../data/bloques';

export default function NetworkProgressBar({
  vista,
  bloqueActivo,
  onSelectTramo,
  onGoHome,
  onStartPresentation,
}) {
  const tramoActivo = vista === 'presentacion' && bloqueActivo ? bloqueActivo.tramo : null;

  return (
    <header className="sticky top-0 z-40 border-b border-[#1F2937] bg-[#0B0F19]/92 backdrop-blur-md">
      {/* Subtle Authorship & Controls Top Bar */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 border-b border-[#1F2937]/70 px-4 py-2 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="group flex items-center gap-2.5 text-left cursor-pointer"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
            <Radio className="h-4 w-4 led-pulse" />
          </span>
          <div className="leading-tight">
            <span className="block text-xs font-semibold tracking-tight text-slate-200 group-hover:text-cyan-300 transition-colors sm:text-sm">
              {CURSO_META.autoria}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-wider text-slate-500 sm:block">
              NOC Live Presentation · GPON Diagnostics
            </span>
          </div>
        </button>

        <div className="flex items-center gap-2">
          {/* Keyboard hint (desktop) */}
          {vista === 'presentacion' && (
            <div className="hidden items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-2.5 py-1 font-mono text-[11px] text-slate-400 lg:flex">
              <Keyboard className="h-3.5 w-3.5 text-cyan-400" />
              <kbd className="rounded bg-[#0B0F19] px-1.5 py-0.5 text-[10px] text-slate-200 border border-[#374151]">←</kbd>
              <kbd className="rounded bg-[#0B0F19] px-1.5 py-0.5 text-[10px] text-slate-200 border border-[#374151]">→</kbd>
              <span>bloques</span>
              <span className="text-slate-600">·</span>
              <kbd className="rounded bg-[#0B0F19] px-1.5 py-0.5 text-[10px] text-amber-300 border border-[#374151]">R</kbd>
              <span>revelar</span>
            </div>
          )}

          {/* Mode switch buttons */}
          <div className="inline-flex rounded-lg border border-[#1F2937] bg-[#111827] p-0.5">
            <button
              type="button"
              onClick={onGoHome}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                vista === 'landing'
                  ? 'bg-cyan-500/20 text-cyan-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Home className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Portada</span>
            </button>
            <button
              type="button"
              onClick={onStartPresentation}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                vista === 'presentacion'
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Presentation className="h-3.5 w-3.5" />
              <span>Presentación</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky 4-Stage Network Progress Bar */}
      <nav aria-label="Etapas de red GPON" className="mx-auto max-w-7xl px-3 py-2 sm:px-6">
        <ol className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {TRAMOS_RED.map((tramo, index) => {
            const isActive = tramoActivo === tramo.id;
            return (
              <li key={tramo.id} className="relative flex items-center">
                <button
                  type="button"
                  onClick={() => onSelectTramo(tramo.id)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`group flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-all cursor-pointer ${
                    isActive
                      ? 'border-emerald-500/70 bg-emerald-500/12 shadow-[0_0_20px_rgba(16,185,129,0.18)]'
                      : 'border-[#1F2937] bg-[#111827]/80 hover:border-cyan-500/45 hover:bg-[#111827]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all ${
                        isActive
                          ? 'bg-emerald-400 shadow-[0_0_10px_#10B981]'
                          : 'bg-slate-600 group-hover:bg-cyan-400'
                      }`}
                    />
                    <div className="min-w-0">
                      <div
                        className={`truncate font-mono text-xs font-bold ${
                          isActive ? 'text-emerald-300' : 'text-slate-200 group-hover:text-cyan-200'
                        }`}
                      >
                        {tramo.id}. {tramo.nombre}
                      </div>
                      <div className="hidden truncate font-mono text-[10px] text-slate-400 lg:block">
                        {tramo.sublabel}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`hidden shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold sm:inline-block ${
                      isActive
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-[#0B0F19] text-slate-500 group-hover:text-slate-300'
                    }`}
                  >
                    B{tramo.bloques.join(',')}
                  </span>
                </button>

                {index < TRAMOS_RED.length - 1 && (
                  <ChevronRight className="ml-1 hidden h-4 w-4 shrink-0 text-slate-600 md:block" />
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </header>
  );
}
