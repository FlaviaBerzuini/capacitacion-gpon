import { useState } from 'react';
import { Cpu, MapPin, PlayCircle, Server, Tag } from 'lucide-react';
import { EQUIPOS_RED } from '../data/modulos';
import ResourceButton from './ResourceButton';
import FileViewerModal from './FileViewerModal';
import VideoModal from './VideoModal';

function getBadgeStyle(color) {
  switch (color) {
    case 'emerald':
      return 'border-emerald-500/40 bg-emerald-500/12 text-emerald-300';
    case 'cyan':
      return 'border-cyan-500/40 bg-cyan-500/12 text-cyan-300';
    case 'amber':
      return 'border-amber-500/40 bg-amber-500/12 text-amber-300';
    default:
      return 'border-slate-500/40 bg-slate-500/15 text-slate-300';
  }
}

export default function Module2EquiposView() {
  const [guiaEnVista, setGuiaEnVista] = useState(null);
  const [videoEnVista, setVideoEnVista] = useState(null);

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#1F2937] bg-[#111827]/95 p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
              MÓDULO 02 · EQUIPAMIENTO CRÍTICO
            </span>
            <span className="rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3 py-1 font-mono text-xs text-cyan-300">
              7 Equipos Clave · Guías PDF y Videos
            </span>
          </div>

          <span className="font-mono text-[11px] text-slate-400">
            Guías PDF y videos integrados en pantalla completa
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
          Conociendo los Equipos de la Red
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Identificá la función operativa, la ubicación en la arquitectura y visualizá directamente en pantalla las 7 guías básicas en PDF y los 3 videos de capacitación DWDM / SDH.
        </p>

        {/* 7 Equipment Technical Cards */}
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {EQUIPOS_RED.map((equipo, index) => (
            <article
              key={equipo.id}
              className="flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#0B0F19]/95 p-5 transition-all hover:border-cyan-500/45"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${getBadgeStyle(
                      equipo.badgeColor
                    )}`}
                  >
                    <Server className="h-3 w-3" />
                    {equipo.categoria}
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h2 className="mt-3 text-lg font-extrabold tracking-tight text-white">
                  {equipo.nombre}
                </h2>

                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {equipo.funcion}
                </p>

                <div className="mt-4 space-y-2 rounded-xl border border-[#1F2937] bg-[#111827]/90 p-3 text-xs">
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-slate-400">
                        Dónde aparece:{' '}
                      </span>
                      <span className="text-slate-200">{equipo.dondeAparece}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Tag className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-slate-400">
                        Relación operativa:{' '}
                      </span>
                      <span className="text-slate-200">{equipo.asociacion}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {equipo.specsRapidas.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded border border-[#1F2937] bg-[#111827] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      <Cpu className="h-2.5 w-2.5 text-cyan-400" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-2 border-t border-[#1F2937] pt-3.5">
                <ResourceButton
                  recurso={equipo.recurso}
                  label="Abrir Guía Básica (PDF)"
                  compact
                  onPreview={setGuiaEnVista}
                />

                {equipo.video && (
                  <button
                    type="button"
                    onClick={() => setVideoEnVista(equipo.video)}
                    className="group flex w-full items-center justify-between gap-2 rounded-xl border border-cyan-500/45 bg-cyan-500/12 px-3 py-2 text-left text-xs transition-all hover:border-cyan-400 hover:bg-cyan-500/22 cursor-pointer"
                  >
                    <span className="flex items-center gap-2 font-mono font-bold text-cyan-200 group-hover:text-white">
                      <PlayCircle className="h-4 w-4 shrink-0 text-cyan-400" />
                      <span>Ver Video</span>
                    </span>
                    <span className="rounded bg-cyan-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                      MP4
                    </span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {guiaEnVista && (
        <FileViewerModal
          recurso={guiaEnVista}
          onClose={() => setGuiaEnVista(null)}
        />
      )}

      {videoEnVista && (
        <VideoModal
          video={videoEnVista}
          onClose={() => setVideoEnVista(null)}
        />
      )}
    </div>
  );
}
