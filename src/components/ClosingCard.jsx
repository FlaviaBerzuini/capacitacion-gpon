import { useEffect, useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { FORMULARIOS_CURSO } from '../data/recursos';
import QrCard from './QrCard';

const FRASE_CIERRE =
  '"En la red de transmisión, un haz de luz o un paquete de datos viaja a la velocidad de la fibra, pero el verdadero enlace lo construimos nosotros: cada puerto bien etiquetado, cada empalme limpio y cada vuelco pensado evitan que se corte lo que conecta a las personas. Los equipos cambian de lugar y los anillos evolucionan, pero cuando el trabajo en sala es prolijo y consciente, la señal siempre llega a destino."';

const PARTICULAS = [
  { id: 1, left: '14%', top: '52%', tx: '-42px', ty: '-56px', color: '#10B981', size: 7, delay: '0ms' },
  { id: 2, left: '24%', top: '44%', tx: '-18px', ty: '-72px', color: '#06B6D4', size: 6, delay: '40ms' },
  { id: 3, left: '34%', top: '58%', tx: '12px', ty: '-68px', color: '#34D399', size: 8, delay: '70ms' },
  { id: 4, left: '46%', top: '48%', tx: '-26px', ty: '-82px', color: '#22D3EE', size: 6, delay: '20ms' },
  { id: 5, left: '54%', top: '50%', tx: '28px', ty: '-78px', color: '#10B981', size: 8, delay: '60ms' },
  { id: 6, left: '64%', top: '44%', tx: '36px', ty: '-64px', color: '#06B6D4', size: 7, delay: '90ms' },
  { id: 7, left: '74%', top: '54%', tx: '48px', ty: '-52px', color: '#34D399', size: 6, delay: '30ms' },
  { id: 8, left: '84%', top: '48%', tx: '32px', ty: '-66px', color: '#22D3EE', size: 7, delay: '80ms' },
  { id: 9, left: '20%', top: '64%', tx: '-34px', ty: '42px', color: '#22D3EE', size: 5, delay: '50ms' },
  { id: 10, left: '38%', top: '66%', tx: '-12px', ty: '48px', color: '#10B981', size: 6, delay: '100ms' },
  { id: 11, left: '60%', top: '66%', tx: '22px', ty: '46px', color: '#06B6D4', size: 6, delay: '45ms' },
  { id: 12, left: '78%', top: '62%', tx: '42px', ty: '38px', color: '#34D399', size: 5, delay: '110ms' },
  { id: 13, left: '50%', top: '40%', tx: '0px', ty: '-88px', color: '#67E8F9', size: 9, delay: '10ms' },
  { id: 14, left: '30%', top: '50%', tx: '-54px', ty: '-22px', color: '#10B981', size: 6, delay: '75ms' },
  { id: 15, left: '70%', top: '50%', tx: '58px', ty: '-20px', color: '#06B6D4', size: 6, delay: '65ms' },
];

export default function ClosingCard({ onGoHome }) {
  const [enlaceEstablecido, setEnlaceEstablecido] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const [charCount, setCharCount] = useState(0);

  const isTyping = charCount < FRASE_CIERRE.length;

  useEffect(() => {
    if (!isTyping) return undefined;

    const timer = window.setTimeout(() => {
      setCharCount((prev) => Math.min(prev + 1, FRASE_CIERRE.length));
    }, 24);

    return () => window.clearTimeout(timer);
  }, [charCount, isTyping]);

  const completarTexto = () => {
    if (isTyping) {
      setCharCount(FRASE_CIERRE.length);
    }
  };

  const dispararPulso = () => {
    setEnlaceEstablecido(true);
    setPulseCount((c) => c + 1);
  };

  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center py-4">
      <section
        aria-label="Cierre de la capacitación"
        className={`relative w-full overflow-hidden rounded-3xl border transition-all duration-500 ${
          enlaceEstablecido
            ? 'border-emerald-500/60 bg-gradient-to-br from-[#0D1626] via-[#0B1420] to-emerald-950/35 shadow-[0_0_55px_rgba(16,185,129,0.22)]'
            : 'border-[#1F2937] bg-gradient-to-br from-[#111827] via-[#0E1525] to-[#0B0F19] shadow-2xl'
        } p-6 sm:p-10 lg:p-14`}
      >
        {/* Ambient NOC corner glows */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-emerald-500/12 blur-3xl" />

        {/* Optical Pulse Sweep Overlay */}
        {pulseCount > 0 && (
          <div
            key={`sweep-${pulseCount}`}
            aria-hidden="true"
            className="optical-pulse-sweep pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 bg-gradient-to-r from-transparent via-cyan-300/35 to-emerald-300/25 blur-md"
          />
        )}

        {/* NOC Cyan/Emerald Sparkle Particles Burst */}
        {pulseCount > 0 && (
          <div
            key={`sparks-${pulseCount}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          >
            {PARTICULAS.map((p) => (
              <span
                key={p.id}
                className="noc-spark absolute rounded-full"
                style={{
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  backgroundColor: p.color,
                  boxShadow: `0 0 12px ${p.color}, 0 0 22px ${p.color}`,
                  animationDelay: p.delay,
                  '--tx': p.tx,
                  '--ty': p.ty,
                }}
              />
            ))}
          </div>
        )}

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          {/* Top Badge with pulsing green LED */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/45 bg-emerald-500/12 px-4 py-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 led-pulse" />
            <span className="font-mono text-xs font-bold tracking-wider text-emerald-300">
              SEÑAL EN DESTINO · FIN DE LA CAPACITACIÓN
            </span>
          </div>

          {/* Title */}
          <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-tight">
            La red no vive en los cables, vive en quienes la sostienen
          </h1>

          {/* Continuous Animated Optical Fiber Line */}
          <div className="my-7 flex items-center gap-3">
            <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-400">
              TX · 1490 nm
            </span>
            <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#1F2937]">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-emerald-500/25 to-cyan-500/20" />
              <div className="fiber-beam-travel h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-cyan-300 to-emerald-400 shadow-[0_0_12px_#06B6D4,0_0_18px_#10B981]" />
            </div>
            <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              RX · OK
            </span>
          </div>

          {/* NOC Terminal Typewriter Quote Box (Zero layout jump + Click to complete instantly) */}
          <div
            onClick={completarTexto}
            role={isTyping ? 'button' : undefined}
            tabIndex={isTyping ? 0 : undefined}
            onKeyDown={(e) => {
              if (isTyping && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                completarTexto();
              }
            }}
            title={isTyping ? 'Hacé clic para mostrar la frase completa al instante' : undefined}
            className={`mx-auto max-w-3xl rounded-2xl border border-[#1F2937]/80 bg-[#070B14]/75 px-5 py-5 text-left sm:px-7 sm:py-6 ${
              isTyping ? 'cursor-pointer hover:border-cyan-500/40' : ''
            }`}
          >
            <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-500">
              <span className="inline-flex items-center gap-1.5 text-cyan-400">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                NOC_TERMINAL // MENSAJE_FINAL.LOG
              </span>
              {isTyping ? (
                <span className="text-slate-400">Click para completar al instante</span>
              ) : (
                <span className="text-emerald-400">TRANSMISIÓN COMPLETA</span>
              )}
            </div>

            {/* Grid stack reserves full quote height cleanly so buttons never jump */}
            <div className="grid">
              <blockquote
                aria-hidden="true"
                className="invisible col-start-1 row-start-1 text-base leading-relaxed sm:text-lg lg:text-[20px] lg:leading-relaxed"
              >
                {FRASE_CIERRE}
              </blockquote>

              <blockquote className="col-start-1 row-start-1 text-base leading-relaxed text-slate-100 sm:text-lg lg:text-[20px] lg:leading-relaxed">
                <span>{FRASE_CIERRE.slice(0, charCount)}</span>
                <span
                  aria-hidden="true"
                  className={`ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.14em] rounded-[2px] align-baseline ${
                    isTyping
                      ? 'bg-cyan-400 shadow-[0_0_10px_#06B6D4] animate-pulse'
                      : 'bg-emerald-400/85 shadow-[0_0_10px_#10B981] led-pulse'
                  }`}
                />
              </blockquote>
            </div>
          </div>

          {/* Dynamic Status Banner after optical pulse */}
          {enlaceEstablecido && (
            <div
              key={`status-${pulseCount}`}
              className="mx-auto mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-xl border border-emerald-400/60 bg-emerald-500/15 px-4 py-2.5 font-mono text-xs font-extrabold tracking-wide text-emerald-200 shadow-[0_0_24px_rgba(16,185,129,0.28)] sm:text-sm animate-reveal"
            >
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-400" />
              <span>ENLACE ESTABLECIDO · 0 dB DE PÉRDIDA · ¡GRACIAS POR PARTICIPAR!</span>
              <Sparkles className="h-4 w-4 shrink-0 text-cyan-300" />
            </div>
          )}

          {/* Interactive Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={dispararPulso}
              className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 font-mono text-xs font-extrabold transition-all cursor-pointer sm:text-sm ${
                enlaceEstablecido
                  ? 'border-cyan-400/70 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 text-cyan-100 hover:border-emerald-400 hover:shadow-[0_0_24px_rgba(6,182,212,0.3)]'
                  : 'border-emerald-400 bg-emerald-500 text-[#0B0F19] shadow-[0_0_26px_rgba(16,185,129,0.35)] hover:bg-emerald-400 hover:scale-[1.02]'
              }`}
            >
              <span>⚡ Enviar pulso óptico de cierre</span>
            </button>

            {onGoHome && (
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center gap-2 rounded-xl border border-[#374151] bg-[#0B0F19]/90 px-4 py-3 font-mono text-xs font-semibold text-slate-300 transition-colors hover:border-cyan-500/60 hover:text-cyan-200 cursor-pointer sm:text-sm"
              >
                <span>↺ Volver a la Portada</span>
              </button>
            )}
          </div>

          {/* Discreet Footer Signature */}
          <div className="mt-8 border-t border-[#1F2937]/80 pt-4">
            <p className="font-mono text-xs font-medium tracking-wide text-slate-400">
              Instructor Laureano Hernández · Capacitación de Transmisión
            </p>
          </div>
        </div>
      </section>

      {/* Survey QR Section below Closing Quote */}
      <div className="mt-6 w-full max-w-3xl">
        <QrCard formulario={FORMULARIOS_CURSO.encuesta} layout="horizontal" qrSize={132} />
      </div>
    </div>
  );
}
