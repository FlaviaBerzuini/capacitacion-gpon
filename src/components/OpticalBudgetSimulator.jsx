import { useMemo, useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2, Gauge, Minus, Plus, RotateCcw, ShieldAlert } from 'lucide-react';

const SFP_OPTIONS = [
  { id: 'B+', label: 'Class B+', tx: 3.0, maxBudget: 28, desc: 'Tx +3.0 dBm · Presupuesto máx 28 dB' },
  { id: 'C+', label: 'Class C+', tx: 5.0, maxBudget: 32, desc: 'Tx +5.0 dBm · Presupuesto máx 32 dB' },
];

const SPLITTER_OPTIONS = [
  { id: '1:8', label: '1:8', loss: 10.5 },
  { id: '1:16', label: '1:16', loss: 13.5 },
  { id: '1:32', label: '1:32', loss: 17.0 },
  { id: '1:64', label: '1:64', loss: 20.5 },
];

const FIBER_LOSS_PER_KM = 0.35;
const CONNECTOR_LOSS = 0.5;
const SPLICE_LOSS = 0.1;

function getPowerStatus(rxDbm) {
  if (rxDbm > -8) {
    return {
      estado: 'SATURACIÓN',
      subtitulo: 'Riesgo de saturar/dañar receptor ONT (> -8 dBm). Insertar atenuador o aumentar división.',
      colorText: 'text-red-400',
      colorBg: 'bg-red-500/15',
      colorBorder: 'border-red-500/50',
      barColor: 'bg-red-500',
      glow: 'shadow-[0_0_24px_rgba(239,68,68,0.3)]',
      icon: ShieldAlert,
    };
  }
  if (rxDbm > -15) {
    return {
      estado: 'SEÑAL ALTA (OK)',
      subtitulo: 'Operativo con holgura (-8 a -14.9 dBm). Vigilar cercanía a umbral de saturación en clientes próximos.',
      colorText: 'text-cyan-400',
      colorBg: 'bg-cyan-500/15',
      colorBorder: 'border-cyan-500/40',
      barColor: 'bg-cyan-400',
      glow: 'shadow-[0_0_20px_rgba(6,182,212,0.25)]',
      icon: CheckCircle2,
    };
  }
  if (rxDbm >= -24.99) {
    return {
      estado: 'ÓPTIMO',
      subtitulo: 'Rango operativo ideal (-15 a -24 dBm). Margen saludable ante envejecimiento y temperatura.',
      colorText: 'text-emerald-400',
      colorBg: 'bg-emerald-500/15',
      colorBorder: 'border-emerald-500/45',
      barColor: 'bg-emerald-500',
      glow: 'shadow-[0_0_22px_rgba(16,185,129,0.28)]',
      icon: CheckCircle2,
    };
  }
  if (rxDbm >= -27) {
    return {
      estado: 'ALERTA',
      subtitulo: 'Margen crítico (-25 a -27 dBm). Limpiar conectores, revisar macrocurvaturas y evaluar migración a C+.',
      colorText: 'text-amber-400',
      colorBg: 'bg-amber-500/15',
      colorBorder: 'border-amber-500/50',
      barColor: 'bg-amber-400',
      glow: 'shadow-[0_0_22px_rgba(245,158,11,0.28)]',
      icon: AlertTriangle,
    };
  }
  return {
    estado: 'CRÍTICO / LOS',
    subtitulo: 'Por debajo de -27 dBm (pérdida de sincronismo / errores FEC). Intervención obligatoria en planta física.',
    colorText: 'text-red-400',
    colorBg: 'bg-red-500/15',
    colorBorder: 'border-red-500/55',
    barColor: 'bg-red-500',
    glow: 'shadow-[0_0_24px_rgba(239,68,68,0.32)]',
    icon: ShieldAlert,
  };
}

