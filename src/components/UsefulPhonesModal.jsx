import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, Headset, Phone, PhoneCall, Users, X } from 'lucide-react';

const BLOQUES_TELEFONOS = [
  {
    id: 'centros',
    titulo: 'Bloque 1 — Centros Operativos y Soporte',
    accent: 'emerald',
    icon: Headset,
    contactos: [
      {
        nombre: 'CNT',
        display: '0800-333-6737',
        tel: '08003336737',
        nota: '',
      },
      {
        nombre: 'NOC',
        display: '0800-222-7999',
        tel: '08002227999',
        nota: 'o WEB NOC (F5)',
      },
      {
        nombre: 'GRIP',
        display: '11-4333-4082',
        tel: '1143334082',
        nota: 'BACKHAUL, EER, BACKBONE IP, RED MULTISERVICIOS, VoIP',
      },
      {
        nombre: 'BACKHAUL',
        display: '11-6089-9841',
        tel: '1160899841',
        nota: 'Rotativa',
      },
    ],
  },
  {
    id: 'alta-enlaces',
    titulo: 'Bloque 2 — Alta de Enlaces',
    accent: 'cyan',
    icon: Users,
    contactos: [
      {
        nombre: 'Fernando Victorio',
        display: '11-6360-4859',
        tel: '1163604859',
        nota: '',
      },
      {
        nombre: 'Juan Martín Menendez',
        display: '11-6541-7487',
        tel: '1165417487',
        nota: '',
      },
      {
        nombre: 'Palacios Fernando',
        display: '11-5145-6800',
        tel: '1151456800',
        nota: '',
      },
      {
        nombre: 'Lombardo Damián',
        display: '11-4193-0578',
        tel: '1141930578',
        nota: '',
      },
      {
        nombre: 'Urriche Cecilia',
        display: '11-5050-8829',
        tel: '1150508829',
        nota: '',
      },
    ],
  },
];

export default function UsefulPhonesModal({ abierto, onClose }) {
  const [copiadoTel, setCopiadoTel] = useState(null);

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

  const copiarNumero = async (tel) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(tel);
      } else {
        const temp = document.createElement('textarea');
        temp.value = tel;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopiadoTel(tel);
      window.setTimeout(() => {
        setCopiadoTel((prev) => (prev === tel ? null : prev));
      }, 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  if (!abierto || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Teléfonos útiles de operación y soporte"
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-[96vw] max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#1F2937] bg-[#0B0F19] shadow-[0_0_70px_rgba(0,0,0,0.92)]"
      >
        {/* Fixed Modal Header */}
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#1F2937] bg-[#111827] px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/45 bg-emerald-500/15 text-emerald-400">
              <Phone className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="font-mono text-sm font-extrabold tracking-tight text-white sm:text-base">
                Teléfonos Útiles · Operación y Transmisión
              </h2>
              <p className="font-mono text-[11px] text-slate-400">
                Tocá el número para llamar desde el celular o usá el botón Copiar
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

        {/* Scrollable Two-Block Directory */}
        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid gap-5 lg:grid-cols-2">
            {BLOQUES_TELEFONOS.map((bloque) => {
              const Icon = bloque.icon;
              const isEmerald = bloque.accent === 'emerald';
              return (
                <section
                  key={bloque.id}
                  className={`rounded-2xl border bg-[#111827]/95 p-4 sm:p-5 ${
                    isEmerald ? 'border-emerald-500/35' : 'border-cyan-500/35'
                  }`}
                >
                  <div className="mb-4 flex items-center gap-2.5 border-b border-[#1F2937] pb-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                        isEmerald
                          ? 'border-emerald-500/40 bg-emerald-500/12 text-emerald-400'
                          : 'border-cyan-500/40 bg-cyan-500/12 text-cyan-400'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3
                      className={`font-mono text-xs font-extrabold uppercase tracking-wider sm:text-sm ${
                        isEmerald ? 'text-emerald-300' : 'text-cyan-300'
                      }`}
                    >
                      {bloque.titulo}
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    {bloque.contactos.map((c) => {
                      const copiado = copiadoTel === c.tel;
                      return (
                        <div
                          key={c.nombre}
                          className="flex flex-col justify-between gap-2.5 rounded-xl border border-[#1F2937] bg-[#0B0F19]/95 p-3.5 transition-colors hover:border-slate-700 sm:flex-row sm:items-center"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-bold text-white">{c.nombre}</div>
                            <a
                              href={`tel:${c.tel}`}
                              className={`mt-0.5 inline-flex items-center gap-1.5 font-mono text-sm font-extrabold transition-colors hover:underline ${
                                isEmerald
                                  ? 'text-emerald-400 hover:text-emerald-300'
                                  : 'text-cyan-400 hover:text-cyan-300'
                              }`}
                            >
                              <PhoneCall className="h-3.5 w-3.5 shrink-0" />
                              <span>{c.display}</span>
                            </a>
                            {c.nota && (
                              <p className="mt-1 font-mono text-[11px] leading-snug text-slate-400">
                                {c.nota}
                              </p>
                            )}
                          </div>

                          <div className="flex shrink-0 items-center gap-1.5">
                            <a
                              href={`tel:${c.tel}`}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-2.5 py-1.5 font-mono text-[11px] font-bold text-emerald-300 transition-colors hover:bg-emerald-500 hover:text-[#0B0F19]"
                            >
                              <Phone className="h-3 w-3" />
                              <span>Llamar</span>
                            </a>

                            <button
                              type="button"
                              onClick={() => copiarNumero(c.tel)}
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-bold transition-all cursor-pointer ${
                                copiado
                                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                                  : 'border-[#374151] bg-[#111827] text-slate-300 hover:border-cyan-400 hover:text-cyan-200'
                              }`}
                            >
                              {copiado ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-400" />
                                  <span>Copiado</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" />
                                  <span>Copiar</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
