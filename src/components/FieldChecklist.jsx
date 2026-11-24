import { useState } from 'react';
import { Check, ClipboardCheck, RotateCcw, ShieldCheck } from 'lucide-react';

const PASOS_PROTOCOLO = [
  {
    id: 1,
    codigo: 'PASO 01',
    titulo: 'Inspección visual, radios de curvatura y limpieza de conectores',
    detalle:
      'Revisar estado físico de patchcord, roseta SC/APC y cable drop (descartar macrocurvaturas o prensados). Aplicar limpieza en seco con lápiz One-Click antes de reconectar.',
    criterio: 'Conectores SC/APC limpios · Sin dobleces críticos',
  },
  {
    id: 2,
    codigo: 'PASO 02',
    titulo: 'Medición objetiva de potencia óptica en dBm',
    detalle:
      'Conectar Optical Power Meter calibrado en 1490 nm en la roseta (y en puerto de NAP si la lectura está degradada). Registrar valor numérico exacto.',
    criterio: 'Rango objetivo: -15 a -24 dBm (No dejar < -27 dBm)',
  },
  {
    id: 3,
    codigo: 'PASO 03',
    titulo: 'Acotamiento de alcance de la falla',
    detalle:
      'Determinar si el incidente afecta únicamente a 1 domicilio, a todos los clientes de una caja NAP o a todo un puerto PON / nodo OLT completo.',
    criterio: '1 cliente vs. NAP completa vs. Puerto PON / OLT',
  },
  {
    id: 4,
    codigo: 'PASO 04',
    titulo: 'Validación lógica con NOC (service-port y sesión NE40E)',
    detalle:
      'Con capa física validada y LED PON verde fijo, solicitar al NOC control de aprovisionamiento OMCI, VLAN QinQ en service-port (MA5800) y sesión PPPoE/IPoE en NE40E.',
    criterio: 'ONT Online (O5) · Service-Port UP · Sesión BNG activa',
  },
];

export default function FieldChecklist() {
  const [checkedIds, setCheckedIds] = useState([]);

  const togglePaso = (id) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const completados = checkedIds.length;
  const total = PASOS_PROTOCOLO.length;
  const porcentaje = Math.round((completados / total) * 100);
  const protocoloCompleto = completados === total;

  return (
    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/95 p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <ClipboardCheck className="h-5 w-5 text-emerald-400" />
          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
              Checklist Operativo de Campo · Protocolo Obligatorio
            </h3>
            <p className="text-xs text-slate-400">
              Tildar cada paso en orden antes de cambiar ONT o solicitar recableado de acometida.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="font-mono text-xs font-bold text-slate-300">
            Progreso:{' '}
            <span className={protocoloCompleto ? 'text-emerald-400' : 'text-cyan-400'}>
              {completados}/{total} ({porcentaje}%)
            </span>
          </div>
          {completados > 0 && (
            <button
              type="button"
              onClick={() => setCheckedIds([])}
              className="inline-flex items-center gap-1 rounded-md border border-[#1F2937] bg-[#111827] px-2.5 py-1 font-mono text-[11px] text-slate-400 hover:border-slate-600 hover:text-slate-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reiniciar
            </button>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-[#1F2937]">
        <div
          className={`h-full transition-all duration-300 ${
            protocoloCompleto ? 'bg-emerald-500' : 'bg-cyan-400'
          }`}
          style={{ width: `${porcentaje}%` }}
        />
      </div>

      {/* Interactive Checklist Steps */}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {PASOS_PROTOCOLO.map((paso) => {
          const isChecked = checkedIds.includes(paso.id);
          return (
            <button
              key={paso.id}
              type="button"
              onClick={() => togglePaso(paso.id)}
              aria-pressed={isChecked}
              className={`group flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                isChecked
                  ? 'border-emerald-500/50 bg-emerald-500/10'
                  : 'border-[#1F2937] bg-[#111827] hover:border-cyan-500/40 hover:bg-[#111827]/90'
              }`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-all ${
                  isChecked
                    ? 'border-emerald-400 bg-emerald-500 text-[#0B0F19]'
                    : 'border-slate-600 bg-[#0B0F19] text-transparent group-hover:border-cyan-400'
                }`}
              >
                <Check className="h-4 w-4 stroke-[3]" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isChecked ? 'text-emerald-300' : 'text-cyan-400'
                    }`}
                  >
                    {paso.codigo}
                  </span>
                  {isChecked && (
                    <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                      VERIFICADO
                    </span>
                  )}
                </div>
                <div
                  className={`mt-0.5 text-sm font-semibold ${
                    isChecked ? 'text-emerald-100' : 'text-slate-100'
                  }`}
                >
                  {paso.titulo}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{paso.detalle}</p>
                <div className="mt-2 rounded bg-[#0B0F19]/90 px-2 py-1 font-mono text-[11px] text-slate-300">
                  {paso.criterio}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {protocoloCompleto && (
        <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-4 py-3 text-sm text-emerald-200 animate-reveal">
          <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-400" />
          <span>
            <strong className="font-mono text-emerald-300">PROTOCOLO DE INTERVENCIÓN COMPLETO (4/4):</strong> Diagnóstico respaldado con evidencia física y lógica. Listo para resolución en campo o escalamiento preciso al NOC.
          </span>
        </div>
      )}
    </div>
  );
}
