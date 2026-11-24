import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Layers } from 'lucide-react';

export default function ConnectorComparisonDiagram() {
  const [modoMezcla, setModoMezcla] = useState(false);

  return (
    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/90 p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
            Corte Lateral de Férulas · Núcleo Monomodo 9 μm
          </span>
        </div>

        <div className="inline-flex rounded-lg border border-[#1F2937] bg-[#111827] p-1">
          <button
            type="button"
            onClick={() => setModoMezcla(false)}
            className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-all cursor-pointer ${
              !modoMezcla
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            SC/APC (8°) vs SC/UPC (0°)
          </button>
          <button
            type="button"
            onClick={() => setModoMezcla(true)}
            className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-all cursor-pointer ${
              modoMezcla
                ? 'bg-red-500/20 text-red-300 border border-red-500/50'
                : 'text-slate-400 hover:text-red-300 border border-transparent'
            }`}
          >
            Simular Mezcla APC + UPC
          </button>
        </div>
      </div>

      {!modoMezcla ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {/* SC/APC 8 degrees */}
          <div className="rounded-lg border border-emerald-500/30 bg-[#111827]/90 p-3.5">
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-emerald-300">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
                SC/APC · VERDE (Pulido Angular 8°)
              </span>
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                ORL ≥ 60 dB
              </span>
            </div>

            <svg viewBox="0 0 420 155" className="h-auto w-full" role="img" aria-label="Corte lateral SC/APC 8 grados">
              {/* Left body (Green housing + ceramic ferrule angled 8 deg) */}
              <rect x="18" y="34" width="66" height="82" rx="4" fill="#059669" stroke="#34D399" strokeWidth="1.5" />
              <text x="51" y="79" textAnchor="middle" fill="#ECFDF5" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
                APC
              </text>
              <polygon points="84,46 196,46 212,104 84,104" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />

              {/* Right body (Green housing + matching ceramic ferrule angled 8 deg) */}
              <polygon points="200,46 336,46 336,104 216,104" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
              <rect x="336" y="34" width="66" height="82" rx="4" fill="#059669" stroke="#34D399" strokeWidth="1.5" />
              <text x="369" y="79" textAnchor="middle" fill="#ECFDF5" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
                APC
              </text>

              {/* 9um Core */}
              <line x1="84" y1="75" x2="336" y2="75" stroke="#06B6D4" strokeWidth="4" />
              <line x1="84" y1="75" x2="336" y2="75" stroke="#67E8F9" strokeWidth="2" className="fiber-flow-right" />

              {/* Angled reflection deflected into cladding (safe!) */}
              <line x1="206" y1="75" x2="152" y2="112" stroke="#10B981" strokeWidth="2" strokeDasharray="4 3" />
              <circle cx="206" cy="75" r="3" fill="#10B981" />

              {/* Angle callout */}
              <line x1="206" y1="22" x2="206" y2="128" stroke="#64748B" strokeWidth="1" strokeDasharray="3 3" />
              <text x="216" y="32" fill="#34D399" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                8°
              </text>
              <text x="150" y="132" textAnchor="middle" fill="#34D399" fontSize="9.5" fontFamily="JetBrains Mono">
                Reflexión desviada al cladding
              </text>
              <text x="300" y="132" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
                Contacto físico pleno
              </text>
            </svg>
            <p className="mt-1 text-xs text-slate-400">
              Estándar en ODF, splitters, cajas NAP, rosetas y entrada de ONT: minimiza reflexiones en redes GPON.
            </p>
          </div>

          {/* SC/UPC 0 degrees */}
          <div className="rounded-lg border border-cyan-500/30 bg-[#111827]/90 p-3.5">
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-cyan-300">
                <span className="h-2.5 w-2.5 rounded-sm bg-blue-500" />
                SC/UPC · AZUL (Pulido Plano 0°)
              </span>
              <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-mono text-[11px] text-cyan-300">
                ORL ≥ 50 dB
              </span>
            </div>

            <svg viewBox="0 0 420 155" className="h-auto w-full" role="img" aria-label="Corte lateral SC/UPC 0 grados">
              {/* Left body (Blue housing + flat ferrule 0 deg) */}
              <rect x="18" y="34" width="66" height="82" rx="4" fill="#2563EB" stroke="#60A5FA" strokeWidth="1.5" />
              <text x="51" y="79" textAnchor="middle" fill="#EFF6FF" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
                UPC
              </text>
              <rect x="84" y="46" width="124" height="58" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />

              {/* Right body (Blue housing + flat ferrule 0 deg) */}
              <rect x="210" y="46" width="126" height="58" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
              <rect x="336" y="34" width="66" height="82" rx="4" fill="#2563EB" stroke="#60A5FA" strokeWidth="1.5" />
              <text x="369" y="79" textAnchor="middle" fill="#EFF6FF" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
                UPC
              </text>

              {/* 9um Core */}
              <line x1="84" y1="75" x2="336" y2="75" stroke="#06B6D4" strokeWidth="4" />
              <line x1="84" y1="75" x2="336" y2="75" stroke="#67E8F9" strokeWidth="2" className="fiber-flow-right" />

              {/* Vertical contact plane */}
              <line x1="209" y1="22" x2="209" y2="128" stroke="#60A5FA" strokeWidth="1" strokeDasharray="3 3" />
              <text x="218" y="32" fill="#60A5FA" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                0°
              </text>
              <text x="210" y="132" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
                Contacto plano 0° · Uso en módulos SFP de central
              </text>
            </svg>
            <p className="mt-1 text-xs text-slate-400">
              Utilizado del lado de los transceivers SFP/SFP+ en placas de OLT y routers de central.
            </p>
          </div>
        </div>
      ) : (
        /* MISMATCH MODE: APC + UPC COLLISION */
        <div className="rounded-lg border border-red-500/50 bg-red-950/20 p-4 animate-reveal">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-red-300">
              <AlertTriangle className="h-4 w-4 text-red-400 alarm-blink" />
              FALLA FÍSICA: ACOPLE INCORRECTO SC/APC (8°) + SC/UPC (0°)
            </span>
            <span className="rounded bg-red-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-red-300">
              Pérdida +4 a +6 dB · Alta Reflexión · Daño de Férula
            </span>
          </div>

          <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 860 190" className="h-auto w-full min-w-[600px]" role="img" aria-label="Mezcla incorrecta de SC/APC con SC/UPC mostrando espacio de aire y reflexión">
              {/* Left: SC/APC Green angled 8 deg */}
              <rect x="24" y="42" width="96" height="96" rx="6" fill="#059669" stroke="#34D399" strokeWidth="2" />
              <text x="72" y="86" textAnchor="middle" fill="#ECFDF5" fontSize="12" fontFamily="JetBrains Mono" fontWeight="700">
                SC/APC
              </text>
              <text x="72" y="104" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontFamily="JetBrains Mono">
                8° VERDE
              </text>
              {/* Angled ceramic ferrule */}
              <polygon points="120,56 382,56 426,124 120,124" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.8" />

              {/* Right: SC/UPC Blue flat 0 deg */}
              <rect x="428" y="56" width="310" height="68" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.8" />
              <rect x="738" y="42" width="96" height="96" rx="6" fill="#2563EB" stroke="#60A5FA" strokeWidth="2" />
              <text x="786" y="86" textAnchor="middle" fill="#EFF6FF" fontSize="12" fontFamily="JetBrains Mono" fontWeight="700">
                SC/UPC
              </text>
              <text x="786" y="104" textAnchor="middle" fill="#BFDBFE" fontSize="10" fontFamily="JetBrains Mono">
                0° AZUL
              </text>

              {/* AIR GAP TRIANGLE HIGHLIGHT */}
              <polygon
                points="382,56 428,56 428,124"
                fill="#EF4444"
                fillOpacity="0.32"
                stroke="#EF4444"
                strokeWidth="1.8"
                strokeDasharray="4 3"
              />

              {/* Stress/crush point at bottom edge */}
              <circle cx="427" cy="123" r="9" fill="#F59E0B" fillOpacity="0.35" stroke="#F59E0B" strokeWidth="2" className="alarm-blink" />

              {/* Core incoming beam */}
              <line x1="120" y1="90" x2="404" y2="90" stroke="#06B6D4" strokeWidth="5" />
              <line x1="120" y1="90" x2="404" y2="90" stroke="#67E8F9" strokeWidth="2" className="fiber-flow-right" />

              {/* Weakened beam crossing air gap */}
              <line x1="404" y1="90" x2="738" y2="90" stroke="#06B6D4" strokeOpacity="0.35" strokeWidth="2.5" strokeDasharray="4 6" />

              {/* Severe Back-reflection returning to laser */}
              <line x1="404" y1="84" x2="120" y2="84" stroke="#EF4444" strokeWidth="3" className="fiber-flow-fast" />

              {/* Callouts */}
              <line x1="408" y1="74" x2="442" y2="28" stroke="#F87171" strokeWidth="1.2" />
              <text x="448" y="31" fill="#FCA5A5" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                ESPACIO DE AIRE (AIR GAP) → PÉRDIDA DE POTENCIA
              </text>

              <text x="256" y="42" textAnchor="middle" fill="#EF4444" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">
                ← ALTA REFLEXIÓN (ORL DEGRADADO)
              </text>

              <line x1="427" y1="133" x2="462" y2="164" stroke="#F59E0B" strokeWidth="1.2" />
              <text x="468" y="168" fill="#FCD34D" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
                PUNTO DE PRESIÓN → DEFORMACIÓN / ASTILLADO DE FÉRULA
              </text>

              <text x="582" y="114" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
                Haz atenuado y desalineado
              </text>
            </svg>
          </div>
        </div>
      )}

      <div className="mt-3 flex items-center gap-2 rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2 text-xs text-slate-300">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
        <span>
          Regla de campo: <strong className="font-mono text-emerald-300">Verde con Verde (SC/APC)</strong> · <strong className="font-mono text-blue-400">Azul con Azul (SC/UPC)</strong>. Para pasar de SFP (azul) a ODF (verde) se utiliza siempre un patchcord híbrido dedicado.
        </span>
      </div>
    </div>
  );
}
