import AssignmentInspector from './AssignmentInspector';

export default function Module4LecturaView() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#1F2937] bg-[#111827]/95 p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/12 px-3 py-1 font-mono text-xs font-bold text-emerald-300">
            MÓDULO 04 · PRÁCTICA EN VIVO
          </span>
          <span className="rounded-lg border border-[#1F2937] bg-[#0B0F19] px-3 py-1 font-mono text-xs text-amber-300">
            Casos Reales ADEFO · ADECIR · ADRED + Planillas Excel / PDF
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
          Lectura y Comprensión de Asignaciones Reales
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Recorré cada pestaña y hacé clic sobre las celdas resaltadas para interpretar el significado operativo de cada dato (cable, pelos, ROM, rack/shelf/slot/puerto y placa) y descargá las planillas reales de práctica.
        </p>

        <div className="mt-6">
          <AssignmentInspector />
        </div>
      </section>
    </div>
  );
}
