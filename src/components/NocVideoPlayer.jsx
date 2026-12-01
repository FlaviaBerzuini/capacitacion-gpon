import { useEffect, useState } from 'react';
import { AlertTriangle, ExternalLink, Film, FolderOpen, RefreshCw } from 'lucide-react';

export default function NocVideoPlayer({ video }) {
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    setHasError(false);
    setReloadKey(0);
  }, [video?.url]);

  if (!video) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-[#1F2937] bg-[#0B0F19]">
      {/* NOC Media Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2937] bg-[#111827]/90 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${
              hasError ? 'bg-amber-400' : 'bg-cyan-400 led-pulse'
            }`}
          />
          <Film className="h-4 w-4 shrink-0 text-cyan-400" />
          <span className="truncate font-mono text-xs font-semibold text-slate-200">
            {video.filename}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden rounded bg-[#0B0F19] px-2 py-0.5 font-mono text-[10px] text-slate-400 border border-[#1F2937] sm:inline-block">
            MP4 · HTML5 PLAYER
          </span>
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-[#1F2937] bg-[#0B0F19] px-2 py-1 font-mono text-[11px] text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors"
          >
            <ExternalLink className="h-3 w-3" />
            <span>Abrir</span>
          </a>
        </div>
      </div>

      {/* Video Surface or Elegant Missing-Asset Fallback */}
      {!hasError ? (
        <div className="relative bg-black">
          <video
            key={`${video.url}-${reloadKey}`}
            controls
            preload="metadata"
            playsInline
            onError={() => setHasError(true)}
            className="aspect-video max-h-[460px] w-full bg-black object-contain"
          >
            <source src={video.url} type="video/mp4" />
            Tu navegador no soporta la reproducción de video HTML5.
          </video>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4 px-5 py-8 text-center sm:py-10">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/40 bg-amber-500/12 text-amber-400">
            <AlertTriangle className="h-6 w-6" />
          </div>

          <div className="max-w-xl space-y-1.5">
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
              Video local pendiente de copia
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              El reproductor está listo, pero todavía no encontró el archivo{' '}
              <strong className="font-mono text-white">{video.filename}</strong> en la carpeta local de recursos.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 rounded-lg border border-[#1F2937] bg-[#111827] px-3.5 py-2 font-mono text-xs text-cyan-300">
            <FolderOpen className="h-4 w-4 shrink-0 text-emerald-400" />
            <span className="break-all">{video.rutaLocal}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setHasError(false);
                setReloadKey((k) => k + 1);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/45 bg-cyan-500/12 px-3.5 py-2 font-mono text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reintentar carga
            </button>
            <span className="font-mono text-[11px] text-slate-500">
              o configurar URL externa en <code className="text-slate-300">src/data/recursos.js</code>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
