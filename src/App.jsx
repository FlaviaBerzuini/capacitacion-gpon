import { useCallback, useEffect, useMemo, useState } from 'react';
import { CURSO_META, MODULOS_CURSO } from './data/modulos';
import { BLOQUES_GPON } from './data/bloques';
import NetworkProgressBar from './components/NetworkProgressBar';
import HeroLanding from './components/HeroLanding';
import { Module1ComponentesView, Module1ObjetivosView } from './components/Module1Views';
import Module2EquiposView from './components/Module2EquiposView';
import Module3TiposView from './components/Module3TiposView';
import Module4LecturaView from './components/Module4LecturaView';
import BlockSlide from './components/BlockSlide';
import ClosingCard from './components/ClosingCard';
import SlideNavFooter from './components/SlideNavFooter';
import UsefulPhonesModal from './components/UsefulPhonesModal';
import QrFormsModal from './components/QrFormsModal';

const SLIDES_ORDEN = [
  { id: 'm1-objetivos', moduloId: 1, etiqueta: 'Módulo 1 · Objetivos e Importancia', hasDebate: false },
  { id: 'm1-componentes', moduloId: 1, etiqueta: 'Módulo 1 · 5 Componentes y Topología', hasDebate: false },
  { id: 'm2-equipos', moduloId: 2, etiqueta: 'Módulo 2 · 7 Equipos de Red', hasDebate: false },
  { id: 'm3-tipos', moduloId: 3, etiqueta: 'Módulo 3 · ADEFO / ADECIR / ADRED', hasDebate: true },
  { id: 'm4-inspector', moduloId: 4, etiqueta: 'Módulo 4 · Lectura de Asignaciones', hasDebate: false },
  ...BLOQUES_GPON.map((b) => ({
    id: b.slideId,
    moduloId: 5,
    bloqueId: b.id,
    etiqueta: `Módulo 5 · GPON Bloque ${b.id}/8`,
    hasDebate: true,
  })),
  { id: 'm6-cierre', moduloId: 6, etiqueta: '6. Cierre · Mensaje Final', hasDebate: false },
];

export default function App() {
  const [vista, setVista] = useState('landing'); // 'landing' | 'presentacion'
  const [slideId, setSlideId] = useState(SLIDES_ORDEN[0].id);
  const [respuestaRevelada, setRespuestaRevelada] = useState(false);
  const [telefonosAbierto, setTelefonosAbierto] = useState(false);
  const [qrFormsAbierto, setQrFormsAbierto] = useState(false);

  const slideIndex = useMemo(() => {
    const idx = SLIDES_ORDEN.findIndex((s) => s.id === slideId);
    return idx >= 0 ? idx : 0;
  }, [slideId]);

  const slideActual = SLIDES_ORDEN[slideIndex];
  const bloqueGponActivo = useMemo(
    () => (slideActual.bloqueId ? BLOQUES_GPON.find((b) => b.id === slideActual.bloqueId) : null),
    [slideActual]
  );

  const irASlide = useCallback((targetSlideId) => {
    const exists = SLIDES_ORDEN.some((s) => s.id === targetSlideId);
    setSlideId(exists ? targetSlideId : SLIDES_ORDEN[0].id);
    setVista('presentacion');
    setRespuestaRevelada(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const irAModulo = useCallback(
    (moduloId) => {
      const modulo = MODULOS_CURSO.find((m) => m.id === moduloId);
      if (!modulo) return;
      irASlide(modulo.primeraSlide);
    },
    [irASlide]
  );

  const irAnterior = useCallback(() => {
    if (slideIndex <= 0) return;
    irASlide(SLIDES_ORDEN[slideIndex - 1].id);
  }, [slideIndex, irASlide]);

  const irSiguiente = useCallback(() => {
    if (slideIndex >= SLIDES_ORDEN.length - 1) return;
    irASlide(SLIDES_ORDEN[slideIndex + 1].id);
  }, [slideIndex, irASlide]);

  // Global Keyboard Navigation: ← / → and R
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (document.body.dataset.modalOpen === 'true') {
        return;
      }

      const tag = event.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'video') {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (vista === 'landing') {
          irASlide(SLIDES_ORDEN[0].id);
        } else {
          irSiguiente();
        }
      } else if (event.key === 'ArrowLeft') {
        if (vista === 'presentacion') {
          event.preventDefault();
          irAnterior();
        }
      } else if (event.key === 'r' || event.key === 'R') {
        if (
          vista === 'presentacion' &&
          slideActual.hasDebate &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        ) {
          event.preventDefault();
          setRespuestaRevelada((prev) => !prev);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [vista, slideActual, irASlide, irAnterior, irSiguiente]);

  const renderSlideActual = () => {
    switch (slideActual.id) {
      case 'm1-objetivos':
        return <Module1ObjetivosView />;
      case 'm1-componentes':
        return <Module1ComponentesView />;
      case 'm2-equipos':
        return <Module2EquiposView />;
      case 'm3-tipos':
        return (
          <Module3TiposView
            respuestaRevelada={respuestaRevelada}
            onToggleRespuesta={() => setRespuestaRevelada((prev) => !prev)}
            onResetRespuesta={() => setRespuestaRevelada(false)}
          />
        );
      case 'm4-inspector':
        return <Module4LecturaView />;
      case 'm6-cierre':
        return (
          <ClosingCard
            onGoHome={() => {
              setVista('landing');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
      default:
        if (bloqueGponActivo) {
          return (
            <BlockSlide
              bloque={bloqueGponActivo}
              respuestaRevelada={respuestaRevelada}
              onToggleRespuesta={() => setRespuestaRevelada((prev) => !prev)}
              onSelectBlock={irASlide}
            />
          );
        }
        return null;
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <NetworkProgressBar
        vista={vista}
        moduloActivoId={slideActual.moduloId}
        slideActualId={slideActual.id}
        onSelectModulo={irAModulo}
        onSelectSlide={irASlide}
        onGoHome={() => {
          setVista('landing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onStartPresentation={() => {
          setVista('presentacion');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenPhones={() => setTelefonosAbierto(true)}
        onOpenQrForms={() => setQrFormsAbierto(true)}
      />

      <div className="flex-1">
        {vista === 'landing' ? (
          <HeroLanding
            onStartPresentation={() => irASlide(SLIDES_ORDEN[0].id)}
            onJumpToSlide={irASlide}
            onJumpToModulo={irAModulo}
          />
        ) : (
          <main
            key={slideActual.id}
            className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:py-8 animate-block-enter"
          >
            {renderSlideActual()}

            <SlideNavFooter
              slideIndex={slideIndex}
              totalSlides={SLIDES_ORDEN.length}
              etiquetaActual={slideActual.etiqueta}
              onPrev={irAnterior}
              onNext={irSiguiente}
              isFirst={slideIndex === 0}
              isLast={slideIndex === SLIDES_ORDEN.length - 1}
            />
          </main>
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
            Infraestructura · Equipamiento · ADEFO / ADECIR / ADRED · Redes GPON MA5800
          </p>
        </div>
      </footer>

      <UsefulPhonesModal
        abierto={telefonosAbierto}
        onClose={() => setTelefonosAbierto(false)}
      />

      <QrFormsModal
        abierto={qrFormsAbierto}
        onClose={() => setQrFormsAbierto(false)}
      />
    </div>
  );
}
