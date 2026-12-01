import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function SlideNavFooter({
  slideIndex,
  totalSlides,
  etiquetaActual,
  onPrev,
  onNext,
  isFirst,
  isLast,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1F2937] bg-[#111827]/90 p-4">
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirst}
        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-all ${
          isFirst
            ? 'cursor-not-allowed border-[#1F2937] bg-[#0B0F19]/40 text-slate-600'
            : 'cursor-pointer border-[#374151] bg-[#0B0F19] text-slate-100 hover:border-cyan-500/60 hover:text-cyan-300'
        }`}
      >
        <ChevronLeft className="h-4 w-4" />
        <span>Anterior</span>
        <kbd className="hidden rounded border border-[#374151] bg-[#111827] px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline-block">
          ←
        </kbd>
      </button>

      <div className="text-center font-mono text-xs text-slate-400">
        Vista <strong className="text-white">{slideIndex + 1}</strong> de {totalSlides}
        {etiquetaActual && (
          <>
            <span className="mx-2 text-slate-600">|</span>
            <span className="text-cyan-400">{etiquetaActual}</span>
          </>
        )}
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-all ${
          isLast
            ? 'cursor-not-allowed border-[#1F2937] bg-[#0B0F19]/40 text-slate-600'
            : 'cursor-pointer border-emerald-500/60 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500 hover:text-[#0B0F19]'
        }`}
      >
        <span>Siguiente</span>
        <kbd className="hidden rounded border border-emerald-500/40 bg-[#0B0F19]/50 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300 sm:inline-block">
          →
        </kbd>
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
