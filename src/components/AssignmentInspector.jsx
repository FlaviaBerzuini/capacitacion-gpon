import { useState } from 'react';
import {
  CheckCircle2,
  FileSpreadsheet,
  FolderDown,
  Image as ImageIcon,
  Info,
  MousePointerClick,
  Search,
  ZoomIn,
} from 'lucide-react';
import { ASIGNACIONES_ARCHIVOS, IMAGENES_ASIGNACIONES } from '../data/recursos';
import ResourceButton from './ResourceButton';
import FileViewerModal from './FileViewerModal';
import ImageLightbox from './ImageLightbox';

const CASOS_ASIGNACION = {
  ADEFO: {
    sigla: 'ADEFO',
    tituloCaso: 'Caso Real · 2023-ADEFO-1278/0',
    subtitulo: 'Asignación de Fibra Óptica para recurso GPON / FTTH en central',
    colorAccent: 'emerald',
    resumenTabla: 'Cabecera / Recurso Óptico FTTH',
    campos: [
      {
        id: 'adefo-orden',
        columna: 'N° de Orden',
        valor: '2023-ADEFO-1278/0',
        categoria: 'Identificador',
        explicacion:
          'Estructura estándar Año (2023) - Tipo (ADEFO: Asignación de Fibra Óptica) - Número correlativo (1278) / Versión (/0 = emisión original; /1 o /2 indica modificación o reasignación).',
        verificacion: 'Confirmar siempre trabajar con la última versión vigente (/0, /1, /2) para evitar usar pelos liberados.',
      },
      {
        id: 'adefo-cable',
        columna: 'Cable de Fibra',
        valor: 'RCRZ4',
        categoria: 'Planta Externa',
        explicacion:
          'Código unívoco del cable troncal de fibra óptica que sale desde la central hacia la zona de distribución. Identifica el tendido exacto dentro del ODF/ROM.',
        verificacion: 'Cotejar el rotulado físico del cable RCRZ4 en el bastidor ODF antes de intervenir.',
      },
      {
        id: 'adefo-pelos',
        columna: 'Pelos Asignados',
        valor: '127 y 128',
        categoria: 'Fibras Activas',
        explicacion:
          'Indica los hilos físicos exactos reservados dentro del cable RCRZ4 (tubo/buffer correspondiente según código de colores EIA/TIA-598).',
        verificacion: 'Validar que los pelos 127 y 128 coincidan con las posiciones rotuladas en la bandeja del ROM.',
      },
      {
        id: 'adefo-equipo',
        columna: 'Equipo / Sala / ROM / Puerto',
        valor: 'MA5800 · Sala OLT · ROM ODF · Puerto GPON',
        categoria: 'Terminación Central',
        explicacion:
          'Define el punto exacto de parcheo en central: chasis de la OLT Huawei MA5800, sala técnica, posición en el repartidor óptico (ROM/ODF) y puerto físico donde conecta el patchcord SC/UPC → SC/APC.',
        verificacion: 'Comprobar que el puerto en placa GPHF/GPSF esté libre o coincida con la hoja de asignación.',
      },
    ],
    imagenes: IMAGENES_ASIGNACIONES.ADEFO,
    archivos: ASIGNACIONES_ARCHIVOS.ADEFO,
  },
  ADECIR: {
    sigla: 'ADECIR',
    tituloCaso: 'Caso Real · 2026-ADECIR-7200/0',
    subtitulo: 'Asignación de Circuito Corporativo Dedicado 100 MB',
    colorAccent: 'cyan',
    resumenTabla: 'Circuito Dedicado · Cliente Corporativo Crítico',
    campos: [
      {
        id: 'adecir-orden',
        columna: 'Orden / Servicio',
        valor: '2026-ADECIR-7200/0 · Enlace 100 MB',
        categoria: 'Circuito & SLA',
        explicacion:
          'Orden de circuito corporativo de 2026 versión /0 con ancho de banda garantizado de 100 MB. Al tratarse de ADECIR, involucra SLA empresarial crítico.',
        verificacion: 'No desconectar ni realizar pruebas disruptivas sin ventana coordinada con NOC Corporativo.',
      },
      {
        id: 'adecir-cliente',
        columna: 'Cliente / Referencia',
        valor: 'Triunfo Cooperativa / Citibank',
        categoria: 'Impacto Comercial',
        explicacion:
          'Identifica la razón social o entidad financiera/empresarial asociada al enlace. Permite dimensionar de inmediato la criticidad operativa del circuito.',
        verificacion: 'Corroborar el nombre del cliente y domicilio en la etiqueta física del patchcord y en el ticket.',
      },
      {
        id: 'adecir-equipo',
        columna: 'Router de Borde (H4)',
        valor: 'H4-ME-GPZ02',
        categoria: 'Equipo Capa 3',
        explicacion:
          'Nomenclatura interna de Huawei NE40E (prefijo H4 = router de borde/agregación, ME = región Mendoza, GPZ02 = nodo/central Godoy Cruz 02).',
        verificacion: 'Verificar el hostname físico en el rack antes de localizar el shelf y el slot.',
      },
      {
        id: 'adecir-posicion',
        columna: 'Posición Física',
        valor: 'shelf 0 · slot 8 · subslot 0 · puerto 3',
        categoria: 'Direccionamiento Hardware',
        explicacion:
          'Coordenada exacta de interfaz dentro del chasis NE40E (equivalente CLI a interfaz 8/0/3). Cada número elimina ambigüedad al parchear.',
        verificacion: 'Confirmar numeración de slot 8 y puerto 3 en el frente de la tarjeta antes de insertar el SFP.',
      },
      {
        id: 'adecir-placa',
        columna: 'Modelo de Placa',
        valor: 'LPUF-51',
        categoria: 'Hardware Tarjeta',
        explicacion:
          'Line Processing Unit (LPUF-51) del Huawei NE40E que aloja los subslots ópticos donde se conectan los módulos SFP/SFP+ del circuito.',
        verificacion: 'Validar compatibilidad del transceiver óptico (1G/10G, longitud de onda y distancia) con la LPUF-51.',
      },
      {
        id: 'adecir-rom',
        columna: 'Posición ROM',
        valor: '010803-119/120',
        categoria: 'Repartidor Óptico',
        explicacion:
          'Ubicación precisa en el Repartidor Óptico Modular (bastidor/fila/bandeja 010803, posiciones de acopladores 119 y 120 para Tx y Rx del par dúplex).',
        verificacion: 'Medir potencia y verificar limpieza con One-Click en las posiciones 119/120 del ROM.',
      },
      {
        id: 'adecir-cable',
        columna: 'Cable y Pelos',
        valor: 'Cable GPAZ10 · Pelos 9, 10',
        categoria: 'Planta Externa',
        explicacion:
          'Par de fibras dedicadas (pelos 9 y 10) sobre el cable GPAZ10 desde central hacia el sitio del cliente corporativo.',
        verificacion: 'Confirmar continuidad extremo a extremo (Tx/Rx cruzados correctamente) sobre pelos 9 y 10.',
      },
    ],
    imagenes: IMAGENES_ASIGNACIONES.ADECIR,
    archivos: ASIGNACIONES_ARCHIVOS.ADECIR,
  },
  ADRED: {
    sigla: 'ADRED',
    tituloCaso: 'Caso Real · 2026-ADRED-4779/0',
    subtitulo: 'Radio Base Overlay 5G San Juan — Backhaul 10 Gbps (NE40E → BBU5900)',
    colorAccent: 'amber',
    resumenTabla: 'Vínculo Interno de Infraestructura Móvil (Inicio → Fin)',
    campos: [
      {
        id: 'adred-orden',
        columna: 'Orden / Proyecto',
        valor: '2026-ADRED-4779/0 · Radio Base Overlay 5G San Juan',
        categoria: 'Infraestructura Propia',
        explicacion:
          'Asignación de Red (ADRED) destinada a ampliar capacidad móvil mediante Overlay 5G en San Juan. Une dos equipos propios del operador.',
        verificacion: 'Impacta tráfico móvil de toda la celda/sitio; coordinar pruebas con equipo de Operaciones Móviles/NOC.',
      },
      {
        id: 'adred-inicio-eq',
        columna: 'Extremo Inicio (Core/Borde)',
        valor: 'NE40E H4-SJ-SJN01',
        categoria: 'Nodo Origen',
        explicacion:
          'Router de agregación Huawei NE40E ubicado en la central cabecera de San Juan (H4-SJ-SJN01), desde donde se entrega el transporte IP/MPLS.',
        verificacion: 'Confirmar equipo H4-SJ-SJN01 en sala de transmisión/IP.',
      },
      {
        id: 'adred-inicio-puerto',
        columna: 'Puerto / Velocidad / Placa Inicio',
        valor: 'Puerto 3/1/8 · 10 Gbps · Placa LPUF-240-E',
        categoria: 'Interfaz 10GE Origen',
        explicacion:
          'Slot 3, subslot 1, puerto 8 sobre una placa de alta densidad LPUF-240-E operando a 10 Gbps (requiere módulo SFP+ 10G acorde a la distancia al sitio).',
        verificacion: 'Verificar que el SFP+ 10G coincida en longitud de onda (ej. 1310 nm LR o CWDM/DWDM) con el extremo BBU.',
      },
      {
        id: 'adred-fin-eq',
        columna: 'Extremo Fin (Radio Base)',
        valor: 'BBU SJC322 (Huawei BBU5900)',
        categoria: 'Nodo Destino Móvil',
        explicacion:
          'Unidad de Banda Base (BBU) del sitio celular SJC322 en San Juan, encargada del procesamiento 4G/5G del sitio.',
        verificacion: 'Validar identificación de sitio SJC322 en el gabinete de Radio Base.',
      },
      {
        id: 'adred-fin-puerto',
        columna: 'Slot / Puerto / Placa Fin',
        valor: 'Slot 7 · Puerto XGE1 · Placa UMPTga2',
        categoria: 'Interfaz 10GE Destino',
        explicacion:
          'Tarjeta de control y transmisión principal UMPTga2 instalada en el Slot 7 de la BBU5900, ingresando por el puerto óptico 10 Gigabit Ethernet (XGE1).',
        verificacion: 'Comprobar LED de enlace óptico en XGE1 y niveles de potencia Rx/Tx en ambos extremos del vínculo 10G.',
      },
    ],
    imagenes: IMAGENES_ASIGNACIONES.ADRED,
    archivos: ASIGNACIONES_ARCHIVOS.ADRED,
  },
};

