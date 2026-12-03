import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Loader2, Maximize2, ZoomIn, ZoomOut } from 'lucide-react';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

function safeDestroy(target) {
  if (!target) return;
  try {
    const maybePromise = target.destroy?.();
    if (maybePromise && typeof maybePromise.catch === 'function') {
      maybePromise.catch(() => {});
    }
  } catch {
    // Ignore teardown errors during unmount
  }
}

function PdfPageCanvas({ pdfDoc, pageNumber, baseWidth, zoom }) {
  const canvasRef = useRef(null);
  const [rendering, setRendering] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let renderTask = null;

    async function renderPage() {
      if (!pdfDoc || !canvasRef.current || !baseWidth) return;
      setRendering(true);

      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled || !canvasRef.current) return;

        const unscaledViewport = page.getViewport({ scale: 1 });
        const fitScale = Math.max(0.4, baseWidth / unscaledViewport.width);
        const cssScale = fitScale * zoom;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const cssViewport = page.getViewport({ scale: cssScale });
        const renderViewport = page.getViewport({ scale: cssScale * dpr });

        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        const ctx = canvas.getContext('2d', { alpha: false });
        if (!ctx || cancelled) return;

        renderTask = page.render({
          canvasContext: ctx,
          viewport: renderViewport,
        });

        await renderTask.promise;
        if (!cancelled) setRendering(false);
      } catch (err) {
        if (!cancelled && err?.name !== 'RenderingCancelledException') {
          setRendering(false);
        }
      }
    }

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        try {
          renderTask.cancel();
        } catch {
          // Safe cleanup on unmount
        }
      }
    };
  }, [pdfDoc, pageNumber, baseWidth, zoom]);

  return (
    <div
      data-pdf-page={pageNumber}
      className="relative mx-auto w-fit overflow-hidden rounded-lg border border-slate-700/70 bg-white shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3 py-1 font-mono text-[10px] font-bold text-slate-600">
        <span>PÁGINA {pageNumber}</span>
        {rendering && <span className="text-cyan-700">Renderizando...</span>}
      </div>
      <canvas ref={canvasRef} className="block bg-white" />
    </div>
  );
}