export default function OpticalBudgetSimulator() {
  const [sfpId, setSfpId] = useState('B+');
  const [splitterId, setSplitterId] = useState('1:32');
  const [distanciaKm, setDistanciaKm] = useState(4.5);
  const [conectores, setConectores] = useState(4);
  const [empalmes, setEmpalmes] = useState(4);

  const sfp = SFP_OPTIONS.find((item) => item.id === sfpId) || SFP_OPTIONS[0];
  const splitter = SPLITTER_OPTIONS.find((item) => item.id === splitterId) || SPLITTER_OPTIONS[2];

  const calculo = useMemo(() => {
    const perdidaFibra = +(distanciaKm * FIBER_LOSS_PER_KM).toFixed(2);
    const perdidaConectores = +(conectores * CONNECTOR_LOSS).toFixed(2);
    const perdidaEmpalmes = +(empalmes * SPLICE_LOSS).toFixed(2);
    const perdidaTotal = +(splitter.loss + perdidaFibra + perdidaConectores + perdidaEmpalmes).toFixed(2);
    const rxDbm = +(sfp.tx - perdidaTotal).toFixed(2);
    const margenPresupuesto = +(sfp.maxBudget - perdidaTotal).toFixed(2);

    // Map -35 dBm (0%) to 0 dBm (100%) on the visual Power Meter bar
    const clamped = Math.max(-35, Math.min(0, rxDbm));
    const meterPercent = ((clamped + 35) / 35) * 100;

    return {
      perdidaFibra,
      perdidaConectores,
      perdidaEmpalmes,
      perdidaTotal,
      rxDbm,
      margenPresupuesto,
      meterPercent,
    };
  }, [sfp, splitter, distanciaKm, conectores, empalmes]);

  const status = getPowerStatus(calculo.rxDbm);
  const StatusIcon = status.icon;

  const aplicarPreset = (preset) => {
    if (preset === 'tipico') {
      setSfpId('B+');
      setSplitterId('1:32');
      setDistanciaKm(4.5);
      setConectores(4);
      setEmpalmes(4);
    } else if (preset === 'limite') {
      setSfpId('B+');
      setSplitterId('1:64');
      setDistanciaKm(14);
      setConectores(6);
      setEmpalmes(6);
    } else if (preset === 'saturacion') {
      setSfpId('C+');
      setSplitterId('1:8');
      setDistanciaKm(0.5);
      setConectores(2);
      setEmpalmes(1);
    }
  };

  return (
    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/95 p-4 sm:p-5">
      {/* Header & Presets */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Gauge className="h-4.5 w-4.5 text-cyan-400" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
            Simulador de Presupuesto Óptico GPON (En Tiempo Real)
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => aplicarPreset('tipico')}
            className="rounded-md border border-[#1F2937] bg-[#111827] px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-emerald-500/50 hover:text-emerald-300 transition-colors cursor-pointer"
          >
            Típico 1:32
          </button>
          <button
            type="button"
            onClick={() => aplicarPreset('limite')}
            className="rounded-md border border-[#1F2937] bg-[#111827] px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-amber-500/50 hover:text-amber-300 transition-colors cursor-pointer"
          >
            Cascada 1:64 límite
          </button>
          <button
            type="button"
            onClick={() => aplicarPreset('saturacion')}
            className="rounded-md border border-[#1F2937] bg-[#111827] px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-red-500/50 hover:text-red-300 transition-colors cursor-pointer"
          >
            Saturación OLT
          </button>
          <button
            type="button"
            onClick={() => aplicarPreset('tipico')}
            title="Restablecer valores"
            className="rounded-md border border-[#1F2937] bg-[#111827] p-1 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="space-y-4 lg:col-span-7">
          {/* SFP Selector */}
          <div>
            <label className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              1. Módulo SFP GPON (OLT MA5800)
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {SFP_OPTIONS.map((opt) => {
                const active = sfpId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSfpId(opt.id)}
                    className={`rounded-lg border p-2.5 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-cyan-500 bg-cyan-500/12 text-white shadow-[0_0_16px_rgba(6,182,212,0.16)]'
                        : 'border-[#1F2937] bg-[#111827] text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-bold">{opt.label}</span>
                      <span className="rounded bg-[#0B0F19] px-1.5 py-0.5 font-mono text-xs font-semibold text-cyan-300">
                        +{opt.tx.toFixed(0)} dBm
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-slate-400">Máx. {opt.maxBudget} dB</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Splitter Selector */}
          <div>
            <label className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              2. Relación de Splitter PLC (ODN)
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SPLITTER_OPTIONS.map((opt) => {
                const active = splitterId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSplitterId(opt.id)}
                    className={`rounded-lg border px-2.5 py-2 text-center transition-all cursor-pointer ${
                      active
                        ? 'border-emerald-500 bg-emerald-500/15 text-emerald-200'
                        : 'border-[#1F2937] bg-[#111827] text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <div className="font-mono text-sm font-bold">{opt.label}</div>
                    <div className="font-mono text-[11px] text-slate-400">-{opt.loss.toFixed(1)} dB</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Distance Slider */}
          <div className="rounded-lg border border-[#1F2937] bg-[#111827]/80 p-3">
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="gpon-distance"
                className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400"
              >
                3. Distancia de Fibra (0.35 dB/km)
              </label>
              <span className="font-mono text-sm font-bold text-cyan-300">
                {distanciaKm.toFixed(1)} km{' '}
                <span className="text-xs font-normal text-slate-400">(-{calculo.perdidaFibra.toFixed(2)} dB)</span>
              </span>
            </div>
            <input
              id="gpon-distance"
              type="range"
              min="0"
              max="20"
              step="0.5"
              value={distanciaKm}
              onChange={(e) => setDistanciaKm(parseFloat(e.target.value))}
              className="noc-slider w-full"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
              <span>0 km</span>
              <span>5 km</span>
              <span>10 km</span>
              <span>15 km</span>
              <span>20 km</span>
            </div>
          </div>

          {/* Connectors & Splices */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-[#1F2937] bg-[#111827]/80 p-3">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                4. Conectores (0.5 dB)
              </div>
              <div className="mt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setConectores((c) => Math.max(0, c - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[#374151] bg-[#0B0F19] text-slate-200 hover:border-cyan-500 cursor-pointer"
                  aria-label="Restar conector"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <div className="text-center">
                  <div className="font-mono text-lg font-bold text-slate-100">{conectores}</div>
                  <div className="font-mono text-[11px] text-slate-400">-{calculo.perdidaConectores.toFixed(1)} dB</div>
                </div>
                <button
                  type="button"
                  onClick={() => setConectores((c) => Math.min(12, c + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[#374151] bg-[#0B0F19] text-slate-200 hover:border-cyan-500 cursor-pointer"
                  aria-label="Sumar conector"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="rounded-lg border border-[#1F2937] bg-[#111827]/80 p-3">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                5. Empalmes (0.1 dB)
              </div>
              <div className="mt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setEmpalmes((s) => Math.max(0, s - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[#374151] bg-[#0B0F19] text-slate-200 hover:border-cyan-500 cursor-pointer"
                  aria-label="Restar empalme"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <div className="text-center">
                  <div className="font-mono text-lg font-bold text-slate-100">{empalmes}</div>
                  <div className="font-mono text-[11px] text-slate-400">-{calculo.perdidaEmpalmes.toFixed(1)} dB</div>
                </div>
                <button
                  type="button"
                  onClick={() => setEmpalmes((s) => Math.min(20, s + 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-[#374151] bg-[#0B0F19] text-slate-200 hover:border-cyan-500 cursor-pointer"
                  aria-label="Sumar empalme"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Optical Power Meter Display Column */}
        <div className="flex flex-col justify-between rounded-xl border border-[#1F2937] bg-[#111827] p-4 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-[#1F2937] pb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <Activity className="h-3.5 w-3.5 text-emerald-400" />
                OPTICAL POWER METER · 1490 nm
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold ${status.colorBg} ${status.colorBorder} ${status.colorText}`}
              >
                <StatusIcon className="h-3.5 w-3.5" />
                {status.estado}
              </span>
            </div>

            {/* Digital LCD Readout */}
            <div className={`mt-4 rounded-xl border bg-[#0B0F19] p-4 text-center transition-all ${status.colorBorder} ${status.glow}`}>
              <div className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                Potencia Recibida en ONT (Rx)
              </div>
              <div className={`mt-1 font-mono text-4xl font-extrabold tracking-tight sm:text-5xl ${status.colorText}`}>
                {calculo.rxDbm > 0 ? `+${calculo.rxDbm.toFixed(2)}` : calculo.rxDbm.toFixed(2)}
                <span className="ml-1.5 text-xl font-semibold text-slate-400">dBm</span>
              </div>
              <div className="mt-2 flex items-center justify-center gap-4 font-mono text-xs text-slate-400">
                <span>
                  Atenuación ODN: <strong className="text-slate-200">{calculo.perdidaTotal.toFixed(2)} dB</strong>
                </span>
                <span>·</span>
                <span>
                  Margen {sfp.label}:{' '}
                  <strong className={calculo.margenPresupuesto >= 0 ? 'text-emerald-300' : 'text-red-400'}>
                    {calculo.margenPresupuesto >= 0 ? `+${calculo.margenPresupuesto.toFixed(2)}` : calculo.margenPresupuesto.toFixed(2)} dB
                  </strong>
                </span>
              </div>
            </div>

            {/* Power Meter Horizontal Bar with Zones */}
            <div className="mt-4">
              <div className="mb-1 flex justify-between font-mono text-[10px] text-slate-500">
                <span>-35 dBm (LOS)</span>
                <span>-27</span>
                <span>-24</span>
                <span>-15</span>
                <span>-8</span>
                <span>0 dBm</span>
              </div>

              {/* Zone strip */}
              <div className="relative h-6 w-full overflow-hidden rounded-lg border border-[#1F2937] bg-[#0B0F19]">
                {/* Background reference zones mapped across -35..0 dBm */}
                <div className="absolute inset-0 flex opacity-25">
                  <div style={{ width: '22.86%' }} className="bg-red-500" title="Crítico < -27 dBm" />
                  <div style={{ width: '5.71%' }} className="bg-amber-400" title="Alerta -27 a -25 dBm" />
                  <div style={{ width: '28.57%' }} className="bg-emerald-500" title="Óptimo -24 a -15 dBm" />
                  <div style={{ width: '20.0%' }} className="bg-cyan-400" title="Alto -15 a -8 dBm" />
                  <div style={{ width: '22.86%' }} className="bg-red-500" title="Saturación > -8 dBm" />
                </div>

                {/* Live fill bar */}
                <div
                  className={`relative h-full transition-all duration-300 ${status.barColor}`}
                  style={{ width: `${Math.max(2, calculo.meterPercent)}%` }}
                />

                {/* Marker needle */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_8px_#fff] transition-all duration-300"
                  style={{ left: `calc(${calculo.meterPercent}% - 2px)` }}
                />
              </div>

              {/* Legend */}
              <div className="mt-2.5 grid grid-cols-2 gap-1.5 font-mono text-[10px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-500" /> &lt; -27 Crítico / LOS
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber-400" /> -25 a -27 Alerta
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" /> -15 a -24 Óptimo
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-500" /> &gt; -8 Saturación
                </span>
              </div>
            </div>
          </div>

          {/* Calculation Breakdown Formula */}
          <div className="mt-4 space-y-2 border-t border-[#1F2937] pt-3">
            <div className="rounded-lg bg-[#0B0F19] px-3 py-2 font-mono text-[11px] text-slate-300">
              <span className="text-cyan-300">+{sfp.tx.toFixed(1)}</span> (Tx) −{' '}
              <span className="text-emerald-300">{splitter.loss.toFixed(1)}</span> (Split) −{' '}
              <span className="text-slate-200">{calculo.perdidaFibra.toFixed(2)}</span> (km) −{' '}
              <span className="text-slate-200">{calculo.perdidaConectores.toFixed(1)}</span> (con) −{' '}
              <span className="text-slate-200">{calculo.perdidaEmpalmes.toFixed(1)}</span> (emp) ={' '}
              <strong className={status.colorText}>{calculo.rxDbm.toFixed(2)} dBm</strong>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">{status.subtitulo}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
