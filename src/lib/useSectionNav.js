import { useCallback } from 'react';
import { useLenis } from 'lenis/react';

// el alto del navbar ya lo aplica Lenis vía scroll-padding-top (index.css)
const NAV_OFFSET = 0;

/**
 * Navegación a secciones de la home (#servicios, #precios…).
 * Si estamos en una página interna (Nosotros, post del blog), vuelve a la home y luego scrollea.
 */
export default function useSectionNav({ isHome = true, onGoHome } = {}) {
  const lenis = useLenis();

  const scrollTo = useCallback((id) => {
    if (id === 'top') {
      if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.resize(); // el alto del documento pudo cambiar (página interna → home)
      lenis.scrollTo(el, { offset: NAV_OFFSET });
    }
    else el.scrollIntoView({ behavior: 'smooth' });
  }, [lenis]);

  return useCallback((id) => {
    if (isHome) { scrollTo(id); return; }
    onGoHome?.();
    // esperar a que la home se monte y pinte antes de scrollear
    requestAnimationFrame(() => requestAnimationFrame(() => scrollTo(id)));
  }, [isHome, onGoHome, scrollTo]);
}
