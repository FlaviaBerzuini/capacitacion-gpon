import {
  Activity,
  ArrowRight,
  CheckSquare,
  Clock,
  Cpu,
  Gauge,
  Layers,
  Play,
  Radio,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { BLOQUES, CURSO_META, TRAMOS_RED } from '../data/bloques';

const TRAMO_MAP = Object.fromEntries(TRAMOS_RED.map((t) => [t.id, t]));

const LABS_DESTACADOS = [
  {
    bloqueId: 1,
    badge: 'SVG TOPOLOGÍA',
    titulo: 'Del Core NE40E a la ONT',
    desc: 'Simulá la caída del Uplink BNG ↔ OLT en vivo.',
    icon: Layers,
    color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  },
  {
    bloqueId: 5,
    badge: 'SIMULADOR dBm',
    titulo: 'Presupuesto Óptico GPON',
    desc: 'Class B+/C+, Splitters 1:8 a 1:64, km y Power Meter.',
    icon: Gauge,
    color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
  },
  {
    bloqueId: 7,
    badge: 'SVG INTERACTIVO',
    titulo: 'Broadcast, TDMA y Rogue ONT',
    desc: 'Encendé un láser continuo en 1310 nm y mirá la colisión.',
    icon: ShieldAlert,
    color: 'text-red-400 border-red-500/30 bg-red-500/10',
  },
  {
    bloqueId: 9,
    badge: 'CORTE LATERAL',
    titulo: 'SC/APC (8°) vs SC/UPC (0°)',
    desc: 'Espacio de aire, reflexión y daño de férula al mezclar.',
    icon: Sparkles,
    color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
  },
  {
    bloqueId: 11,
    badge: 'CHECKLIST CAMPO',
    titulo: 'Protocolo de Intervención',
    desc: 'Lista tildable con los 4 pasos obligatorios en sitio.',
    icon: CheckSquare,
    color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
  },
];

export default function HeroLanding({ onStartPresentation, onJumpToBlock }) {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:py-12 animate-block-enter">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl border border-[#1F2937] bg-gradient-to-br from-[#111827] via-[#0F172A] to-[#0B0F19] p-6 shadow-2xl sm:p-10 lg:p-12">
        {/* Decorative subtle NOC glow */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            {/* Visible Authorship Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 led-pulse" />
              <span className="font-mono text-xs font-bold tracking-wide text-emerald-300">
                {CURSO_META.autoria}
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
              Arquitectura y Diagnóstico de{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
                Redes GPON
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {CURSO_META.subtitulo} Diseñada como herramienta de presentación técnica en vivo, con simuladores en tiempo real, diagramas ópticos animados y pausas de debate.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartPresentation}
                className="inline-flex items-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-[#0B0F19] shadow-[0_0_28px_rgba(16,185,129,0.35)] transition-all hover:bg-emerald-400 hover:scale-[1.01] cursor-pointer sm:text-base"
              >
                <Play className="h-4.5 w-4.5 fill-current" />
                Iniciar Presentación en Vivo
              </button>

              <button
                type="button"
                onClick={() => onJumpToBlock(5)}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-3.5 font-mono text-xs font-semibold text-cyan-200 transition-all hover:border-cyan-400 hover:bg-cyan-500/20 cursor-pointer sm:text-sm"
              >
                <Gauge className="h-4 w-4 text-cyan-400" />
                Abrir Simulador dBm
              </button>
            </div>
          </div>

          {/* Right NOC Telemetry Card */}
          <div className="rounded-2xl border border-[#1F2937] bg-[#0B0F19]/90 p-5 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[#1F2937] pb-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-cyan-400">
                <Activity className="h-4 w-4" />
                FICHA DEL CURSO
              </span>
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                100% TÉCNICO
              </span>
            </div>

            <dl className="mt-4 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Instructor</dt>
                <dd className="font-bold text-white">{CURSO_META.instructor}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Estructura</dt>
                <dd className="font-semibold text-emerald-300">11 Bloques · 22 min</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Equipamiento</dt>
                <dd className="font-semibold text-cyan-300">NE40E · MA5800 · DWDM</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Longitudes WDM</dt>
                <dd className="font-semibold text-slate-200">1490 nm ↓ / 1310 nm ↑</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Atajos en vivo</dt>
                <dd className="text-amber-300">← / → Navegar · R Revelar</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* INTERACTIVE LABS QUICK JUMP */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="h-4.5 w-4.5 text-cyan-400" />
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
              Herramientas Interactivas y Diagramas Integrados
            </h2>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {LABS_DESTACADOS.map((lab) => {
            const Icon = lab.icon;
            return (
              <button
                key={lab.bloqueId}
                type="button"
                onClick={() => onJumpToBlock(lab.bloqueId)}
                className="group flex flex-col justify-between rounded-xl border border-[#1F2937] bg-[#111827] p-4 text-left transition-all hover:border-cyan-500/50 hover:-translate-y-0.5 cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${lab.color}`}>
                      <Icon className="h-3 w-3" />
                      {lab.badge}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">B{String(lab.bloqueId).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {lab.titulo}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{lab.desc}</p>
                </div>
                <div className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-cyan-400 group-hover:gap-2 transition-all">
                  Ir al bloque <ArrowRight className="h-3 w-3" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* FULL 11-BLOCK SYLLABUS GRID */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Radio className="h-4.5 w-4.5 text-emerald-400" />
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
              Temario Completo · 11 Bloques Técnicos (Click para proyectar)
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-500">Duración estimada: 2 min por bloque</span>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {BLOQUES.map((bloque) => {
            const tramo = TRAMO_MAP[bloque.tramo];
            return (
              <button
                key={bloque.id}
                type="button"
                onClick={() => onJumpToBlock(bloque.id)}
                className="group flex flex-col justify-between rounded-xl border border-[#1F2937] bg-[#111827]/90 p-4 text-left transition-all hover:border-emerald-500/50 hover:bg-[#111827] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-[#0B0F19] px-2 py-0.5 font-mono text-xs font-bold text-emerald-400 border border-[#1F2937]">
                      BLOQUE {String(bloque.id).padStart(2, '0')}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                      <Clock className="h-3 w-3 text-cyan-400" />
                      {bloque.tiempo}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold leading-snug text-slate-100 group-hover:text-emerald-300 transition-colors">
                    {bloque.titulo}
                  </h3>

                  <p className="mt-2 line-clamp-2 font-mono text-[11px] leading-relaxed text-slate-400">
                    {bloque.resumenSpecs}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#1F2937]/80 pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Tramo {bloque.tramo} · {tramo?.nombre}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-cyan-400 group-hover:translate-x-0.5 transition-transform">
                    Proyectar <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
