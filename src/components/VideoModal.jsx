import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Film, X } from 'lucide-react';
import NocVideoPlayer from './NocVideoPlayer';

export default function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.dataset.modalOpen = 'true';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      delete document.body.dataset.modalOpen;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [video, onClose]);

  if (!video || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.etiqueta || video.filename}
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/88 p-3 backdrop-blur-sm sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[94vh] w-[96vw] max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#1F2937] bg-[#0B0F19] shadow-[0_0_70px_rgba(0,0,0,0.92)]"
      >
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#1F2937] bg-[#111827] px-4 py-3 sm:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-500/40 bg-cyan-500/15 text-cyan-400">
              <Film className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="truncate font-mono text-sm font-bold text-white sm:text-base">
                {video.etiqueta || video.filename}
              </h2>
              <p className="truncate font-mono text-[11px] text-slate-400">{video.filename}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-red-500/60 bg-red-500/20 px-4 py-2 font-mono text-xs font-extrabold text-red-100 transition-colors hover:bg-red-500 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4 stroke-[2.5]" />
            <span>Cerrar (ESC)</span>
          </button>
        </header>

        <div className="overflow-y-auto p-3 sm:p-5">
          <NocVideoPlayer video={video} />
        </div>
      </div>
    </div>,
    document.body
  );
}
