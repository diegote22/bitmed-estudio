import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import I from '../lib/icons';
import { Button } from './ui';
import useSectionNav from '../lib/useSectionNav';

const NAV_LINKS = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'precios',   label: 'Precios'   },
  { id: 'nosotros',  label: 'Nosotros'  },
  { id: 'faq',       label: 'FAQ'       },
];

export function Logo({ ink = false }) {
  return (
    <span className={`bm-logo${ink ? ' bm-logo--ink' : ''}`}>
      Bit<b>.</b>Med{' '}
      <span style={{ fontWeight: 400, fontSize: 14, color: ink ? 'var(--ink-muted)' : 'var(--on-forest-muted)' }}>Estudio</span>
    </span>
  );
}

export default function Navbar({ onContactClick, isHome = true, onGoHome }) {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop(); else lenis.start();
    return () => lenis.start();
  }, [open, lenis]);

  useEffect(() => {
    if (!open) return;
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const goTo = useSectionNav({ isHome, onGoHome });

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    goTo(id);
  };

  const goTop = (e) => go(e, 'top');

  return (
    <header className="sticky top-0 z-50" style={{ background: 'var(--forest-900)', color: 'var(--on-forest)' }}>
      <nav
        className="bm-container flex items-center justify-between"
        style={{ height: 'var(--nav-h)', maxWidth: 1280 }}
        aria-label="Navegación principal"
      >
        <a href="#" onClick={goTop} aria-label="Bit.Med Estudio — inicio">
          <Logo />
        </a>

        <ul className="hidden lg:flex items-center gap-7" role="list">
          {NAV_LINKS.map(l => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={e => go(e, l.id)} className="bm-nav__link">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button onClick={onContactClick}>Empezar proyecto</Button>
        </div>

        <button
          type="button"
          className="lg:hidden w-11 h-11 -mr-2 rounded-md flex items-center justify-center"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <I.x className="w-6 h-6" /> : <I.menu className="w-6 h-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="lg:hidden absolute left-0 right-0 top-full"
            style={{ background: 'var(--forest-900)', borderTop: '1px solid var(--forest-700)', height: 'calc(100dvh - var(--nav-h))' }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <div className="bm-container py-6 flex flex-col">
              {NAV_LINKS.map(l => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={e => go(e, l.id)}
                  className="py-4 text-[22px] font-medium tracking-tight"
                  style={{ borderBottom: '1px solid var(--forest-800)', color: 'var(--on-forest)' }}
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-8">
                <Button block onClick={() => { setOpen(false); onContactClick(); }}>Empezar proyecto</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
