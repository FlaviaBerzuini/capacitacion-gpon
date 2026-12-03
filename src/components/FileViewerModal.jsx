import { useCallback, useEffect, useMemo, useState } from 'react';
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
import PdfCanvasViewer from './PdfCanvasViewer';

// Standard Excel BIFF8 indexed color palette (0..63)
const EXCEL_INDEXED_PALETTE = [
  '000000', 'FFFFFF', 'FF0000', '00FF00', '0000FF', 'FFFF00', 'FF00FF', '00FFFF',
  '000000', 'FFFFFF', 'FF0000', '00FF00', '0000FF', 'FFFF00', 'FF00FF', '00FFFF',
  '800000', '008000', '000080', '808000', '800080', '008080', 'C0C0C0', '808080',
  '9999FF', '993366', 'FFFFCC', 'CCFFFF', '660066', 'FF8080', '0066CC', 'CCCCFF',
  '000080', 'FF00FF', 'FFFF00', '00FFFF', '800080', '800000', '008080', '0000FF',
  '00CCFF', 'CCFFFF', 'CCFFCC', 'FFFF99', '99CCFF', 'FF99CC', 'CC99FF', 'FFCC99',
  '3366FF', '33CCCC', '99CC00', 'FFCC00', 'FF9900', 'FF6600', '666699', '969696',
  '003366', '339966', '003300', '333300', '993300', '993366', '333399', '333333',
];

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

function normalizeHex(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const clean = raw.replace('#', '').trim().toUpperCase();
  if (clean.length === 8) return `#${clean.slice(2)}`; // ARGB -> RGB
  if (clean.length === 6 && /^[0-9A-F]{6}$/.test(clean)) return `#${clean}`;
  return null;
}

function applyTint(hex, tint) {
  if (!hex || typeof tint !== 'number' || tint === 0) return hex;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  const adjust = (ch) => {
    const val = tint < 0 ? ch * (1 + tint) : ch + (255 - ch) * tint;
    return Math.max(0, Math.min(255, Math.round(val)));
  };

  const toHex = (v) => v.toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(adjust(r))}${toHex(adjust(g))}${toHex(adjust(b))}`;
}

function resolveExcelColorObject(colorObj, themeScheme) {
  if (!colorObj || typeof colorObj !== 'object') return null;

  if (colorObj.rgb) {
    return normalizeHex(colorObj.rgb);
  }

  if (typeof colorObj.theme === 'number' && Array.isArray(themeScheme)) {
    const themeEntry = themeScheme[colorObj.theme];
    const baseHex = normalizeHex(themeEntry?.rgb);
    if (baseHex) {
      return applyTint(baseHex, colorObj.tint || 0);
    }
  }

  // Skip system/automatic indices (64, 65)
  if (
    typeof colorObj.indexed === 'number' &&
    colorObj.indexed >= 0 &&
    colorObj.indexed < EXCEL_INDEXED_PALETTE.length
  ) {
    return `#${EXCEL_INDEXED_PALETTE[colorObj.indexed]}`;
  }

  return null;
}

function extractCellBgHex(cell, themeScheme) {
  const style = cell?.s;
  if (!style) return null;

  const fill = style.fill || style;
  const patternType = fill.patternType;
  if (patternType === 'none') return null;

  const fgHex = resolveExcelColorObject(fill.fgColor, themeScheme);
  if (fgHex) return fgHex;

  // Fallback to bgColor only when not system-auto and not default white
  const bgHex = resolveExcelColorObject(fill.bgColor, themeScheme);
  if (bgHex && bgHex !== '#FFFFFF') return bgHex;

  return null;
}

function getContrastingTextColor(hex) {
  if (!hex || hex.length !== 7) return undefined;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? '#0F172A' : '#FFFFFF';
}

function parseStyledWorksheet(XLSX, ws, themeScheme) {
  if (!ws || !ws['!ref']) {
    return { rows: [], colCount: 0 };
  }

  const range = XLSX.utils.decode_range(ws['!ref']);
  const totalRows = range.e.r - range.s.r + 1;
  const totalCols = range.e.c - range.s.c + 1;

  // Cap pathological empty trailing ranges (Excel sometimes saves 65536 empty rows)
  const safeRows = Math.min(totalRows, 1500);
  const safeCols = Math.min(totalCols, 80);

  const rawRows = [];
  let lastMeaningfulRow = -1;
  let maxMeaningfulCol = 0;

  for (let r = 0; r < safeRows; r++) {
    const rowCells = [];
    let rowHasContent = false;

    for (let c = 0; c < safeCols; c++) {
      const addr = XLSX.utils.encode_cell({ r: range.s.r + r, c: range.s.c + c });
      const cell = ws[addr];
      const text = cell
        ? cell.w !== undefined
          ? String(cell.w)
          : cell.v !== undefined && cell.v !== null
            ? String(cell.v)
            : ''
        : '';

      const bgColor = extractCellBgHex(cell, themeScheme);
      const textColor = bgColor ? getContrastingTextColor(bgColor) : undefined;

      if (text.trim() !== '' || bgColor) {
        rowHasContent = true;
        if (c + 1 > maxMeaningfulCol) maxMeaningfulCol = c + 1;
      }

      rowCells.push({ text, bgColor, textColor });
    }

    rawRows.push(rowCells);
    if (rowHasContent) {
      lastMeaningfulRow = r;
    }
  }

  if (lastMeaningfulRow < 0) {
    return { rows: [], colCount: 0 };
  }

  const colCount = Math.max(maxMeaningfulCol, 1);
  const rows = rawRows.slice(0, lastMeaningfulRow + 1).map((row) => row.slice(0, colCount));

  return { rows, colCount };
}

