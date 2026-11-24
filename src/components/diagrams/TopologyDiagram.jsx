import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Radio } from 'lucide-react';

export default function TopologyDiagram() {
  const [uplinkCut, setUplinkCut] = useState(false);

  return (
    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/90 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              uplinkCut ? 'bg-amber-400 alarm-blink' : 'bg-emerald-400 led-pulse'
            }`}
          />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
            Topología End-to-End · Plano L3 vs Plano Óptico GPON
          </span>
        </div>

        <button
          type="button"
          onClick={() => setUplinkCut((prev) => !prev)}
          className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-all cursor-pointer ${
            uplinkCut
              ? 'border-red-500/60 bg-red-500/15 text-red-300 hover:bg-red-500/25'
              : 'border-[#1F2937] bg-[#111827] text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300'
          }`}
        >
          {uplinkCut ? (
            <>
              <AlertTriangle className="h-3.5 w-3.5 text-red-400" />
              Corte Uplink NE40E ↔ MA5800 activo (Restaurar)
            </>
          ) : (
            <>
              <Radio className="h-3.5 w-3.5 text-cyan-400" />
              Simular caída enlace NE40E ↔ MA5800
            </>
          )}
        </button>
      </div>

      <div className="w-full overflow-x-auto pb-1">
        <svg
          viewBox="0 0 980 230"
          className="h-auto w-full min-w-[680px]"
          role="img"
          aria-label="Topología de red GPON desde Core MPLS pasando por Huawei NE40E, Huawei MA5800, ODN hasta ONT"
        >
          <defs>
            <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="ponGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#34D399" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Domain background zones */}
          <rect
            x="10"
            y="12"
            width="385"
            height="172"
            rx="12"
            fill="#06B6D4"
            fillOpacity="0.04"
            stroke="#06B6D4"
            strokeOpacity="0.22"
            strokeDasharray="4 4"
          />
          <text x="24" y="32" fill="#06B6D4" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="600">
            DOMINIO IP / CAPA 3 (ENRUTAMIENTO &amp; BNG)
          </text>

          <rect
            x="418"
            y="12"
            width="552"
            height="172"
            rx="12"
            fill="#10B981"
            fillOpacity="0.04"
            stroke="#10B981"
            strokeOpacity="0.24"
            strokeDasharray="4 4"
          />
          <text x="432" y="32" fill="#10B981" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="600">
            DOMINIO ACCESO ÓPTICO GPON (CAPA 2 / FÍSICA PASIVA)
          </text>

          {/* LINK 1: Core -> NE40E */}
          <line x1="154" y1="106" x2="218" y2="106" stroke="#1F2937" strokeWidth="6" strokeLinecap="round" />
          <line
            x1="154"
            y1="106"
            x2="218"
            y2="106"
            stroke="#06B6D4"
            strokeWidth="2.5"
            className="fiber-flow-right"
          />
          <text x="186" y="93" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
            100GE
          </text>

          {/* LINK 2: NE40E -> MA5800 (Uplink) */}
          <line x1="378" y1="106" x2="442" y2="106" stroke="#1F2937" strokeWidth="6" strokeLinecap="round" />
          {uplinkCut ? (
            <g>
              <line
                x1="378"
                y1="106"
                x2="442"
                y2="106"
                stroke="#EF4444"
                strokeWidth="2.5"
                strokeDasharray="5 5"
              />
              <circle cx="410" cy="106" r="12" fill="#0B0F19" stroke="#EF4444" strokeWidth="2" />
              <line x1="404" y1="100" x2="416" y2="112" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="416" y1="100" x2="404" y2="112" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
              <text
                x="410"
                y="84"
                textAnchor="middle"
                fill="#EF4444"
                fontSize="10"
                fontFamily="JetBrains Mono"
                fontWeight="700"
              >
                LINK DOWN
              </text>
            </g>
          ) : (
            <g>
              <line
                x1="378"
                y1="106"
                x2="442"
                y2="106"
                stroke="#06B6D4"
                strokeWidth="2.5"
                className="fiber-flow-right"
              />
              <text x="410" y="93" textAnchor="middle" fill="#06B6D4" fontSize="9.5" fontFamily="JetBrains Mono">
                Eth-Trunk
              </text>
            </g>
          )}

          {/* LINK 3: MA5800 -> ODN (1490/1310 optical ALWAYS UP) */}
          <line x1="604" y1="106" x2="668" y2="106" stroke="#1F2937" strokeWidth="6" strokeLinecap="round" />
          <line
            x1="604"
            y1="106"
            x2="668"
            y2="106"
            stroke="#10B981"
            strokeWidth="2.8"
            className="fiber-flow-right"
          />
          <text x="636" y="92" textAnchor="middle" fill="#10B981" fontSize="9.5" fontFamily="JetBrains Mono">
            1490/1310
          </text>

          {/* LINK 4: ODN -> ONT (Optical ALWAYS UP) */}
          <line x1="782" y1="106" x2="836" y2="106" stroke="#1F2937" strokeWidth="6" strokeLinecap="round" />
          <line
            x1="782"
            y1="106"
            x2="836"
            y2="106"
            stroke="#10B981"
            strokeWidth="2.8"
            className="fiber-flow-right"
          />
          <text x="809" y="92" textAnchor="middle" fill="#10B981" fontSize="9.5" fontFamily="JetBrains Mono">
            Drop
          </text>

          {/* NODE 1: Core / MPLS */}
          <g transform="translate(24, 58)">
            <rect width="130" height="96" rx="10" fill="#111827" stroke="#334155" strokeWidth="1.5" />
            <circle cx="114" cy="16" r="4" fill="#06B6D4" />
            <text x="14" y="24" fill="#06B6D4" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
              CORE / MPLS
            </text>
            <text x="14" y="45" fill="#F8FAFC" fontSize="12.5" fontWeight="700">
              Backbone IP
            </text>
            <text x="14" y="64" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
              BGP · Tránsito
            </text>
            <text x="14" y="80" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
              CDN · IXP
            </text>
          </g>

          {/* NODE 2: Huawei NE40E */}
          <g transform="translate(218, 52)">
            <rect
              width="160"
              height="108"
              rx="10"
              fill="#111827"
              stroke={uplinkCut ? '#F59E0B' : '#06B6D4'}
              strokeWidth="1.8"
            />
            <circle cx="144" cy="16" r="4.5" fill={uplinkCut ? '#F59E0B' : '#10B981'} />
            <text x="14" y="24" fill="#06B6D4" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
              BNG / CAPA 3
            </text>
            <text x="14" y="45" fill="#F8FAFC" fontSize="13.5" fontWeight="800">
              Huawei NE40E
            </text>
            <text x="14" y="65" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono">
              PPPoE / IPoE
            </text>
            <text x="14" y="80" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
              RADIUS · CGNAT
            </text>
            <text x="14" y="95" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
              Políticas QoS
            </text>
          </g>

          {/* NODE 3: Huawei MA5800 */}
          <g transform="translate(442, 52)">
            <rect
              width="162"
              height="108"
              rx="10"
              fill="#111827"
              stroke={uplinkCut ? '#F59E0B' : '#10B981'}
              strokeWidth="1.8"
            />
            <circle cx="146" cy="16" r="4.5" fill="#10B981" />
            <text x="14" y="24" fill="#10B981" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
              OLT / CAPA 2
            </text>
            <text x="14" y="45" fill="#F8FAFC" fontSize="13.5" fontWeight="800">
              Huawei MA5800
            </text>
            <text x="14" y="65" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono">
              VLANs QinQ
            </text>
            <text x="14" y="80" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
              SFP GPON B+/C+
            </text>
            <text x="14" y="95" fill="#10B981" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="600">
              Láser PON: TX ON
            </text>
          </g>

          {/* NODE 4: ODN */}
          <g transform="translate(668, 58)">
            <rect width="114" height="96" rx="10" fill="#111827" stroke="#334155" strokeWidth="1.5" />
            <text x="57" y="24" textAnchor="middle" fill="#F59E0B" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
              ODN PASIVA
            </text>
            {/* Splitter triangle */}
            <polygon points="35,44 79,34 79,68 35,58" fill="#10B981" fillOpacity="0.16" stroke="#10B981" strokeWidth="1.5" />
            <text x="57" y="55" textAnchor="middle" fill="#E2E8F0" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">
              1:N
            </text>
            <text x="57" y="84" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
              ODF · Splitters
            </text>
          </g>

          {/* NODE 5: ONT */}
          <g transform="translate(836, 54)">
            <rect
              width="124"
              height="104"
              rx="10"
              fill="#111827"
              stroke={uplinkCut ? '#F59E0B' : '#10B981'}
              strokeWidth="1.8"
            />
            <text x="12" y="23" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
              CLIENTE (CPE)
            </text>
            <text x="12" y="43" fill="#F8FAFC" fontSize="13.5" fontWeight="800">
              ONT GPON
            </text>
            {/* LEDs */}
            <circle cx="18" cy="64" r="4" fill="#10B981" />
            <text x="28" y="68" fill="#10B981" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="600">
              PON: VERDE FIJO
            </text>
            <circle cx="18" cy="84" r="4" fill={uplinkCut ? '#EF4444' : '#06B6D4'} />
            <text
              x="28"
              y="88"
              fill={uplinkCut ? '#F87171' : '#38BDF8'}
              fontSize="9.5"
              fontFamily="JetBrains Mono"
              fontWeight="600"
            >
              {uplinkCut ? 'INET: SIN IP' : 'INET: ONLINE'}
            </text>
          </g>

          {/* Footer telemetry bar inside SVG */}
          <rect x="10" y="196" width="960" height="26" rx="6" fill="#111827" stroke="#1F2937" />
          <text
            x="24"
            y="213"
            fill={uplinkCut ? '#FBBF24' : '#94A3B8'}
            fontSize="10.5"
            fontFamily="JetBrains Mono"
          >
            {uplinkCut
              ? 'DIAGNÓSTICO EN VIVO: Uplink caído -> Sesión PPPoE/IPoE DOWN en NE40E | Portadora 1490 nm activa desde MA5800 -> ONT mantiene luz PON verde.'
              : 'OPERACIÓN NOMINAL: Portadora óptica 1490/1310 nm sincronizada en MA5800 | Tramas QinQ entregadas al BNG NE40E con sesión IP activa.'}
          </text>
        </svg>
      </div>

      {uplinkCut && (
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200 animate-reveal">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
          <span>
            Observación clave: el láser PON depende exclusivamente del módulo SFP de la <strong className="font-mono text-white">MA5800</strong>; la pérdida de salida hacia el <strong className="font-mono text-white">NE40E</strong> corta IP/navegación sin generar alarma LOS óptica.
          </span>
        </div>
      )}
    </div>
  );
}
