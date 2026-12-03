import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Image as ImageIcon, X } from 'lucide-react';

export default function ImageLightbox({ imagen, onClose }) {
  useEffect(() => {
    if (!imagen) return undefined;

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
  }, [imagen, onClose]);

  if (!imagen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={imagen.etiqueta}
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex flex-col bg-black/92 p-3 backdrop-blur-sm sm:p-5"
    >
      {/* Fixed Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto mb-3 flex w-full max-w-[95vw] shrink-0 flex-wrap items-center justify-between gap-3 rounded-xl border border-[#1F2937] bg-[#111827]/95 px-4 py-2.5 shadow-xl"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <ImageIcon className="h-4.5 w-4.5 shrink-0 text-cyan-400" />
          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold text-white sm:text-base">
              {imagen.etiqueta}
            </h2>
            <p className="truncate font-mono text-[11px] text-slate-400">{imagen.filename}</p>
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
      </div>

      {/* Scroll-safe Fullscreen Image Surface (never clips top edge) */}
      <div className="flex min-h-0 flex-1 overflow-auto p-1">
        <div
          onClick={(e) => e.stopPropagation()}
          className="m-auto rounded-2xl border border-slate-700/70 bg-white p-2 shadow-[0_0_60px_rgba(0,0,0,0.85)] sm:p-3"
        >
          <img
            src={imagen.url}
            alt={imagen.etiqueta}
            className="block h-auto max-h-[84vh] w-auto max-w-[92vw] object-contain"
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
