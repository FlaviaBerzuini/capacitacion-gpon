import { ChevronRight, Home, Keyboard, Phone, Presentation, QrCode, Radio } from 'lucide-react';
import { CURSO_META, MODULOS_CURSO } from '../data/modulos';

export default function NetworkProgressBar({
  vista,
  moduloActivoId,
  slideActualId,
  onSelectModulo,
  onSelectSlide,
  onGoHome,
  onStartPresentation,
  onOpenPhones,
  onOpenQrForms,
}) {
  const moduloActivo =
    vista === 'presentacion'
      ? MODULOS_CURSO.find((m) => m.id === moduloActivoId) || null
      : null;

  return (
    <header className="sticky top-0 z-40 border-b border-[#1F2937] bg-[#0B0F19]/92 backdrop-blur-md">
      {/* Top Authorship & Mode Bar */}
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
              Infraestructura · Equipamiento · Asignaciones · GPON MA5800
            </span>
          </div>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {vista === 'presentacion' && (
            <div className="hidden items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-2.5 py-1 font-mono text-[11px] text-slate-400 xl:flex">
              <Keyboard className="h-3.5 w-3.5 text-cyan-400" />
              <kbd className="rounded border border-[#374151] bg-[#0B0F19] px-1.5 py-0.5 text-[10px] text-slate-200">
                ←
              </kbd>
              <kbd className="rounded border border-[#374151] bg-[#0B0F19] px-1.5 py-0.5 text-[10px] text-slate-200">
                →
              </kbd>
              <span>avanzar</span>
              <span className="text-slate-600">·</span>
              <kbd className="rounded border border-[#374151] bg-[#0B0F19] px-1.5 py-0.5 text-[10px] text-amber-300">
                R
              </kbd>
              <span>revelar</span>
            </div>
          )}

          {/* Always-accessible QR Forms Tab */}
          <button
            type="button"
            onClick={onOpenQrForms}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/45 bg-emerald-500/12 px-2.5 py-1.5 font-mono text-xs font-bold text-emerald-200 transition-all hover:border-cyan-400 hover:bg-cyan-500/15 hover:text-cyan-200 cursor-pointer"
          >
            <QrCode className="h-3.5 w-3.5 text-emerald-400" />
            <span>Asistencia / Encuesta</span>
          </button>

          {/* Always-accessible Useful Phones Tab */}
          <button
            type="button"
            onClick={onOpenPhones}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/45 bg-cyan-500/12 px-2.5 py-1.5 font-mono text-xs font-bold text-cyan-200 transition-all hover:border-emerald-400 hover:bg-emerald-500/15 hover:text-emerald-200 cursor-pointer"
          >
            <Phone className="h-3.5 w-3.5 text-emerald-400" />
            <span>Teléfonos útiles</span>
          </button>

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

      {/* 6 Clickable Main Modules Bar (5 Modules + 6. Cierre) */}
      <nav aria-label="Módulos del curso" className="mx-auto max-w-7xl px-3 py-2 sm:px-6">
        <ol className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
          {MODULOS_CURSO.map((modulo, index) => {
            const isActive = moduloActivo?.id === modulo.id;
            return (
              <li key={modulo.id} className="flex min-w-0 items-center">
                <button
                  type="button"
                  onClick={() => onSelectModulo(modulo.id)}
                  aria-current={isActive ? 'step' : undefined}
                  className={`group flex w-full min-w-0 items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-all cursor-pointer ${
                    isActive
                      ? 'border-emerald-500/75 bg-emerald-500/12 shadow-[0_0_20px_rgba(16,185,129,0.18)]'
                      : 'border-[#1F2937] bg-[#111827]/85 hover:border-cyan-500/50 hover:bg-[#111827]'
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all ${
                      isActive
                        ? 'bg-emerald-400 shadow-[0_0_10px_#10B981]'
                        : 'bg-slate-600 group-hover:bg-cyan-400'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div
                      className={`truncate font-mono text-[11px] font-bold ${
                        isActive ? 'text-emerald-300' : 'text-slate-200 group-hover:text-cyan-200'
                      }`}
                    >
                      {modulo.id}. {modulo.nombre}
                    </div>
                    <div className="hidden truncate font-mono text-[10px] text-slate-400 xl:block">
                      {modulo.sublabel}
                    </div>
                  </div>
                </button>

                {index < MODULOS_CURSO.length - 1 && (
                  <ChevronRight className="ml-0.5 hidden h-3.5 w-3.5 shrink-0 text-slate-700 lg:block" />
                )}
              </li>
            );
          })}
        </ol>

        {/* Internal Slide / Sub-section Bar when active module has > 1 slide */}
        {moduloActivo && moduloActivo.slides.length > 1 && (
          <div className="mt-2 flex items-center gap-1.5 overflow-x-auto border-t border-[#1F2937]/70 pt-2 pb-0.5">
            <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Secciones M{moduloActivo.id}:
            </span>
            {moduloActivo.slides.map((sid, idx) => {
              const active = sid === slideActualId;
              const label =
                moduloActivo.id === 1
                  ? idx === 0
                    ? '1.1 Objetivos e Importancia'
                    : '1.2 Los 5 Componentes + Topología'
                  : `Bloque ${idx + 1}`;
              return (
                <button
                  key={sid}
                  type="button"
                  onClick={() => onSelectSlide(sid)}
                  className={`shrink-0 rounded-md border px-2.5 py-1 font-mono text-[11px] font-bold transition-all cursor-pointer ${
                    active
                      ? 'border-cyan-400/70 bg-cyan-500/20 text-cyan-200'
                      : 'border-[#1F2937] bg-[#111827] text-slate-400 hover:border-slate-600 hover:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
