import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { QRCodeSVG } from 'qrcode.react';
import { ExternalLink, QrCode, X, ZoomIn } from 'lucide-react';

function QrZoomModal({ formulario, onClose }) {
  useEffect(() => {
    if (!formulario) return undefined;

    const prevOverflow = document.body.style.overflow;
    const prevModalOpen = document.body.dataset.modalOpen;
    document.body.style.overflow = 'hidden';
    document.body.dataset.modalOpen = 'true';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow || '';
      if (prevModalOpen) {
        document.body.dataset.modalOpen = prevModalOpen;
      } else {
        delete document.body.dataset.modalOpen;
      }
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [formulario, onClose]);

  if (!formulario || typeof document === 'undefined') return null;

  const isEmerald = formulario.accent === 'emerald';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={formulario.titulo}
      onClick={onClose}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-3xl border border-[#1F2937] bg-[#0B0F19] p-6 text-center shadow-[0_0_80px_rgba(0,0,0,0.95)] sm:p-8"
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-bold ${
              isEmerald
                ? 'border-emerald-500/45 bg-emerald-500/12 text-emerald-300'
                : 'border-cyan-500/45 bg-cyan-500/12 text-cyan-300'
            }`}
          >
            <QrCode className="h-3.5 w-3.5" />
            {formulario.badge}
          </span>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/60 bg-red-500/20 px-3.5 py-1.5 font-mono text-xs font-extrabold text-red-100 transition-colors hover:bg-red-500 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4 stroke-[2.5]" />
            <span>Cerrar (ESC)</span>
          </button>
        </div>

        <h3 className="text-xl font-extrabold text-white sm:text-2xl">{formulario.titulo}</h3>

        <p
          className={`mt-2 rounded-xl border px-3.5 py-2 font-mono text-xs font-semibold sm:text-sm ${
            isEmerald
              ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
              : 'border-cyan-500/35 bg-cyan-500/10 text-cyan-200'
          }`}
        >
          {formulario.subtitulo}
        </p>

        <div className="mx-auto my-6 inline-flex rounded-2xl bg-white p-5 shadow-[0_0_40px_rgba(255,255,255,0.12)]">
          <QRCodeSVG
            value={formulario.url}
            size={280}
            level="M"
            bgColor="#FFFFFF"
            fgColor="#0B0F19"
            className="h-auto max-w-[70vw] sm:max-w-[280px]"
          />
        </div>

        <div>
          <a
            href={formulario.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-mono text-xs font-extrabold transition-all sm:text-sm ${
              isEmerald
                ? 'bg-emerald-500 text-[#0B0F19] hover:bg-emerald-400'
                : 'bg-cyan-400 text-[#0B0F19] hover:bg-cyan-300'
            }`}
          >
            <span>{formulario.botonTexto}</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function QrCard({ formulario, layout = 'horizontal', qrSize = 132 }) {
  const [zoomAbierto, setZoomAbierto] = useState(false);

  if (!formulario) return null;

  const isEmerald = formulario.accent === 'emerald';
  const isVertical = layout === 'vertical';

  return (
    <>
      <div
        className={`rounded-2xl border bg-[#111827]/95 p-5 transition-all ${
          isEmerald
            ? 'border-emerald-500/40 shadow-[0_0_28px_rgba(16,185,129,0.08)]'
            : 'border-cyan-500/40 shadow-[0_0_28px_rgba(6,182,212,0.08)]'
        }`}
      >
        <div
          className={
            isVertical
              ? 'flex flex-col items-center text-center'
              : 'flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-between'
          }
        >
          {/* Clickable White-Framed QR */}
          <button
            type="button"
            onClick={() => setZoomAbierto(true)}
            title="Hacé clic para proyectar el QR en grande"
            className={`group relative shrink-0 rounded-2xl border-2 bg-white p-3.5 shadow-lg transition-transform hover:scale-[1.03] cursor-pointer ${
              isEmerald ? 'border-emerald-400/70' : 'border-cyan-400/70'
            }`}
          >
            <QRCodeSVG
              value={formulario.url}
              size={qrSize}
              level="M"
              bgColor="#FFFFFF"
              fgColor="#0B0F19"
            />
            <span className="mt-2 flex items-center justify-center gap-1 rounded-md bg-slate-900/90 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300 group-hover:bg-slate-900">
              <ZoomIn className="h-3 w-3" />
              Ampliar QR
            </span>
          </button>

          {/* Copy + Direct Action Button */}
          <div className={isVertical ? 'mt-4 w-full space-y-3' : 'min-w-0 flex-1 space-y-3 text-center sm:text-left'}>
            <div className={isVertical ? 'flex justify-center' : 'flex justify-center sm:justify-start'}>
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-bold ${
                  isEmerald
                    ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-300'
                    : 'border-cyan-500/40 bg-cyan-500/12 text-cyan-300'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full led-pulse ${
                    isEmerald ? 'bg-emerald-400' : 'bg-cyan-400'
                  }`}
                />
                {formulario.badge}
              </span>
            </div>

            <h3 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
              {formulario.titulo}
            </h3>

            <p
              className={`inline-block rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ${
                isEmerald
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                  : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-200'
              }`}
            >
              {formulario.subtitulo}
            </p>

            <div className={isVertical ? 'pt-1' : 'flex flex-wrap items-center justify-center gap-2.5 pt-1 sm:justify-start'}>
              <a
                href={formulario.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-extrabold transition-all sm:text-sm ${
                  isEmerald
                    ? 'bg-emerald-500 text-[#0B0F19] shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:bg-emerald-400'
                    : 'bg-cyan-400 text-[#0B0F19] shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:bg-cyan-300'
                }`}
              >
                <span>{formulario.botonTexto}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {zoomAbierto && (
        <QrZoomModal formulario={formulario} onClose={() => setZoomAbierto(false)} />
      )}
    </>
  );
}
