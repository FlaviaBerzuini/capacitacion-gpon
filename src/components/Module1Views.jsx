import { useState } from 'react';
import { CheckCircle2, Compass, Layers, ShieldCheck, Target } from 'lucide-react';
import { BENEFICIOS_CAPACITACION, COMPONENTES_RED, OBJETIVOS_CURSO } from '../data/modulos';
import TopologyDiagram from './diagrams/TopologyDiagram';

function getToneClasses(color) {
  switch (color) {
    case 'emerald':
      return {
        border: 'border-emerald-500/45',
        bg: 'bg-emerald-500/12',
        text: 'text-emerald-300',
        dot: 'bg-emerald-400',
      };
    case 'cyan':
      return {
        border: 'border-cyan-500/45',
        bg: 'bg-cyan-500/12',
        text: 'text-cyan-300',
        dot: 'bg-cyan-400',
      };
    case 'amber':
      return {
        border: 'border-amber-500/45',
        bg: 'bg-amber-500/12',
        text: 'text-amber-300',
        dot: 'bg-amber-400',
      };
    default:
      return {
        border: 'border-red-500/45',
        bg: 'bg-red-500/12',
        text: 'text-red-300',
        dot: 'bg-red-400',
      };
  }
}

export function Module1ObjetivosView() {
  return (
    <div className="space-y-6">
      {/* Header Card */}
      <section className="rounded-2xl border border-[#1F2937] bg-[#111827]/95 p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
            MÓDULO 01 · SECCIÓN 1.1
          </span>
          <span className="rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3 py-1 font-mono text-xs text-cyan-300">
            Introducción y Alcance Operativo
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
          Objetivos e Importancia de la Capacitación Operativa
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Establecer un criterio técnico unificado entre central, planta externa y NOC para operar equipamiento crítico e interpretar asignaciones reales sin margen de error.
        </p>

        {/* 6 Operational Objectives */}
        <div className="mt-6">
          <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
            <Target className="h-4 w-4" />
            Los 6 Objetivos Operativos del Curso
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {OBJETIVOS_CURSO.map((obj) => (
              <div
                key={obj.num}
                className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/90 p-4 transition-colors hover:border-cyan-500/40"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold text-emerald-400">OBJ {obj.num}</span>
                  <CheckCircle2 className="h-4 w-4 text-slate-600" />
                </div>
                <h2 className="mt-2 text-sm font-bold text-white sm:text-base">{obj.titulo}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">{obj.detalle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Key Benefits */}
      <section className="rounded-2xl border border-[#1F2937] bg-[#111827]/95 p-5 sm:p-7">
        <div className="mb-4 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
          <ShieldCheck className="h-4 w-4" />
          ¿Por qué es clave para la operación diaria? (4 Impactos Directos)
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFICIOS_CAPACITACION.map((ben) => {
            const tone = getToneClasses(ben.color);
            return (
              <div
                key={ben.titulo}
                className={`rounded-xl border bg-[#0B0F19]/90 p-4 ${tone.border}`}
              >
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${tone.bg} ${tone.text}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
                  {ben.etiqueta}
                </span>
                <h3 className="mt-3 text-base font-bold text-white">{ben.titulo}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">{ben.detalle}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function Module1ComponentesView() {
  const [activoId, setActivoId] = useState(COMPONENTES_RED[0].id);
  const activo = COMPONENTES_RED.find((c) => c.id === activoId) || COMPONENTES_RED[0];
  const toneActivo = getToneClasses(activo.color);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#1F2937] bg-[#111827]/95 p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
            MÓDULO 01 · SECCIÓN 1.2
          </span>
          <span className="rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3 py-1 font-mono text-xs text-cyan-300">
            Los 5 Componentes de la Red + Mapa General
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
          Los 5 Dominios de la Infraestructura de Red
        </h1>
        <p className="mt-2 text-sm text-slate-300 sm:text-base">
          Seleccioná cada dominio para inspeccionar su función, equipamiento principal y tipo de asignación asociada.
        </p>

        {/* 5 Interactive Network Component Cards */}
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {COMPONENTES_RED.map((comp) => {
            const selected = comp.id === activo.id;
            const tone = getToneClasses(comp.color);
            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => setActivoId(comp.id)}
                className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                  selected
                    ? `${tone.border} ${tone.bg} shadow-lg`
                    : 'border-[#1F2937] bg-[#0B0F19]/90 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs font-extrabold ${selected ? tone.text : 'text-slate-500'}`}>
                    {comp.orden}
                  </span>
                  <span className="rounded bg-[#111827] px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                    {comp.asignacion}
                  </span>
                </div>
                <div className="mt-2 text-sm font-bold text-white">{comp.nombre}</div>
                <div className="mt-1 text-[11px] leading-snug text-slate-400">{comp.rol}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Domain Detail Panel */}
        <div
          key={activo.id}
          className={`mt-4 rounded-xl border bg-[#0B0F19]/95 p-4 sm:p-5 animate-reveal ${toneActivo.border}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Compass className={`h-5 w-5 ${toneActivo.text}`} />
              <h2 className="text-lg font-extrabold text-white">
                {activo.orden}. {activo.nombre} — <span className={toneActivo.text}>{activo.rol}</span>
              </h2>
            </div>
            <span className={`rounded-full border px-3 py-0.5 font-mono text-xs font-bold ${toneActivo.border} ${toneActivo.bg} ${toneActivo.text}`}>
              Órdenes: {activo.asignacion}
            </span>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{activo.descripcion}</p>
          <div className="mt-3 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2 font-mono text-xs text-cyan-300">
            <span className="text-slate-400">Equipamiento típico: </span>
            {activo.equipos}
          </div>
        </div>
      </section>

      {/* General Topology Map using existing TopologyDiagram */}
      <section className="rounded-2xl border border-[#1F2937] bg-[#111827]/95 p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
          <Layers className="h-4 w-4" />
          Mapa General de Inicio · Recorrido End-to-End de la Red
        </div>
        <TopologyDiagram />
      </section>
    </div>
  );
}
