import { Download, ExternalLink, Eye, FileSpreadsheet, FileText, Presentation } from 'lucide-react';

function getStyleByType(tipo) {
  switch (tipo) {
    case 'pptx':
    case 'ppt':
      return {
        Icon: Presentation,
        badge: 'PPTX',
        border: 'border-amber-500/35 hover:border-amber-400',
        bg: 'bg-amber-500/10 hover:bg-amber-500/18',
        iconColor: 'text-amber-400',
        badgeBg: 'bg-amber-500/20 text-amber-300',
      };
    case 'xls':
    case 'xlsx':
      return {
        Icon: FileSpreadsheet,
        badge: tipo.toUpperCase(),
        border: 'border-emerald-500/35 hover:border-emerald-400',
        bg: 'bg-emerald-500/10 hover:bg-emerald-500/18',
        iconColor: 'text-emerald-400',
        badgeBg: 'bg-emerald-500/20 text-emerald-300',
      };
    case 'pdf':
      return {
        Icon: FileText,
        badge: 'PDF',
        border: 'border-red-500/35 hover:border-red-400',
        bg: 'bg-red-500/10 hover:bg-red-500/18',
        iconColor: 'text-red-400',
        badgeBg: 'bg-red-500/20 text-red-300',
      };
    default:
      return {
        Icon: FileText,
        badge: (tipo || 'FILE').toUpperCase(),
        border: 'border-cyan-500/35 hover:border-cyan-400',
        bg: 'bg-cyan-500/10 hover:bg-cyan-500/18',
        iconColor: 'text-cyan-400',
        badgeBg: 'bg-cyan-500/20 text-cyan-300',
      };
  }
}

export default function ResourceButton({ recurso, label, compact = false, onPreview }) {
  if (!recurso) return null;
  const { Icon, badge, border, bg, iconColor, badgeBg } = getStyleByType(recurso.tipo);
  const displayLabel = label || recurso.filename;

  // Interactive Preview Mode (primary "Ver" button + compact download icon button)
  if (onPreview) {
    return (
      <div className="flex items-stretch gap-1.5">
        <button
          type="button"
          onClick={() => onPreview(recurso)}
          title={`Vista previa de ${recurso.filename}`}
          className={`group flex min-w-0 flex-1 items-center justify-between gap-2 rounded-xl border text-left transition-all cursor-pointer ${border} ${bg} ${
            compact ? 'px-3 py-2 text-xs' : 'px-3.5 py-2.5 text-xs sm:text-sm'
          }`}
        >
          <span className="flex min-w-0 items-center gap-2">
            <Icon className={`h-4 w-4 shrink-0 ${iconColor}`} />
            <span className="truncate font-mono font-semibold text-slate-100 group-hover:text-white">
              {displayLabel}
            </span>
          </span>

          <span className="flex shrink-0 items-center gap-1.5">
            <span className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${badgeBg}`}>
              {badge}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-[#0B0F19]/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300 group-hover:text-cyan-200">
              <Eye className="h-3 w-3" />
              Ver
            </span>
          </span>
        </button>

        <a
          href={recurso.url}
          download={recurso.filename}
          target="_blank"
          rel="noopener noreferrer"
          title={`Descargar ${recurso.filename}`}
          aria-label={`Descargar ${recurso.filename}`}
          className="flex shrink-0 items-center justify-center rounded-xl border border-[#1F2937] bg-[#0B0F19] px-2.5 text-slate-400 transition-colors hover:border-cyan-500/60 hover:text-cyan-300"
        >
          <Download className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  // Standard direct open/download mode (e.g., .pptx presentations)
  return (
    <a
      href={recurso.url}
      target="_blank"
      rel="noopener noreferrer"
      download={recurso.tipo !== 'pdf' ? recurso.filename : undefined}
      title={`Abrir / descargar ${recurso.filename} (${recurso.rutaLocal})`}
      className={`group inline-flex items-center justify-between gap-2.5 rounded-xl border transition-all ${border} ${bg} ${
        compact ? 'px-3 py-2 text-xs' : 'px-3.5 py-2.5 text-xs sm:text-sm'
      }`}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <Icon className={`h-4 w-4 shrink-0 ${iconColor}`} />
        <span className="truncate font-mono font-semibold text-slate-100 group-hover:text-white">
          {displayLabel}
        </span>
      </span>

      <span className="flex shrink-0 items-center gap-1.5">
        <span className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${badgeBg}`}>
          {badge}
        </span>
        {recurso.tipo === 'pdf' ? (
          <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-white" />
        ) : (
          <Download className="h-3.5 w-3.5 text-slate-400 group-hover:text-white" />
        )}
      </span>
    </a>
  );
}
