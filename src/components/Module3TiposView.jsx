import { useState } from 'react';
import { CheckCircle2, Cpu, FileCheck2 } from 'lucide-react';
import { DEBATES_MODULO_3, TIPOS_ASIGNACION } from '../data/modulos';
import DebateCard from './DebateCard';

function getColStyle(color) {
  if (color === 'emerald') {
    return {
      border: 'border-emerald-500/45',
      headerBg: 'bg-emerald-500/12',
      title: 'text-emerald-300',
      badge: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
      dot: 'bg-emerald-400',
    };
  }
  if (color === 'cyan') {
    return {
      border: 'border-cyan-500/45',
      headerBg: 'bg-cyan-500/12',
      title: 'text-cyan-300',
      badge: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300',
      dot: 'bg-cyan-400',
    };
  }
  return {
    border: 'border-amber-500/45',
    headerBg: 'bg-amber-500/12',
    title: 'text-amber-300',
    badge: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
    dot: 'bg-amber-400',
  };
}

export default function Module3TiposView({ respuestaRevelada, onToggleRespuesta, onResetRespuesta }) {
  const [debateIdx, setDebateIdx] = useState(0);
  const debateActual = DEBATES_MODULO_3[debateIdx];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#1F2937] bg-[#111827]/95 p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
            MÓDULO 03 · DEFINICIÓN Y USOS
          </span>
          <span className="rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3 py-1 font-mono text-xs text-cyan-300">
            Comparativa Operativa de Asignaciones
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
          ¿Qué significa ADEFO, ADECIR y ADRED?
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Cada sigla determina qué tipo de recurso físico/lógico estás manipulando, qué equipos intervienen y cuál es el impacto operativo sobre clientes o infraestructura.
        </p>

        {/* 3-Column Interactive Comparison */}
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {TIPOS_ASIGNACION.map((tipo) => {
            const st = getColStyle(tipo.color);
            return (
              <article
                key={tipo.sigla}
                className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#0B0F19]/95 ${st.border}`}
              >
                <div>
                  <div className={`border-b border-[#1F2937] px-5 py-4 ${st.headerBg}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-2xl font-extrabold tracking-tight ${st.title}`}>
                        {tipo.sigla}
                      </span>
                      <FileCheck2 className={`h-5 w-5 ${st.title}`} />
                    </div>
                    <div className="mt-1 text-sm font-bold text-white">{tipo.nombreCompleto}</div>
                  </div>

                  <div className="space-y-4 p-5">
                    <div>
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Alcance y Servicios
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-200">{tipo.alcance}</p>
                    </div>

                    <div>
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Equipos Principales
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {tipo.equiposClave.map((eq) => (
                          <span
                            key={eq}
                            className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[11px] font-bold ${st.badge}`}
                          >
                            <Cpu className="h-3 w-3" />
                            {eq}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        ¿Qué define la orden?
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{tipo.queDefine}</p>
                    </div>

                    <div className="rounded-xl border border-[#1F2937] bg-[#111827] p-3">
                      <div className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Casos típicos de uso
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {tipo.ejemplosUso.map((ej) => (
                          <li key={ej} className="flex items-start gap-2">
                            <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${st.title}`} />
                            <span>{ej}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quick Debate Selector + DebateCard */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
            Preguntas Rápidas de Validación (Presioná R para revelar)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {DEBATES_MODULO_3.map((d, idx) => (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  setDebateIdx(idx);
                  onResetRespuesta();
                }}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition-all cursor-pointer ${
                  idx === debateIdx
                    ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                    : 'border-[#1F2937] bg-[#111827] text-slate-400 hover:border-slate-600 hover:text-slate-200'
                }`}
              >
                {d.etiqueta}
              </button>
            ))}
          </div>
        </div>

        <DebateCard
          pregunta={debateActual.pregunta}
          respuesta={debateActual.respuesta}
          revelada={respuestaRevelada}
          onToggle={onToggleRespuesta}
        />
      </div>
    </div>
  );
}
