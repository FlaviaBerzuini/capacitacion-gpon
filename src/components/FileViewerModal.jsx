import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  Download,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Loader2,
  RefreshCw,
  Search,
  Table2,
  X,
} from 'lucide-react';

function getSafeFileUrl(rawUrl) {
  if (!rawUrl) return '';
  try {
    return encodeURI(decodeURI(rawUrl));
  } catch {
    return encodeURI(rawUrl);
  }
}

function getColumnLetter(index) {
  let letter = '';
  let n = index;
  while (n >= 0) {
    letter = String.fromCharCode((n % 26) + 65) + letter;
    n = Math.floor(n / 26) - 1;
  }
  return letter;
}

function normalizeSheetRows(rawRows) {
  if (!Array.isArray(rawRows) || rawRows.length === 0) {
    return { rows: [], colCount: 0 };
  }

  let lastNonEmptyRow = rawRows.length - 1;
  while (
    lastNonEmptyRow >= 0 &&
    rawRows[lastNonEmptyRow].every((cell) => String(cell ?? '').trim() === '')
  ) {
    lastNonEmptyRow--;
  }

  const trimmedRows = rawRows.slice(0, lastNonEmptyRow + 1);
  if (trimmedRows.length === 0) {
    return { rows: [], colCount: 0 };
  }

  let maxCols = 0;
  for (const row of trimmedRows) {
    for (let c = row.length - 1; c >= 0; c--) {
      if (String(row[c] ?? '').trim() !== '') {
        if (c + 1 > maxCols) maxCols = c + 1;
        break;
      }
    }
  }

  const colCount = Math.max(maxCols, 1);
  const normalized = trimmedRows.map((row) => {
    const out = new Array(colCount);
    for (let c = 0; c < colCount; c++) {
      const val = row[c];
      out[c] = val === undefined || val === null ? '' : String(val);
    }
    return out;
  });

  return { rows: normalized, colCount };
}

function looksLikeHtml(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer.slice(0, 64));
  const prefix = String.fromCharCode(...bytes).trim().toLowerCase();
  return prefix.startsWith('<!doctype html') || prefix.startsWith('<html');
}

