import { ArrowRight, Cable, Cpu, GitBranch, Layers, RadioTower, Server } from 'lucide-react';

export function CentralSfpVisual() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {/* Uplink Card */}
      <div className="rounded-xl border border-cyan-500/30 bg-[#0B0F19]/90 p-4">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-cyan-300">
            <Server className="h-4 w-4" />
            Uplink → NE40E (Placas MPLA / MPLB)
          </span>
          <span className="rounded bg-blue-500/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-blue-300">
            DÚPLEX · 2 HILOS
          </span>
        </div>
        <div className="space-y-2 font-mono text-xs text-slate-300">
          <div className="flex items-center justify-between rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2">
            <span className="text-slate-400">Transceiver</span>
            <span className="font-semibold text-cyan-200">SFP+ 10GBASE-LR / ER</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2">
            <span className="text-slate-400">Agregación</span>
            <span className="font-semibold text-slate-100">Eth-Trunk LACP</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2">
            <span className="text-slate-400">Patchcord</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-300">
              <span className="h-2.5 w-2.5 rounded-sm bg-blue-500" />
              LC/UPC Azul (Tx + Rx)
            </span>
          </div>
        </div>
      </div>

      {/* PON Card */}
      <div className="rounded-xl border border-emerald-500/30 bg-[#0B0F19]/90 p-4">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-emerald-300">
            <Cpu className="h-4 w-4" />
            Acceso PON → Calle (Placas GPHF / GPSF)
          </span>
          <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
            SÍMPLEX · 1 HILO
          </span>
        </div>
        <div className="space-y-2 font-mono text-xs text-slate-300">
          <div className="flex items-center justify-between rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2">
            <span className="text-slate-400">Transceiver</span>
            <span className="font-semibold text-emerald-200">SFP GPON Class B+ / C+</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2">
            <span className="text-slate-400">Operación</span>
            <span className="font-semibold text-slate-100">Bidireccional WDM (1490 / 1310)</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#1F2937] bg-[#111827] px-3 py-2">
            <span className="text-slate-400">Patchcord OLT→ODF</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
              <span className="h-2.5 w-2.5 rounded-sm bg-blue-500" />
              SC/UPC →
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
              SC/APC
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OdnWdmVisual() {
  const splitters = [
    { ratio: '1:8', loss: '~10.5 dB', bar: 'w-[48%]', tone: 'bg-emerald-500' },
    { ratio: '1:16', loss: '~13.5 dB', bar: 'w-[63%]', tone: 'bg-cyan-400' },
    { ratio: '1:32', loss: '~17.0 dB', bar: 'w-[80%]', tone: 'bg-amber-400' },
    { ratio: '1:64', loss: '~20.5 dB', bar: 'w-[96%]', tone: 'bg-red-500' },
  ];

  return (
    <div className="grid gap-3 md:grid-cols-12">
      <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/90 p-4 md:col-span-5">
        <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase text-cyan-300">
          <Cable className="h-4 w-4" />
          Multiplexación WDM · 1 Fibra (G.652D / G.657A)
        </div>
        <div className="space-y-2.5">
          <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-bold text-cyan-300">DOWNSTREAM ↓</span>
              <span className="rounded bg-[#0B0F19] px-2 py-0.5 font-bold text-cyan-200">1490 nm</span>
            </div>
            <p className="mt-1 font-mono text-[11px] text-slate-300">OLT → ONT · 2.488 Gbps · Más sensible a curvaturas</p>
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="font-bold text-emerald-300">UPSTREAM ↑</span>
              <span className="rounded bg-[#0B0F19] px-2 py-0.5 font-bold text-emerald-200">1310 nm</span>
            </div>
            <p className="mt-1 font-mono text-[11px] text-slate-300">ONT → OLT · 1.244 Gbps · Ráfagas TDMA</p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/90 p-4 md:col-span-7">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-xs font-bold uppercase text-amber-300">
            Atenuación Pasiva por Relación de División (PLC)
          </span>
          <span className="font-mono text-[11px] text-slate-400">Sin amplificación eléctrica</span>
        </div>
        <div className="space-y-2.5">
          {splitters.map((s) => (
            <div key={s.ratio} className="space-y-1">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-slate-200">Splitter {s.ratio}</span>
                <span className="font-semibold text-slate-300">{s.loss}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#1F2937]">
                <div className={`h-full rounded-full ${s.tone} ${s.bar}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function OntProvisioningVisual() {
  const etapas = [
    { num: '01', titulo: 'NAP (SC/APC)', sub: 'Boca splitter 1:8 / 1:16', accent: 'border-emerald-500/40 text-emerald-300' },
    { num: '02', titulo: 'Drop + Roseta', sub: 'G.657A · SC/APC verde', accent: 'border-cyan-500/40 text-cyan-300' },
    { num: '03', titulo: 'Sync 1490 nm', sub: 'Detección + Ranging', accent: 'border-cyan-500/40 text-cyan-300' },
    { num: '04', titulo: 'Auth SN / PLOAM', sub: 'Registro O5 en MA5800', accent: 'border-amber-500/40 text-amber-300' },
    { num: '05', titulo: 'OMCI Profiles', sub: 'lineprofile + srvprofile', accent: 'border-emerald-500/40 text-emerald-300' },
  ];

  return (
    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/90 p-4">
      <div className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
        Cadena de Acometida Física y Alta Lógica de la ONT
      </div>
      <div className="grid gap-2.5 sm:grid-cols-5">
        {etapas.map((etapa, idx) => (
          <div key={etapa.num} className="relative flex flex-col justify-between rounded-lg border border-[#1F2937] bg-[#111827] p-3">
            <div className="flex items-center justify-between">
              <span className={`font-mono text-[11px] font-bold ${etapa.accent.split(' ')[1]}`}>{etapa.num}</span>
              {idx < etapas.length - 1 && <ArrowRight className="hidden h-3.5 w-3.5 text-slate-600 sm:block" />}
            </div>
            <div className="mt-2 font-mono text-xs font-bold text-slate-100">{etapa.titulo}</div>
            <div className="mt-1 text-[11px] text-slate-400">{etapa.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DiagnosticBranchesVisual() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <div className="rounded-xl border border-red-500/40 bg-red-950/15 p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-red-300">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500 alarm-blink" />
            Rama Física (Capa 1)
          </span>
          <span className="rounded bg-red-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-red-300">
            LOS ROJO / dBm MAL
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
          {['Patchcord', 'Roseta SC/APC', 'Cable Drop', 'Boca NAP', 'Troncal', 'SFP OLT'].map((item) => (
            <span key={item} className="rounded-md border border-red-500/30 bg-[#0B0F19] px-2.5 py-1 text-red-200">
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/15 p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-emerald-300">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 led-pulse" />
            Rama Lógica (Capas 2 y 3)
          </span>
          <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
            PON VERDE / dBm OK
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
          {['Estado ONT (O5)', 'service-port', 'VLAN QinQ', 'Perfil DBA/Vel', 'Sesión BNG NE40E', 'RADIUS'].map((item) => (
            <span key={item} className="rounded-md border border-emerald-500/30 bg-[#0B0F19] px-2.5 py-1 text-emerald-200">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LogicalStackVisual() {
  const nodos = [
    { titulo: 'LAN / WiFi', sub: 'Tráfico cliente', color: 'border-slate-600 text-slate-200' },
    { titulo: 'GEM / T-CONT', sub: 'Mapeo + DBA', color: 'border-emerald-500/40 text-emerald-300' },
    { titulo: 'Service-Port', sub: 'C-VLAN + S-VLAN QinQ', color: 'border-cyan-500/50 text-cyan-300' },
    { titulo: 'Uplink MA5800', sub: 'Eth-Trunk 10GE', color: 'border-cyan-500/40 text-cyan-200' },
    { titulo: 'NE40E (BNG)', sub: 'PPPoE/IPoE + RADIUS', color: 'border-amber-500/50 text-amber-300' },
  ];

  return (
    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/90 p-4">
      <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">
        <Layers className="h-4 w-4" />
        Flujo Lógico de Encapsulación GPON → QinQ → BNG
      </div>
      <div className="grid gap-2 sm:grid-cols-5">
        {nodos.map((n, i) => (
          <div key={n.titulo} className={`rounded-lg border bg-[#111827] p-3 ${n.color.split(' ')[0]}`}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-slate-500">HOP 0{i + 1}</span>
              {i < nodos.length - 1 && <GitBranch className="h-3 w-3 text-slate-600" />}
            </div>
            <div className={`mt-1.5 font-mono text-xs font-bold ${n.color.split(' ')[1]}`}>{n.titulo}</div>
            <div className="mt-1 text-[11px] text-slate-400">{n.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DwdmTransportVisual() {
  const tramos = [
    { nodo: 'MA5800', rol: 'Nodo Remoto / OLT', detalle: 'Árboles GPON locales', badge: 'PON OK', badgeTone: 'text-emerald-300 bg-emerald-500/15' },
    { nodo: 'DWDM / OTN', rol: 'Ciena 6500 · OSN 9800', detalle: 'Transponder λ 10G/100G', badge: 'TRANSPORTE', badgeTone: 'text-amber-300 bg-amber-500/15' },
    { nodo: 'Fibra Interurbana', rol: 'Anillo / Troncal Larga Dist.', detalle: 'Múltiples lambdas', badge: 'BACKHAUL', badgeTone: 'text-cyan-300 bg-cyan-500/15' },
    { nodo: 'Huawei NE40E', rol: 'Central / BNG L3', detalle: 'Terminación sesiones IP', badge: 'CORE BNG', badgeTone: 'text-cyan-300 bg-cyan-500/15' },
  ];

  return (
    <div className="rounded-xl border border-[#1F2937] bg-[#0B0F19]/90 p-4">
      <div className="mb-3 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
        <RadioTower className="h-4 w-4" />
        Cadena de Transporte Óptico Interurbano (OLT Remota → Central)
      </div>
      <div className="grid gap-2.5 sm:grid-cols-4">
        {tramos.map((t) => (
          <div key={t.nodo} className="rounded-lg border border-[#1F2937] bg-[#111827] p-3">
            <span className={`inline-block rounded px-2 py-0.5 font-mono text-[10px] font-bold ${t.badgeTone}`}>
              {t.badge}
            </span>
            <div className="mt-2 font-mono text-sm font-bold text-slate-100">{t.nodo}</div>
            <div className="text-xs font-medium text-slate-300">{t.rol}</div>
            <div className="mt-1 font-mono text-[11px] text-slate-400">{t.detalle}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
