import { useCallback, useEffect, useState } from 'react';
import { BLOQUES, CURSO_META, TRAMOS_RED } from './data/bloques';
import NetworkProgressBar from './components/NetworkProgressBar';
import HeroLanding from './components/HeroLanding';
import BlockSlide from './components/BlockSlide';

export default function App() {
  const [vista, setVista] = useState('landing'); // 'landing' | 'presentacion'
  const [bloqueId, setBloqueId] = useState(1);
  const [respuestaRevelada, setRespuestaRevelada] = useState(false);
  const [guionAbierto, setGuionAbierto] = useState(false);

  const bloqueActivo = BLOQUES.find((b) => b.id === bloqueId) || BLOQUES[0];

  const irABloque = useCallback((id) => {
    const clamped = Math.max(1, Math.min(BLOQUES.length, id));
    setBloqueId(clamped);
    setVista('presentacion');
    setRespuestaRevelada(false);
    setGuionAbierto(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const irAnterior = useCallback(() => {
    setBloqueId((prev) => {
      if (prev <= 1) return prev;
      setRespuestaRevelada(false);
      setGuionAbierto(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return prev - 1;
    });
  }, []);

  const irSiguiente = useCallback(() => {
    setBloqueId((prev) => {
      if (prev >= BLOQUES.length) return prev;
      setRespuestaRevelada(false);
      setGuionAbierto(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return prev + 1;
    });
  }, []);

  const seleccionarTramo = useCallback(
    (tramoId) => {
      const tramo = TRAMOS_RED.find((t) => t.id === tramoId);
      if (!tramo || !tramo.bloques.length) return;

      // If already in presentation on a block of this stage, cycle to the next block in this stage
      if (vista === 'presentacion' && tramo.bloques.includes(bloqueId)) {
        const idx = tramo.bloques.indexOf(bloqueId);
        const nextInTramo = tramo.bloques[(idx + 1) % tramo.bloques.length];
        irABloque(nextInTramo);
      } else {
        irABloque(tramo.bloques[0]);
      }
    },
    [vista, bloqueId, irABloque]
  );

  // Global Keyboard Shortcuts: ArrowLeft, ArrowRight, R
  useEffect(() => {
    const handleKeyDown = (event) => {
      const tag = event.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (vista === 'landing') {
          irABloque(1);
        } else {
          irSiguiente();
        }
      } else if (event.key === 'ArrowLeft') {
        if (vista === 'presentacion') {
          event.preventDefault();
          irAnterior();
        }
      } else if (event.key === 'r' || event.key === 'R') {
        if (vista === 'presentacion' && !event.ctrlKey && !event.metaKey && !event.altKey) {
          event.preventDefault();
          setRespuestaRevelada((prev) => !prev);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [vista, irABloque, irAnterior, irSiguiente]);

  return (
    <div className="flex min-h-screen flex-col">
      <NetworkProgressBar
        vista={vista}
        bloqueActivo={bloqueActivo}
        onSelectTramo={seleccionarTramo}
        onGoHome={() => {
          setVista('landing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onStartPresentation={() => irABloque(bloqueId)}
      />

      <div className="flex-1">
        {vista === 'landing' ? (
          <HeroLanding
            onStartPresentation={() => irABloque(1)}
            onJumpToBlock={(id) => irABloque(id)}
          />
        ) : (
          <BlockSlide
            bloque={bloqueActivo}
            respuestaRevelada={respuestaRevelada}
            onToggleRespuesta={() => setRespuestaRevelada((prev) => !prev)}
            guionAbierto={guionAbierto}
            onToggleGuion={() => setGuionAbierto((prev) => !prev)}
            onPrev={irAnterior}
            onNext={irSiguiente}
            onSelectBlock={irABloque}
          />
        )}
      </div>

      {/* Footer with visible Authorship */}
      <footer className="mt-8 border-t border-[#1F2937] bg-[#0B0F19]/95">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center sm:flex-row sm:px-6 sm:text-left">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-semibold text-slate-200 sm:text-sm">
              {CURSO_META.autoria}
            </span>
          </div>
          <p className="font-mono text-[11px] text-slate-500">
            Arquitectura y Diagnóstico de Redes GPON · Huawei NE40E · MA5800 · ODN · ONT
          </p>
        </div>
      </footer>
    </div>
  );
}