export default function FileViewerModal({ recurso, onClose }) {
  const isPdf = recurso?.tipo === 'pdf';
  const isExcel = recurso?.tipo === 'xls' || recurso?.tipo === 'xlsx';
  const fileUrl = useMemo(() => getSafeFileUrl(recurso?.url), [recurso?.url]);

  const [estado, setEstado] = useState('loading'); // 'loading' | 'ready' | 'missing' | 'error'
  const [errorMsg, setErrorMsg] = useState('');
  const [pdfBlobUrl, setPdfBlobUrl] = useState('');
  const [sheetNames, setSheetNames] = useState([]);
  const [sheetsData, setSheetsData] = useState({});
  const [activeSheet, setActiveSheet] = useState('');
  const [filtroTexto, setFiltroTexto] = useState('');
  const [reloadNonce, setReloadNonce] = useState(0);

  // Lock background scroll, pause global slide shortcuts, and close on Escape
  useEffect(() => {
    if (!recurso) return undefined;

    const prevOverflow = document.body.style.overflow;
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
      document.body.style.overflow = prevOverflow;
      delete document.body.dataset.modalOpen;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [recurso, onClose]);

  // Fetch + validate Content-Type (anti-Vite HTML fallback) for PDF (Blob URL) and Excel (SheetJS)
  useEffect(() => {
    if (!recurso) return undefined;
    let cancelled = false;
    let createdBlobUrl = '';

    async function cargarArchivo() {
      setEstado('loading');
      setErrorMsg('');
      setPdfBlobUrl('');
      setFiltroTexto('');

      try {
        if (isPdf) {
          const response = await fetch(fileUrl);
          const contentType = (response.headers.get('content-type') || '').toLowerCase();

          // Guard against Vite SPA fallback (text/html) or 404
          if (!response.ok || contentType.includes('text/html') || !contentType.includes('application/pdf')) {
            if (!cancelled) setEstado('missing');
            return;
          }

          const blob = await response.blob();
          createdBlobUrl = URL.createObjectURL(blob);

          if (!cancelled) {
            setPdfBlobUrl(createdBlobUrl);
            setEstado('ready');
          } else {
            URL.revokeObjectURL(createdBlobUrl);
            createdBlobUrl = '';
          }
          return;
        }

        if (isExcel) {
          const response = await fetch(fileUrl);
          const contentType = (response.headers.get('content-type') || '').toLowerCase();

          if (!response.ok || contentType.includes('text/html')) {
            if (!cancelled) setEstado('missing');
            return;
          }

          const buffer = await response.arrayBuffer();
          if (buffer.byteLength === 0 || looksLikeHtml(buffer)) {
            if (!cancelled) setEstado('missing');
            return;
          }

          const XLSX = await import('xlsx');
          const workbook = XLSX.read(buffer, { type: 'array', cellDates: true });
          const names = workbook.SheetNames || [];
          const parsedSheets = {};

          for (const name of names) {
            const ws = workbook.Sheets[name];
            const raw = XLSX.utils.sheet_to_json(ws, {
              header: 1,
              raw: false,
              defval: '',
            });
            parsedSheets[name] = normalizeSheetRows(raw);
          }

          if (!cancelled) {
            setSheetNames(names);
            setSheetsData(parsedSheets);
            setActiveSheet(names[0] || '');
            setEstado('ready');
          }
          return;
        }

        if (!cancelled) {
          setErrorMsg('Formato no soportado para vista previa integrada.');
          setEstado('error');
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(err?.message || 'No se pudo cargar el archivo solicitado.');
          setEstado('error');
        }
      }
    }

    cargarArchivo();

    return () => {
      cancelled = true;
      if (createdBlobUrl) {
        URL.revokeObjectURL(createdBlobUrl);
      }
    };
  }, [recurso, fileUrl, isPdf, isExcel, reloadNonce]);

  const currentSheet = activeSheet ? sheetsData[activeSheet] : null;

  const filteredRows = useMemo(() => {
    if (!currentSheet?.rows) return [];
    const query = filtroTexto.trim().toLowerCase();
    if (!query) {
      return currentSheet.rows.map((row, index) => ({ rowIndex: index + 1, cells: row }));
    }
    return currentSheet.rows
      .map((row, index) => ({ rowIndex: index + 1, cells: row }))
      .filter(({ cells }) => cells.some((cell) => cell.toLowerCase().includes(query)));
  }, [currentSheet, filtroTexto]);

  if (!recurso || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Vista previa de ${recurso.filename}`}
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 p-2 backdrop-blur-sm sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-[94vh] w-[96vw] flex-col overflow-hidden rounded-2xl border border-[#1F2937] bg-[#0B0F19] shadow-[0_0_70px_rgba(0,0,0,0.9)]"
      >
        {/* Fixed Top Header Bar inside Modal */}
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#1F2937] bg-[#111827] px-4 py-3 sm:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                isPdf
                  ? 'border-red-500/40 bg-red-500/15 text-red-400'
                  : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
              }`}
            >
              {isPdf ? <FileText className="h-5 w-5" /> : <FileSpreadsheet className="h-5 w-5" />}
            </span>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="truncate font-mono text-sm font-bold text-white sm:text-base">
                  {recurso.etiqueta || recurso.filename}
                </h2>
                <span
                  className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                    isPdf ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'
                  }`}
                >
                  {recurso.tipo}
                </span>
              </div>
              <div className="hidden truncate font-mono text-[11px] text-slate-400 sm:block">
                {recurso.rutaLocal}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={fileUrl}
              download={recurso.filename}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/50 bg-cyan-500/15 px-3.5 py-2 font-mono text-xs font-bold text-cyan-200 transition-colors hover:border-cyan-400 hover:bg-cyan-500/25"
            >
              <Download className="h-4 w-4" />
              <span>Descargar</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/60 bg-red-500/20 px-4 py-2 font-mono text-xs font-extrabold text-red-100 transition-colors hover:bg-red-500 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4 stroke-[2.5]" />
              <span>Cerrar (ESC)</span>
            </button>
          </div>
        </header>

        {/* Excel Sheet Tabs + Quick Search Toolbar */}
        {isExcel && estado === 'ready' && (
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#1F2937] bg-[#0D1321] px-4 py-2.5 sm:px-6">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-slate-500">
                <Table2 className="h-3.5 w-3.5 text-emerald-400" />
                Hojas ({sheetNames.length}):
              </span>
              {sheetNames.map((name) => {
                const active = name === activeSheet;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      setActiveSheet(name);
                      setFiltroTexto('');
                    }}
                    className={`rounded-lg border px-3 py-1 font-mono text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'border-emerald-500/70 bg-emerald-500/20 text-emerald-200'
                        : 'border-[#1F2937] bg-[#111827] text-slate-400 hover:border-slate-600 hover:text-slate-200'
                    }`}
                  >
                    {name}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={filtroTexto}
                  onChange={(e) => setFiltroTexto(e.target.value)}
                  placeholder="Filtrar filas (ROM, cable, H4...)"
                  className="w-52 rounded-lg border border-[#1F2937] bg-[#0B0F19] py-1.5 pr-3 pl-8 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none sm:w-64"
                />
              </div>
              <span className="hidden font-mono text-[11px] text-slate-400 md:inline">
                {filteredRows.length} filas
              </span>
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-[#0B0F19]">
          {/* Loading */}
          {estado === 'loading' && (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 text-slate-300">
              <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Cargando {recurso.filename}...
              </span>
            </div>
          )}

          {/* Missing File Alert (Blocks Vite text/html fallback!) */}
          {estado === 'missing' && (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/45 bg-amber-500/12 text-amber-400">
                <AlertTriangle className="h-7 w-7" />
              </div>

              <div className="max-w-xl space-y-1.5">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                  Archivo no encontrado en esta ruta
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  El servidor no encontró el archivo{' '}
                  <strong className="font-mono text-white">{recurso.filename}</strong> en la ruta esperada. Verificá que el archivo exista con ese nombre y extensión exactos:
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[#1F2937] bg-[#111827] px-4 py-2.5 font-mono text-xs text-cyan-300">
                  <FolderOpen className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span className="break-all">{recurso.rutaLocal}</span>
                </div>
                <div className="font-mono text-[11px] text-slate-500">
                  URL solicitada: <code className="text-slate-300">{fileUrl}</code>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setReloadNonce((n) => n + 1)}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/45 bg-cyan-500/12 px-4 py-2 font-mono text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20 transition-colors cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reintentar lectura
              </button>
            </div>
          )}

          {/* Parse / Read Error */}
          {estado === 'error' && (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
              <AlertTriangle className="h-8 w-8 text-red-400" />
              <div className="font-mono text-sm font-bold text-red-300">
                Error al visualizar el archivo
              </div>
              <p className="max-w-md text-xs text-slate-400">{errorMsg}</p>
              <a
                href={fileUrl}
                download={recurso.filename}
                className="mt-2 inline-flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/12 px-4 py-2 font-mono text-xs font-semibold text-cyan-200"
              >
                <Download className="h-3.5 w-3.5" />
                Descargar archivo original
              </a>
            </div>
          )}

          {/* PDF Blob URL Iframe Surface (Guaranteed real application/pdf) */}
          {isPdf && estado === 'ready' && pdfBlobUrl && (
            <iframe
              title={`Visor PDF — ${recurso.filename}`}
              src={pdfBlobUrl}
              className="h-full w-full flex-1 border-0 bg-white"
            />
          )}

          {/* Excel Table Surface with Full Horizontal & Vertical Scroll */}
          {isExcel && estado === 'ready' && currentSheet && (
            <div className="min-h-0 flex-1 overflow-auto">
              {currentSheet.rows.length === 0 ? (
                <div className="flex h-full items-center justify-center font-mono text-xs text-slate-400">
                  La hoja &ldquo;{activeSheet}&rdquo; no contiene celdas con datos.
                </div>
              ) : filteredRows.length === 0 ? (
                <div className="flex h-full items-center justify-center font-mono text-xs text-slate-400">
                  Sin coincidencias para &ldquo;{filtroTexto}&rdquo; en la hoja &ldquo;{activeSheet}&rdquo;.
                </div>
              ) : (
                <table className="w-max min-w-full border-collapse font-mono text-xs">
                  <thead className="sticky top-0 z-10 bg-[#111827]">
                    <tr>
                      <th className="sticky left-0 z-20 w-12 border-r border-b border-[#1F2937] bg-[#111827] px-2 py-2 text-center text-[10px] font-bold text-slate-500">
                        #
                      </th>
                      {Array.from({ length: currentSheet.colCount }).map((_, colIdx) => (
                        <th
                          key={colIdx}
                          className="border-r border-b border-[#1F2937] px-3 py-2 text-left text-[10px] font-bold uppercase tracking-wider text-cyan-400"
                        >
                          {getColumnLetter(colIdx)}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#1F2937]/70">
                    {filteredRows.map(({ rowIndex, cells }) => {
                      const isFirstRow = rowIndex === 1;
                      return (
                        <tr
                          key={rowIndex}
                          className={
                            isFirstRow
                              ? 'bg-emerald-500/10 font-semibold text-emerald-100'
                              : rowIndex % 2 === 0
                                ? 'bg-[#0B0F19] text-slate-200 hover:bg-cyan-500/8'
                                : 'bg-[#0E1422] text-slate-200 hover:bg-cyan-500/8'
                          }
                        >
                          <td className="sticky left-0 border-r border-[#1F2937] bg-[#111827]/95 px-2 py-2 text-center text-[10px] font-semibold text-slate-500">
                            {rowIndex}
                          </td>
                          {cells.map((cell, cIdx) => {
                            const hasMatch =
                              filtroTexto.trim() !== '' &&
                              cell.toLowerCase().includes(filtroTexto.trim().toLowerCase());
                            return (
                              <td
                                key={cIdx}
                                className={`max-w-[360px] border-r border-[#1F2937]/60 px-3 py-2 align-top break-words whitespace-pre-wrap ${
                                  hasMatch ? 'bg-amber-500/20 font-bold text-amber-200' : ''
                                }`}
                              >
                                {cell}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