function looksLikeHtml(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer.slice(0, 64));
  const prefix = String.fromCharCode(...bytes).trim().toLowerCase();
  return prefix.startsWith('<!doctype html') || prefix.startsWith('<html');
}

function looksLikePdf(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer.slice(0, 8));
  const prefix = String.fromCharCode(...bytes);
  return prefix.startsWith('%PDF-');
}

export default function FileViewerModal({ recurso, onClose }) {
  const isPdf = recurso?.tipo === 'pdf';
  const isExcel = recurso?.tipo === 'xls' || recurso?.tipo === 'xlsx';
  const fileUrl = useMemo(() => getSafeFileUrl(recurso?.url), [recurso?.url]);

  const [estado, setEstado] = useState('loading'); // 'loading' | 'ready' | 'missing' | 'error'
  const [errorMsg, setErrorMsg] = useState('');
  const [pdfBuffer, setPdfBuffer] = useState(null);
  const [sheetNames, setSheetNames] = useState([]);
  const [sheetsData, setSheetsData] = useState({});
  const [activeSheet, setActiveSheet] = useState('');
  const [filtroTexto, setFiltroTexto] = useState('');
  const [reloadNonce, setReloadNonce] = useState(0);

  const handlePdfRenderError = useCallback((msg) => {
    setErrorMsg(msg);
    setEstado('error');
  }, []);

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

  // Fetch + validate Content-Type (anti-Vite HTML fallback) for PDF (pdfjs Canvas) and Excel (SheetJS with cellStyles)
  useEffect(() => {
    if (!recurso) return undefined;
    let cancelled = false;

    async function cargarArchivo() {
      setEstado('loading');
      setErrorMsg('');
      setPdfBuffer(null);
      setFiltroTexto('');

      try {
        if (isPdf) {
          const response = await fetch(fileUrl);
          const contentType = (response.headers.get('content-type') || '').toLowerCase();

          if (!response.ok || contentType.includes('text/html')) {
            if (!cancelled) setEstado('missing');
            return;
          }

          const buffer = await response.arrayBuffer();
          if (buffer.byteLength === 0 || looksLikeHtml(buffer) || !looksLikePdf(buffer)) {
            if (!cancelled) setEstado('missing');
            return;
          }

          if (!cancelled) {
            setPdfBuffer(buffer);
            setEstado('ready');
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
          const workbook = XLSX.read(buffer, {
            type: 'array',
            cellDates: true,
            cellStyles: true,
          });
          const themeScheme = workbook.Themes?.themeElements?.clrScheme || null;
          const names = workbook.SheetNames || [];
          const parsedSheets = {};

          for (const name of names) {
            parsedSheets[name] = parseStyledWorksheet(XLSX, workbook.Sheets[name], themeScheme);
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
      .filter(({ cells }) => cells.some((cell) => cell.text.toLowerCase().includes(query)));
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

          {/* Missing File Alert */}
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
                  <strong className="font-mono text-white">{recurso.filename}</strong> en la ruta esperada.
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

          {/* PDF Canvas Surface (Works natively on iOS, Android & Desktop without forcing download) */}
          {isPdf && estado === 'ready' && pdfBuffer && (
            <PdfCanvasViewer pdfBuffer={pdfBuffer} onError={handlePdfRenderError} />
          )}

          {/* Excel Table Surface with Original Cell Colors + Auto Contrast */}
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
                    {filteredRows.map(({ rowIndex, cells }) => (
                      <tr
                        key={rowIndex}
                        className={
                          rowIndex % 2 === 0
                            ? 'bg-[#0B0F19] text-slate-200'
                            : 'bg-[#0E1422] text-slate-200'
                        }
                      >
                        <td className="sticky left-0 border-r border-[#1F2937] bg-[#111827]/95 px-2 py-2 text-center text-[10px] font-semibold text-slate-500">
                          {rowIndex}
                        </td>
                        {cells.map((cell, cIdx) => {
                          const hasMatch =
                            filtroTexto.trim() !== '' &&
                            cell.text.toLowerCase().includes(filtroTexto.trim().toLowerCase());

                          const cellStyle = cell.bgColor
                            ? {
                                backgroundColor: cell.bgColor,
                                color: cell.textColor,
                                borderColor: 'rgba(15, 23, 42, 0.22)',
                              }
                            : undefined;

                          return (
                            <td
                              key={cIdx}
                              style={cellStyle}
                              className={`max-w-[360px] border-r border-[#1F2937]/60 px-3 py-2 align-top break-words whitespace-pre-wrap ${
                                cell.bgColor ? 'font-semibold' : ''
                              } ${
                                hasMatch ? 'ring-2 ring-inset ring-amber-400 font-extrabold' : ''
                              }`}
                            >
                              {cell.text}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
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
