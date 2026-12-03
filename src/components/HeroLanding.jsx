import {
  Activity,
  ArrowRight,
  CheckSquare,
  Cpu,
  FileSpreadsheet,
  Gauge,
  Layers,
  Play,
  Radio,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { CURSO_META, MODULOS_CURSO } from '../data/modulos';
import { FORMULARIOS_CURSO } from '../data/recursos';
import QrCard from './QrCard';

const LABS_DESTACADOS = [
  {
    slideId: 'm4-inspector',
    badge: 'ASIGNACIONES',
    titulo: 'Inspector ADEFO / ADECIR / ADRED',
    desc: 'Casos reales interactivos con celdas clickeables y planillas Excel/PDF.',
    icon: FileSpreadsheet,
    color: 'text-amber-400 border-amber-500/30 bg-amber-500/10',
  },
  {
    slideId: 'm5-b1',
    badge: 'SVG TOPOLOGÍA',
    titulo: 'Del Core NE40E a la ONT',
    desc: 'Video Bloque 1 + simulador de caída de Uplink BNG ↔ OLT.',
    icon: Layers,
    color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  },
  {
    slideId: 'm5-b5',
    badge: 'SIMULADOR dBm',
    titulo: 'Presupuesto Óptico GPON',
    desc: 'Video Bloque 5 + Power Meter en vivo (Class B+/C+, Splitters y km).',
    icon: Gauge,
    color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
  },
  {
    slideId: 'm5-b6',
    badge: 'SVG ROGUE ONT',
    titulo: 'Broadcast 1490 nm y TDMA',
    desc: 'Video Bloque 6 + switch interactivo "Simular Rogue ONT".',
    icon: ShieldAlert,
    color: 'text-red-400 border-red-500/30 bg-red-500/10',
  },
  {
    slideId: 'm5-b7',
    badge: 'APC vs UPC',
    titulo: 'Limpieza y Conectores 8° vs 0°',
    desc: 'Video Bloque 7 + corte lateral de mezcla SC/APC + SC/UPC.',
    icon: Sparkles,
    color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  },
  {
    slideId: 'm5-b8',
    badge: 'CIERRE CAMPO',
    titulo: 'DWDM + Checklist Operativo',
    desc: 'Video Bloque 8 + protocolo tildable de 4 pasos obligatorios.',
    icon: CheckSquare,
    color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
  },
];

export default function HeroLanding({ onStartPresentation, onJumpToSlide, onJumpToModulo }) {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:py-12 animate-block-enter">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl border border-[#1F2937] bg-gradient-to-br from-[#111827] via-[#0F172A] to-[#0B0F19] p-6 shadow-2xl sm:p-10 lg:p-12">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 led-pulse" />
              <span className="font-mono text-xs font-bold tracking-wide text-emerald-300">
                {CURSO_META.autoria}
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
              Capacitación de Transmisión:{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
                Infraestructura, Equipamiento y Asignaciones
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {CURSO_META.subtitulo}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onStartPresentation}
                className="inline-flex items-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-[#0B0F19] shadow-[0_0_28px_rgba(16,185,129,0.35)] transition-all hover:bg-emerald-400 hover:scale-[1.01] cursor-pointer sm:text-base"
              >
                <Play className="h-4.5 w-4.5 fill-current" />
                Iniciar Curso (Módulo 1)
              </button>

              <button
                type="button"
                onClick={() => onJumpToSlide('m4-inspector')}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-5 py-3.5 font-mono text-xs font-semibold text-amber-200 transition-all hover:border-amber-400 hover:bg-amber-500/20 cursor-pointer sm:text-sm"
              >
                <FileSpreadsheet className="h-4 w-4 text-amber-400" />
                Inspector Asignaciones
              </button>

              <button
                type="button"
                onClick={() => onJumpToSlide('m5-b5')}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-3.5 font-mono text-xs font-semibold text-cyan-200 transition-all hover:border-cyan-400 hover:bg-cyan-500/20 cursor-pointer sm:text-sm"
              >
                <Gauge className="h-4 w-4 text-cyan-400" />
                Simulador dBm
              </button>
            </div>
          </div>

          {/* Right NOC Telemetry Card */}
          <div className="rounded-2xl border border-[#1F2937] bg-[#0B0F19]/90 p-5 lg:col-span-4">
            <div className="flex items-center justify-between border-b border-[#1F2937] pb-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-cyan-400">
                <Activity className="h-4 w-4" />
                PROGRAMA OFICIAL
              </span>
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                5 MÓDULOS
              </span>
            </div>

            <dl className="mt-4 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Instructor</dt>
                <dd className="font-bold text-white">{CURSO_META.instructor}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Equipos Guía</dt>
                <dd className="font-semibold text-cyan-300">7 Guías PDF + 3 Videos</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Asignaciones</dt>
                <dd className="font-semibold text-amber-300">ADEFO · ADECIR · ADRED</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Bloques GPON</dt>
                <dd className="font-semibold text-emerald-300">8 Videos + 5 Labs</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-400">Atajos en vivo</dt>
                <dd className="text-slate-200">← / → Navegar · R Revelar</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ATTENDANCE QR CARD (COMPACT) */}
      <section aria-label="Registro de asistencia">
        <QrCard formulario={FORMULARIOS_CURSO.asistencia} layout="horizontal" qrSize={124} />
      </section>

      {/* 5 OFFICIAL MODULES ROADMAP */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radio className="h-4.5 w-4.5 text-emerald-400" />
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
              Recorrido Oficial del Curso · 5 Módulos + Cierre
            </h2>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {MODULOS_CURSO.map((modulo) => (
            <button
              key={modulo.id}
              type="button"
              onClick={() => onJumpToModulo(modulo.id)}
              className="group flex flex-col justify-between rounded-xl border border-[#1F2937] bg-[#111827]/95 p-4 text-left transition-all hover:border-emerald-500/55 hover:-translate-y-0.5 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                    {modulo.id === 6 ? 'CIERRE · 06' : `MÓDULO ${modulo.codigo}`}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    {modulo.slides.length} {modulo.slides.length === 1 ? 'vista' : 'vistas'}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {modulo.nombre}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{modulo.descripcion}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#1F2937]/80 pt-3">
                <span className="font-mono text-[10px] text-cyan-400">{modulo.sublabel}</span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-500 group-hover:translate-x-0.5 group-hover:text-emerald-400 transition-all" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* INTERACTIVE LABS QUICK ACCESS */}
      <section>
        <div className="mb-4 flex items-center gap-2">
          <Cpu className="h-4.5 w-4.5 text-cyan-400" />
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
            Acceso Directo a Laboratorios Interactivos y Simuladores
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LABS_DESTACADOS.map((lab) => {
            const Icon = lab.icon;
            return (
              <button
                key={lab.slideId}
                type="button"
                onClick={() => onJumpToSlide(lab.slideId)}
                className="group flex flex-col justify-between rounded-xl border border-[#1F2937] bg-[#111827] p-4 text-left transition-all hover:border-cyan-500/50 cursor-pointer"
              >
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${lab.color}`}
                  >
                    <Icon className="h-3 w-3" />
                    {lab.badge}
                  </span>
                  <h3 className="mt-3 text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {lab.titulo}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{lab.desc}</p>
                </div>
                <div className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-cyan-400 group-hover:gap-2 transition-all">
                  Abrir herramienta <ArrowRight className="h-3 w-3" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
