import { Cpu, Film } from 'lucide-react';
import { BLOQUES_GPON } from '../data/bloques';
import NocVideoPlayer from './NocVideoPlayer';
import DebateCard from './DebateCard';
import InstructorNotes from './InstructorNotes';
import TopologyDiagram from './diagrams/TopologyDiagram';
import TdmaRogueDiagram from './diagrams/TdmaRogueDiagram';
import ConnectorComparisonDiagram from './diagrams/ConnectorComparisonDiagram';
import OpticalBudgetSimulator from './OpticalBudgetSimulator';
import FieldChecklist from './FieldChecklist';
import {
  CentralSfpVisual,
  DwdmTransportVisual,
  OdnWdmVisual,
  OntProvisioningVisual,
} from './BlockVisualExtras';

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
    case 'tdma-rogue':
      return <TdmaRogueDiagram />;
    case 'apc-upc':
      return <ConnectorComparisonDiagram />;
    case 'dwdm-and-checklist':
      return (
        <div className="space-y-5">
          <DwdmTransportVisual />
          <FieldChecklist />
        </div>
      );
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
  onSelectBlock,
}) {
  return (
    <div className="space-y-6">
      {/* Top Block Metadata + Quick 8-Block Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
            MÓDULO 05 · BLOQUE {String(bloque.id).padStart(2, '0')} / {String(BLOQUES_GPON.length).padStart(2, '0')}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-1 font-mono text-xs text-cyan-300">
            <Film className="h-3.5 w-3.5" />
            {bloque.tramo}
          </span>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          {BLOQUES_GPON.map((b) => {
            const active = b.id === bloque.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => onSelectBlock(b.slideId)}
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

      {/* Main Technical Block Card */}
      <article className="rounded-2xl border border-[#1F2937] bg-[#111827]/95 p-5 shadow-xl sm:p-7">
        {/* Title & Specs Summary */}
        <div className="border-b border-[#1F2937] pb-4">
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {bloque.titulo}
          </h1>
          <p className="mt-2.5 flex items-start gap-2 font-mono text-xs leading-relaxed text-cyan-300/95 sm:text-sm">
            <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
            <span>{bloque.resumenSpecs}</span>
          </p>
        </div>

        {/* Integrated NOC HTML5 Video Player */}
        <div className="mt-5">
          <NocVideoPlayer video={bloque.video} />
        </div>

        {/* Interactive Lab / Animated SVG / Checklist */}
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
    </div>
  );
}
