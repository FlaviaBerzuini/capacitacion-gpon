import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { QrCode, X } from 'lucide-react';
import { FORMULARIOS_CURSO } from '../data/recursos';
import QrCard from './QrCard';

export default function QrFormsModal({ abierto, onClose }) {
  useEffect(() => {
    if (!abierto) return undefined;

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
      document.body.style.overflow = '';
      delete document.body.dataset.modalOpen;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [abierto, onClose]);

  if (!abierto || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Códigos QR de Asistencia y Encuesta"
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-[96vw] max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#1F2937] bg-[#0B0F19] shadow-[0_0_70px_rgba(0,0,0,0.92)]"
      >
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#1F2937] bg-[#111827] px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/45 bg-emerald-500/15 text-emerald-400">
              <QrCode className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-mono text-sm font-extrabold tracking-tight text-white sm:text-base">
                Asistencia (Presente) y Encuesta Oficial
              </h2>
              <p className="font-mono text-[11px] text-slate-400">
                Escaneá desde el celular, hacé clic en el QR para ampliarlo en sala o abrí el enlace directo
              </p>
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

        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid gap-5 md:grid-cols-2">
            <QrCard formulario={FORMULARIOS_CURSO.asistencia} layout="vertical" qrSize={176} />
            <QrCard formulario={FORMULARIOS_CURSO.encuesta} layout="vertical" qrSize={176} />
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
