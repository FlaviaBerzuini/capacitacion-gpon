import { ChevronLeft, ChevronRight, Clock, Cpu } from 'lucide-react';
import { BLOQUES, TRAMOS_RED } from '../data/bloques';
import DebateCard from './DebateCard';
import InstructorNotes from './InstructorNotes';
import TopologyDiagram from './diagrams/TopologyDiagram';
import TdmaRogueDiagram from './diagrams/TdmaRogueDiagram';
import ConnectorComparisonDiagram from './diagrams/ConnectorComparisonDiagram';
import OpticalBudgetSimulator from './OpticalBudgetSimulator';
import FieldChecklist from './FieldChecklist';
import {
  CentralSfpVisual,
  DiagnosticBranchesVisual,
  DwdmTransportVisual,
  LogicalStackVisual,
  OdnWdmVisual,
  OntProvisioningVisual,
} from './BlockVisualExtras';

const TRAMO_MAP = Object.fromEntries(TRAMOS_RED.map((t) => [t.id, t]));

function renderComponenteVisual(tipo) {
  switch (tipo) {
    case 'topology':
      return <TopologyDiagram />;
    case 'central-sfp':
      return <CentralSfpVisual />;
    case 'odn-wdm':
      return <OdnWdmVisual />;
    case 'ont-provisioning':
      return <OntProvisioningVisual />;
    case 'optical-simulator':
      return <OpticalBudgetSimulator />;
    case 'diagnostic-branches':
      return <DiagnosticBranchesVisual />;
    case 'tdma-rogue':
      return <TdmaRogueDiagram />;
    case 'logical-stack':
      return <LogicalStackVisual />;
    case 'apc-upc':
      return <ConnectorComparisonDiagram />;
    case 'dwdm-transport':
      return <DwdmTransportVisual />;
    case 'field-checklist':
      return <FieldChecklist />;
    default:
      return null;
  }
}

export default function BlockSlide({
  bloque,
  respuestaRevelada,
  onToggleRespuesta,
  guionAbierto,
  onToggleGuion,
  onPrev,
  onNext,
  onSelectBlock,
}) {
  const tramo = TRAMO_MAP[bloque.tramo];
  const isFirst = bloque.id === 1;
  const isLast = bloque.id === BLOQUES.length;

  return (
    <main
      key={bloque.id}
      className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:py-8 animate-block-enter"
    >
      {/* Top Block Metadata + Quick Block Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
            BLOQUE {String(bloque.id).padStart(2, '0')} / {String(BLOQUES.length).padStart(2, '0')}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-1 font-mono text-xs text-cyan-300">
            <Clock className="h-3.5 w-3.5" />
            {bloque.tiempo}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-1 font-mono text-xs text-slate-300">
            Tramo {bloque.tramo}: {tramo?.nombre}
          </span>
        </div>

        {/* Mini block index selector */}
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          {BLOQUES.map((b) => {
            const active = b.id === bloque.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => onSelectBlock(b.id)}
                title={`Bloque ${b.id}: ${b.titulo}`}
                className={`h-7 min-w-7 rounded-md font-mono text-[11px] font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-500 text-[#0B0F19] shadow-[0_0_12px_rgba(16,185,129,0.4)]'
                    : 'border border-[#1F2937] bg-[#111827] text-slate-400 hover:border-cyan-500/50 hover:text-slate-100'
                }`}
              >
                {String(b.id).padStart(2, '0')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Technical Slide Card */}
      <article className="rounded-2xl border border-[#1F2937] bg-[#111827]/95 p-5 shadow-xl sm:p-7">
        {/* Title */}
        <div className="border-b border-[#1F2937] pb-4">
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {bloque.titulo}
          </h1>
          <p className="mt-2.5 flex items-start gap-2 font-mono text-xs leading-relaxed text-cyan-300/95 sm:text-sm">
            <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
            <span>{bloque.resumenSpecs}</span>
          </p>
        </div>

        {/* Interactive Diagram / Simulator / Checklist */}
        <div className="mt-5">{renderComponenteVisual(bloque.componenteVisual)}</div>

        {/* Technical Specs Grid */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {bloque.specs.map((spec, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/85 p-3.5 transition-colors hover:border-slate-700"
            >
              <div className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
                {spec.etiqueta}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                {spec.valor}
              </p>
            </div>
          ))}
        </div>
      </article>

      {/* Mandatory "Pausa y Debate" Card */}
      <DebateCard
        pregunta={bloque.pregunta}
        respuesta={bloque.respuesta}
        revelada={respuestaRevelada}
        onToggle={onToggleRespuesta}
      />

      {/* Discreet Collapsible Instructor Script */}
      <InstructorNotes
        guion={bloque.guion}
        comandosReferencia={bloque.comandosReferencia}
        abierto={guionAbierto}
        onToggle={onToggleGuion}
      />

      {/* Presentation Navigation Controls */}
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
          Bloque <strong className="text-white">{bloque.id}</strong> de {BLOQUES.length}
          <span className="mx-2 text-slate-600">|</span>
          <span className="text-cyan-400">{bloque.tiempo}</span>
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
    </main>
  );
}