const TABS = [
  { id: 'ADEFO', label: 'ADEFO', sub: '2023-ADEFO-1278/0', color: 'emerald' },
  { id: 'ADECIR', label: 'ADECIR', sub: '2026-ADECIR-7200/0', color: 'cyan' },
  { id: 'ADRED', label: 'ADRED', sub: '2026-ADRED-4779/0', color: 'amber' },
];

function getAccentStyles(color) {
  if (color === 'emerald') {
    return {
      tabActive: 'border-emerald-500 bg-emerald-500/15 text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.2)]',
      cellSelected: 'border-emerald-400 bg-emerald-500/18 shadow-[0_0_18px_rgba(16,185,129,0.22)]',
      cellIdle: 'border-emerald-500/25 bg-[#0B0F19] hover:border-emerald-400/70 hover:bg-emerald-500/8',
      badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      text: 'text-emerald-300',
    };
  }
  if (color === 'cyan') {
    return {
      tabActive: 'border-cyan-500 bg-cyan-500/15 text-cyan-300 shadow-[0_0_18px_rgba(6,182,212,0.2)]',
      cellSelected: 'border-cyan-400 bg-cyan-500/18 shadow-[0_0_18px_rgba(6,182,212,0.22)]',
      cellIdle: 'border-cyan-500/25 bg-[#0B0F19] hover:border-cyan-400/70 hover:bg-cyan-500/8',
      badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      text: 'text-cyan-300',
    };
  }
  return {
    tabActive: 'border-amber-500 bg-amber-500/15 text-amber-300 shadow-[0_0_18px_rgba(245,158,11,0.2)]',
    cellSelected: 'border-amber-400 bg-amber-500/18 shadow-[0_0_18px_rgba(245,158,11,0.22)]',
    cellIdle: 'border-amber-500/25 bg-[#0B0F19] hover:border-amber-400/70 hover:bg-amber-500/8',
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    text: 'text-amber-300',
  };
}

