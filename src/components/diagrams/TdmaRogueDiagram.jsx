import { useState } from 'react';
import { AlertOctagon, ShieldCheck, Zap } from 'lucide-react';

export default function TdmaRogueDiagram() {
  const [rogueActive, setRogueActive] = useState(false);

  return (
    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/90 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              rogueActive ? 'bg-red-500 alarm-blink' : 'bg-emerald-400 led-pulse'
            }`}
          />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
            Multiplexación WDM · Broadcast 1490 nm (AES-128) &amp; TDMA 1310 nm
          </span>
        </div>

        {/* Interactive Rogue ONT Switch */}
        <button
          type="button"
          role="switch"
          aria-checked={rogueActive}
          onClick={() => setRogueActive((prev) => !prev)}
          className={`inline-flex items-center gap-2.5 rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
            rogueActive
              ? 'border-red-500 bg-red-500/20 text-red-200 shadow-[0_0_20px_rgba(239,68,68,0.25)]'
              : 'border-[#374151] bg-[#111827] text-slate-200 hover:border-red-500/60 hover:text-red-300'
          }`}
        >
          <Zap className={`h-4 w-4 ${rogueActive ? 'text-red-400 alarm-blink' : 'text-amber-400'}`} />
          <span>Simular Rogue ONT</span>
          <span
            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
              rogueActive ? 'bg-red-500' : 'bg-slate-700'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                rogueActive ? 'translate-x-4.5' : 'translate-x-1'
              }`}
            />
          </span>
        </button>
      </div>

      <div className="w-full overflow-x-auto pb-1">
        <svg
          viewBox="0 0 980 285"
          className="h-auto w-full min-w-[680px]"
          role="img"
          aria-label="Animación de GPON Broadcast 1490 nm y TDMA 1310 nm con simulación de Rogue ONT"
        >
          {/* OLT MA5800 Block */}
          <g transform="translate(18, 56)">
            <rect
              width="165"
              height="168"
              rx="12"
              fill="#111827"
              stroke={rogueActive ? '#EF4444' : '#10B981'}
              strokeWidth="2"
            />
            <text x="14" y="26" fill="#06B6D4" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
              PUERTO PON 0/1/0
            </text>
            <text x="14" y="48" fill="#F8FAFC" fontSize="14" fontWeight="800">
              OLT MA5800
            </text>

            {/* TX 1490 */}
            <rect x="14" y="64" width="137" height="34" rx="6" fill="#06B6D4" fillOpacity="0.12" stroke="#06B6D4" strokeOpacity="0.4" />
            <text x="22" y="80" fill="#22D3EE" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="700">
              TX 1490 nm (DS)
            </text>
            <text x="22" y="92" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono">
              Broadcast · AES-128
            </text>

            {/* RX 1310 */}
            <rect
              x="14"
              y="108"
              width="137"
              height="44"
              rx="6"
              fill={rogueActive ? '#EF4444' : '#10B981'}
              fillOpacity={rogueActive ? '0.2' : '0.12'}
              stroke={rogueActive ? '#EF4444' : '#10B981'}
              strokeOpacity="0.6"
            />
            <text
              x="22"
              y="125"
              fill={rogueActive ? '#FCA5A5' : '#34D399'}
              fontSize="9.5"
              fontFamily="JetBrains Mono"
              fontWeight="700"
            >
              RX 1310 nm (US)
            </text>
            <text
              x="22"
              y="141"
              fill={rogueActive ? '#EF4444' : '#CBD5E1'}
              fontSize="9"
              fontFamily="JetBrains Mono"
              fontWeight="700"
            >
              {rogueActive ? 'ALARM: COLISIÓN!' : 'TDMA SYNC: OK'}
            </text>
          </g>

          {/* TRUNK FIBER: OLT <-> SPLITTER */}
          {/* Downstream 1490 nm lane (Top) */}
          <line x1="183" y1="112" x2="498" y2="112" stroke="#06B6D4" strokeOpacity="0.25" strokeWidth="8" />
          <line x1="183" y1="112" x2="498" y2="112" stroke="#06B6D4" strokeWidth="2.5" className="fiber-flow-right" />
          <text x="340" y="96" textAnchor="middle" fill="#22D3EE" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="700">
            1490 nm ↓ BROADCAST (GEM 1 · GEM 2 · GEM 3)
          </text>

          {/* Animated DS broadcast frames */}
          <g>
            <rect x="210" y="103" width="38" height="18" rx="4" fill="#0891B2" stroke="#22D3EE">
              <animate attributeName="x" from="188" to="458" dur="2.6s" repeatCount="indefinite" />
            </rect>
            <text x="229" y="115" textAnchor="middle" fill="#ECFEFF" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">
              AES
              <animate attributeName="x" from="207" to="477" dur="2.6s" repeatCount="indefinite" />
            </text>
          </g>

          {/* Upstream 1310 nm lane (Bottom) */}
          <line
            x1="183"
            y1="168"
            x2="498"
            y2="168"
            stroke={rogueActive ? '#EF4444' : '#10B981'}
            strokeOpacity={rogueActive ? '0.45' : '0.22'}
            strokeWidth={rogueActive ? '12' : '8'}
          />

          {rogueActive ? (
            <g>
              {/* Continuous red Rogue laser crushing upstream */}
              <line x1="183" y1="168" x2="498" y2="168" stroke="#EF4444" strokeWidth="5" />
              <line x1="183" y1="168" x2="498" y2="168" stroke="#FCA5A5" strokeWidth="2" className="fiber-flow-fast" />
              <rect x="218" y="182" width="248" height="22" rx="4" fill="#7F1D1D" stroke="#EF4444" />
              <text
                x="342"
                y="196"
                textAnchor="middle"
                fill="#FECACA"
                fontSize="9.5"
                fontFamily="JetBrains Mono"
                fontWeight="700"
              >
                LÁSER CONTINUO 1310 nm — PISA RÁFAGAS
              </text>
            </g>
          ) : (
            <g>
              {/* Ordered TDMA burst slots */}
              <line x1="183" y1="168" x2="498" y2="168" stroke="#10B981" strokeWidth="2" strokeDasharray="3 6" />
              {/* Slot ONT 1 */}
              <g>
                <rect x="440" y="158" width="44" height="20" rx="4" fill="#065F46" stroke="#10B981">
                  <animate attributeName="x" from="454" to="190" dur="3s" begin="0s" repeatCount="indefinite" />
                </rect>
                <text x="462" y="171" textAnchor="middle" fill="#D1FAE5" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">
                  T1
                  <animate attributeName="x" from="476" to="212" dur="3s" begin="0s" repeatCount="indefinite" />
                </text>
              </g>
              {/* Slot ONT 2 */}
              <g>
                <rect x="440" y="158" width="44" height="20" rx="4" fill="#0E7490" stroke="#22D3EE">
                  <animate attributeName="x" from="454" to="190" dur="3s" begin="1s" repeatCount="indefinite" />
                </rect>
                <text x="462" y="171" textAnchor="middle" fill="#CFFAFE" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">
                  T2
                  <animate attributeName="x" from="476" to="212" dur="3s" begin="1s" repeatCount="indefinite" />
                </text>
              </g>
              {/* Slot ONT 3 */}
              <g>
                <rect x="440" y="158" width="44" height="20" rx="4" fill="#92400E" stroke="#F59E0B">
                  <animate attributeName="x" from="454" to="190" dur="3s" begin="2s" repeatCount="indefinite" />
                </rect>
                <text x="462" y="171" textAnchor="middle" fill="#FEF3C7" fontSize="8.5" fontFamily="JetBrains Mono" fontWeight="700">
                  T3
                  <animate attributeName="x" from="476" to="212" dur="3s" begin="2s" repeatCount="indefinite" />
                </text>
              </g>
              <text x="340" y="196" textAnchor="middle" fill="#34D399" fontSize="10" fontFamily="JetBrains Mono" fontWeight="700">
                1310 nm ↑ VENTANAS TDMA SIN COLISIÓN (T1 | T2 | T3)
              </text>
            </g>
          )}

          {/* PASSIVE SPLITTER */}
          <g transform="translate(498, 92)">
            <polygon
              points="0,24 88,0 88,96 0,72"
              fill="#111827"
              stroke={rogueActive ? '#EF4444' : '#F59E0B'}
              strokeWidth="2"
            />
            <text x="46" y="44" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="JetBrains Mono" fontWeight="700">
              SPLITTER
            </text>
            <text x="46" y="61" textAnchor="middle" fill="#F59E0B" fontSize="10" fontFamily="JetBrains Mono">
              PASIVO
            </text>
          </g>

          {/* BRANCHES: Splitter -> 3 ONTs */}
          {/* Branch 1 -> ONT 1 */}
          <path d="M586 112 C645 112, 650 56, 738 56" fill="none" stroke="#06B6D4" strokeWidth="2" className="fiber-flow-right" />
          <path
            d="M586 120 C645 120, 650 66, 738 66"
            fill="none"
            stroke={rogueActive ? '#64748B' : '#10B981'}
            strokeWidth="2"
            strokeDasharray={rogueActive ? '4 6' : '6 10'}
            className={rogueActive ? '' : 'fiber-flow-left'}
          />

          {/* Branch 2 -> ONT 2 (Rogue culprit) */}
          <line x1="586" y1="136" x2="738" y2="136" stroke="#06B6D4" strokeWidth="2" className="fiber-flow-right" />
          <line
            x1="586"
            y1="146"
            x2="738"
            y2="146"
            stroke={rogueActive ? '#EF4444' : '#22D3EE'}
            strokeWidth={rogueActive ? '5' : '2'}
            className={rogueActive ? '' : 'fiber-flow-left'}
          />

          {/* Branch 3 -> ONT 3 */}
          <path d="M586 160 C645 160, 650 218, 738 218" fill="none" stroke="#06B6D4" strokeWidth="2" className="fiber-flow-right" />
          <path
            d="M586 168 C645 168, 650 228, 738 228"
            fill="none"
            stroke={rogueActive ? '#64748B' : '#F59E0B'}
            strokeWidth="2"
            strokeDasharray={rogueActive ? '4 6' : '6 10'}
            className={rogueActive ? '' : 'fiber-flow-left'}
          />

          {/* ONT 1 */}
          <g transform="translate(738, 22)">
            <rect
              width="224"
              height="68"
              rx="10"
              fill="#111827"
              stroke={rogueActive ? '#F59E0B' : '#10B981'}
              strokeWidth="1.6"
            />
            <circle cx="206" cy="18" r="4.5" fill={rogueActive ? '#EF4444' : '#10B981'} />
            <text x="14" y="24" fill="#F8FAFC" fontSize="12" fontWeight="700">
              ONT #1 · Cliente A
            </text>
            <text x="14" y="42" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
              Turno TDMA: Slot T1
            </text>
            <text
              x="14"
              y="58"
              fill={rogueActive ? '#FBBF24' : '#34D399'}
              fontSize="9.5"
              fontFamily="JetBrains Mono"
              fontWeight="700"
            >
              {rogueActive ? 'DEGRADADA / SIN SINCRONISMO US' : 'ONLINE · RÁFAGA LIMPIA'}
            </text>
          </g>

          {/* ONT 2 (ROGUE CANDIDATE) */}
          <g transform="translate(738, 106)">
            <rect
              width="224"
              height="68"
              rx="10"
              fill={rogueActive ? '#450A0A' : '#111827'}
              stroke={rogueActive ? '#EF4444' : '#06B6D4'}
              strokeWidth={rogueActive ? '2.4' : '1.6'}
            />
            <circle
              cx="206"
              cy="18"
              r="5"
              fill={rogueActive ? '#EF4444' : '#10B981'}
              className={rogueActive ? 'alarm-blink' : ''}
            />
            <text x="14" y="24" fill="#F8FAFC" fontSize="12" fontWeight="700">
              ONT #2 · Cliente B
            </text>
            <text
              x="14"
              y="42"
              fill={rogueActive ? '#FCA5A5' : '#94A3B8'}
              fontSize="9.5"
              fontFamily="JetBrains Mono"
              fontWeight={rogueActive ? '700' : '400'}
            >
              {rogueActive ? 'ROGUE ONT · LÁSER CW TRABADO!' : 'Turno TDMA: Slot T2'}
            </text>
            <text
              x="14"
              y="58"
              fill={rogueActive ? '#EF4444' : '#22D3EE'}
              fontSize="9.5"
              fontFamily="JetBrains Mono"
              fontWeight="700"
            >
              {rogueActive ? 'TX 1310 nm CONTINUO (100%)' : 'ONLINE · RÁFAGA LIMPIA'}
            </text>
          </g>

          {/* ONT 3 */}
          <g transform="translate(738, 190)">
            <rect
              width="224"
              height="68"
              rx="10"
              fill="#111827"
              stroke={rogueActive ? '#F59E0B' : '#F59E0B'}
              strokeOpacity={rogueActive ? '0.9' : '0.5'}
              strokeWidth="1.6"
            />
            <circle cx="206" cy="18" r="4.5" fill={rogueActive ? '#EF4444' : '#10B981'} />
            <text x="14" y="24" fill="#F8FAFC" fontSize="12" fontWeight="700">
              ONT #3 · Cliente C
            </text>
            <text x="14" y="42" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono">
              Turno TDMA: Slot T3
            </text>
            <text
              x="14"
              y="58"
              fill={rogueActive ? '#FBBF24' : '#34D399'}
              fontSize="9.5"
              fontFamily="JetBrains Mono"
              fontWeight="700"
            >
              {rogueActive ? 'DEGRADADA / SIN SINCRONISMO US' : 'ONLINE · RÁFAGA LIMPIA'}
            </text>
          </g>
        </svg>
      </div>

      <div
        className={`mt-3 flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs sm:text-sm transition-colors ${
          rogueActive
            ? 'border-red-500/40 bg-red-500/10 text-red-200'
            : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
        }`}
      >
        {rogueActive ? (
          <>
            <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>
              <strong className="font-mono text-red-300">ESTADO CRÍTICO (ROGUE ONT):</strong> La ONT #2 quedó emitiendo luz continua en <span className="font-mono">1310 nm</span> sin respetar su ventana TDMA. El receptor de la OLT recibe interferencia permanente y caen también las ONT #1 y #3 del mismo árbol.
            </span>
          </>
        ) : (
          <>
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <span>
              <strong className="font-mono text-emerald-300">TDMA NOMINAL:</strong> En bajada (<span className="font-mono">1490 nm</span>) todas reciben el Broadcast cifrado con AES-128; en subida (<span className="font-mono">1310 nm</span>) cada ONT dispara su láser solo en el microsegundo asignado por la OLT.
            </span>
          </>
        )}
      </div>
    </div>
  );
}