export default function PdfCanvasViewer({ pdfBuffer, onError }) {
  const scrollRef = useRef(null);
  const onErrorRef = useRef(onError);
  onErrorRef.current = onError;

  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(800);
  const [loadingDoc, setLoadingDoc] = useState(true);

  // Measure available width responsively (mobile & desktop)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return undefined;

    let cancelled = false;
    const updateWidth = () => {
      if (cancelled || !scrollRef.current) return;
      const padding = window.innerWidth < 640 ? 24 : 56;
      const available = Math.max(280, Math.min(1080, scrollRef.current.clientWidth - padding));
      setContainerWidth(available);
    };

    updateWidth();
    let observer = null;
    try {
      observer = new ResizeObserver(updateWidth);
      observer.observe(el);
    } catch {
      // Fallback if ResizeObserver is unavailable
    }

    return () => {
      cancelled = true;
      try {
        observer?.disconnect();
      } catch {
        // Safe cleanup
      }
    };
  }, []);

  // Load PDF document via pdfjs-dist with crash-proof deferred cleanup
  useEffect(() => {
    if (!pdfBuffer) return undefined;
    let cancelled = false;
    let loadingTask = null;
    let loadedDoc = null;

    async function initPdf() {
      setLoadingDoc(true);
      setPdfDoc(null);
      setNumPages(0);
      setCurrentPage(1);
      setZoom(1);

      try {
        const pdfjsLib = await import('pdfjs-dist');
        if (cancelled) return;

        pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

        loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(pdfBuffer.slice(0)),
        });

        const doc = await loadingTask.promise;
        if (cancelled) {
          setTimeout(() => safeDestroy(doc), 0);
          return;
        }

        loadedDoc = doc;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoadingDoc(false);
      } catch (err) {
        if (!cancelled) {
          setLoadingDoc(false);
          onErrorRef.current?.(err?.message || 'No se pudo procesar el archivo PDF.');
        }
      }
    }

    initPdf();

    return () => {
      cancelled = true;
      const taskToClose = loadingTask;
      const docToClose = loadedDoc;
      // Defer destroy after React completes unmounting child canvases & cancelling renderTasks
      setTimeout(() => {
        safeDestroy(docToClose);
        if (!docToClose) safeDestroy(taskToClose);
      }, 0);
    };
  }, [pdfBuffer]);

  // Track visible page while scrolling vertically
  useEffect(() => {
    const container = scrollRef.current;
    if (!container || numPages === 0) return undefined;

    let cancelled = false;
    const handleScroll = () => {
      if (cancelled || !scrollRef.current) return;
      const pageNodes = scrollRef.current.querySelectorAll('[data-pdf-page]');
      const containerTop = scrollRef.current.getBoundingClientRect().top;
      let closestPage = 1;
      let minDist = Infinity;

      pageNodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        const dist = Math.abs(rect.top - containerTop - 24);
        if (dist < minDist) {
          minDist = dist;
          closestPage = Number(node.getAttribute('data-pdf-page')) || 1;
        }
      });

      setCurrentPage(closestPage);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelled = true;
      try {
        container.removeEventListener('scroll', handleScroll);
      } catch {
        // Safe cleanup
      }
    };
  }, [numPages]);

  const scrollToPage = (targetPage) => {
    const clamped = Math.max(1, Math.min(numPages, targetPage));
    setCurrentPage(clamped);
    const node = scrollRef.current?.querySelector(`[data-pdf-page="${clamped}"]`);
    node?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      {/* Simple Zoom & Page Navigation Toolbar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#1F2937] bg-[#0D1321] px-4 py-2 sm:px-6">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollToPage(currentPage - 1)}
            disabled={currentPage <= 1 || numPages === 0}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] text-slate-200 hover:border-cyan-500/60 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            aria-label="Página anterior"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
          <span className="px-2 font-mono text-xs font-semibold text-slate-200">
            Página <strong className="text-cyan-300">{numPages > 0 ? currentPage : 0}</strong> / {numPages}
          </span>
          <button
            type="button"
            onClick={() => scrollToPage(currentPage + 1)}
            disabled={currentPage >= numPages || numPages === 0}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] text-slate-200 hover:border-cyan-500/60 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            aria-label="Página siguiente"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.2).toFixed(2)))}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] text-slate-200 hover:border-cyan-500/60 cursor-pointer"
            aria-label="Alejar zoom"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[52px] text-center font-mono text-xs font-bold text-slate-200">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.2).toFixed(2)))}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#1F2937] bg-[#111827] text-slate-200 hover:border-cyan-500/60 cursor-pointer"
            aria-label="Acercar zoom"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            title="Ajustar al ancho"
            className="inline-flex h-7 items-center gap-1 rounded-lg border border-[#1F2937] bg-[#111827] px-2.5 font-mono text-[11px] font-semibold text-slate-300 hover:border-cyan-500/60 hover:text-cyan-200 cursor-pointer"
          >
            <Maximize2 className="h-3 w-3" />
            <span className="hidden sm:inline">Ajustar</span>
          </button>
        </div>
      </div>

      {/* Scrollable Canvas Stack */}
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 overflow-auto bg-[#070B13] px-3 py-4 sm:px-6 sm:py-6"
      >
        {loadingDoc ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-300">
            <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
            <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
              Renderizando páginas PDF...
            </span>
          </div>
        ) : (
          <div className="space-y-4">
            {Array.from({ length: numPages }, (_, idx) => (
              <PdfPageCanvas
                key={idx + 1}
                pdfDoc={pdfDoc}
                pageNumber={idx + 1}
                baseWidth={containerWidth}
                zoom={zoom}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