export default function AssignmentInspector() {
  const [tabActiva, setTabActiva] = useState('ADEFO');
  const caso = CASOS_ASIGNACION[tabActiva];
  const [campoSeleccionadoId, setCampoSeleccionadoId] = useState(caso.campos[0].id);
  const [archivoEnVista, setArchivoEnVista] = useState(null);
  const [imagenEnVista, setImagenEnVista] = useState(null);

  const campoActivo =
    caso.campos.find((c) => c.id === campoSeleccionadoId) || caso.campos[0];

  const accent = getAccentStyles(caso.colorAccent);

  const cambiarTab = (nuevaTab) => {
    setTabActiva(nuevaTab);
    setCampoSeleccionadoId(CASOS_ASIGNACION[nuevaTab].campos[0].id);
  };

  return (
    <div className="space-y-5">
      {/* 3 Interactive Tabs */}
      <div className="grid gap-2.5 sm:grid-cols-3">
        {TABS.map((tab) => {
          const active = tabActiva === tab.id;
          const styles = getAccentStyles(tab.color);
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => cambiarTab(tab.id)}
              className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                active
                  ? styles.tabActive
                  : 'border-[#1F2937] bg-[#111827] text-slate-300 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-extrabold tracking-wide">{tab.label}</span>
                <span className="rounded bg-[#0B0F19]/80 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                  {CASOS_ASIGNACION[tab.id].archivos.length} archivos
                </span>
              </div>
              <div className="mt-1 font-mono text-xs text-slate-400">{tab.sub}</div>
            </button>
          );
        })}
      </div>

      {/* Interactive Simulated Sheet + Live Field Explainer */}
      <div
        key={tabActiva}
        className="grid gap-5 lg:grid-cols-12 animate-reveal"
      >
        {/* Left: Simulated Real-Data Table with Clickable Highlighted Zones */}
        <div className="rounded-2xl border border-[#1F2937] bg-[#111827] p-4 sm:p-5 lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2937] pb-3">
            <div>
              <div className="flex items-center gap-2">
                <FileSpreadsheet className={`h-4 w-4 ${accent.text}`} />
                <h3 className="font-mono text-sm font-bold text-white">{caso.tituloCaso}</h3>
              </div>
              <p className="mt-0.5 text-xs text-slate-400">{caso.subtitulo}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#374151] bg-[#0B0F19] px-2.5 py-1 font-mono text-[10px] text-slate-300">
              <MousePointerClick className="h-3 w-3 text-cyan-400" />
              Hacé clic en cualquier campo
            </span>
          </div>

          {/* Simulated Spreadsheet Rows */}
          <div className="overflow-hidden rounded-xl border border-[#1F2937] bg-[#070A12]">
            <div className="grid grid-cols-12 border-b border-[#1F2937] bg-[#111827]/90 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <div className="col-span-4">Campo Planilla</div>
              <div className="col-span-8">Dato Operativo Real (Clickeable)</div>
            </div>

            <div className="divide-y divide-[#1F2937]/80">
              {caso.campos.map((campo) => {
                const selected = campo.id === campoActivo.id;
                return (
                  <button
                    key={campo.id}
                    type="button"
                    onClick={() => setCampoSeleccionadoId(campo.id)}
                    className={`grid w-full grid-cols-12 items-center gap-2 px-3 py-3 text-left transition-all cursor-pointer ${
                      selected ? 'bg-slate-800/45' : 'hover:bg-slate-900/70'
                    }`}
                  >
                    <div className="col-span-12 font-mono text-[11px] font-semibold text-slate-400 sm:col-span-4">
                      {campo.columna}
                    </div>
                    <div className="col-span-12 sm:col-span-8">
                      <span
                        className={`inline-flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 font-mono text-xs font-bold transition-all ${
                          selected ? `${accent.cellSelected} text-white` : `${accent.cellIdle} text-slate-200`
                        }`}
                      >
                        <span className="break-words">{campo.valor}</span>
                        <Search className={`h-3.5 w-3.5 shrink-0 ${selected ? accent.text : 'text-slate-500'}`} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Operational Field Inspector Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#111827] p-5 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between border-b border-[#1F2937] pb-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
                <Info className={`h-4 w-4 ${accent.text}`} />
                Inspector de Campo Activo
              </span>
              <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${accent.badge}`}>
                {campoActivo.categoria}
              </span>
            </div>

            <div className="mt-4 rounded-xl border border-[#1F2937] bg-[#0B0F19] p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                {campoActivo.columna}
              </div>
              <div className={`mt-1 font-mono text-base font-extrabold sm:text-lg ${accent.text}`}>
                {campoActivo.valor}
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  ¿Qué dato operativo representa?
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {campoActivo.explicacion}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/8 p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Validación obligatoria en central / campo
                </div>
                <p className="mt-1 text-xs leading-relaxed text-emerald-100/90">
                  {campoActivo.verificacion}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Field Stepper */}
          <div className="mt-5 flex items-center justify-between border-t border-[#1F2937] pt-3">
            <span className="font-mono text-[11px] text-slate-500">
              Campo {caso.campos.findIndex((c) => c.id === campoActivo.id) + 1} de {caso.campos.length}
            </span>
            <button
              type="button"
              onClick={() => {
                const idx = caso.campos.findIndex((c) => c.id === campoActivo.id);
                const next = caso.campos[(idx + 1) % caso.campos.length];
                setCampoSeleccionadoId(next.id);
              }}
              className="rounded-lg border border-[#374151] bg-[#0B0F19] px-3 py-1.5 font-mono text-xs font-semibold text-slate-200 hover:border-cyan-500/60 hover:text-cyan-300 transition-colors cursor-pointer"
            >
              Siguiente campo →
            </button>
          </div>
        </div>
      </div>

      {/* Annotated Visual Examples Section */}
      {caso.imagenes && caso.imagenes.length > 0 && (
        <div className="rounded-2xl border border-[#1F2937] bg-[#111827]/95 p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ImageIcon className={`h-4.5 w-4.5 ${accent.text}`} />
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
                Ejemplos visuales anotados · {caso.sigla}
              </h4>
            </div>
            <span className="font-mono text-[11px] text-slate-400">
              Hacé clic sobre una captura para abrir en pantalla completa
            </span>
          </div>

          <div
            className={
              caso.imagenes.length === 1
                ? 'mx-auto max-w-4xl'
                : 'grid gap-4 md:grid-cols-2'
            }
          >
            {caso.imagenes.map((img) => (
              <button
                key={img.filename}
                type="button"
                onClick={() => setImagenEnVista(img)}
                className="group flex w-full flex-col overflow-hidden rounded-xl border border-slate-700/60 bg-[#0B0F19] p-3 text-left transition-all hover:border-cyan-500/60 hover:shadow-[0_0_24px_rgba(6,182,212,0.14)] cursor-pointer"
              >
                <div className="mb-2.5 flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold leading-snug text-slate-100 group-hover:text-cyan-200 sm:text-sm">
                    {img.etiqueta}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-700 bg-[#111827] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300 transition-colors group-hover:border-cyan-400/60 group-hover:bg-cyan-500/15">
                    <ZoomIn className="h-3 w-3" />
                    Click para ampliar
                  </span>
                </div>

                {/* Light inner frame so capture arrows & notes read clearly */}
                <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg border border-slate-700/50 bg-white p-2">
                  <img
                    src={img.url}
                    alt={img.etiqueta}
                    loading="lazy"
                    className={`w-full object-contain transition-transform duration-300 group-hover:scale-[1.015] ${
                      caso.imagenes.length === 1 ? 'max-h-[420px]' : 'max-h-[270px]'
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Practice Files Panel (.xls / .xlsx / .pdf) */}
      <div className="rounded-2xl border border-[#1F2937] bg-[#111827]/90 p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FolderDown className={`h-4.5 w-4.5 ${accent.text}`} />
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
              Archivos Reales de Práctica · {caso.sigla} ({caso.archivos.length})
            </h4>
          </div>
          <span className="font-mono text-[11px] text-slate-500">
            Carpeta local: <code className="text-slate-300">public/recursos/asignaciones/</code>
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {caso.archivos.map((archivo) => (
            <ResourceButton
              key={archivo.filename}
              recurso={archivo}
              compact
              onPreview={setArchivoEnVista}
            />
          ))}
        </div>
      </div>

      {archivoEnVista && (
        <FileViewerModal
          recurso={archivoEnVista}
          onClose={() => setArchivoEnVista(null)}
        />
      )}

      {imagenEnVista && (
        <ImageLightbox
          imagen={imagenEnVista}
          onClose={() => setImagenEnVista(null)}
        />
      )}
    </div>
  );
}
