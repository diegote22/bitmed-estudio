import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import I from '../lib/icons';

const NAV_LINKS = [
  { href: '#servicios',      label: 'Servicios'      },
  { href: '#precios',        label: 'Precios'        },
  { href: '#proyectos',      label: 'Portafolio'     },
  { href: '#automatizacion', label: 'Automatización' },
  { href: '#faq',            label: 'FAQ'            },
];

function Logo({ isDark }) {
  return (
    <a href="#" className="flex items-center gap-2.5 group">
      <img
        src={isDark ? '/images/badge-color-dark-2048.png' : '/images/badge-color-light.svg'}
        alt="Bit.Med Estudio"
        className="w-14 h-14 object-contain"
      />
      <div className="flex flex-col leading-none gap-[3px]">
        <span className="display-tight text-[19px] tracking-tight leading-none" style={{ color: 'var(--ink)' }}>
          Bit<span style={{ color: 'var(--ocre)' }}>.</span>Med
        </span>
        <span className="serif-it text-[11.5px] tracking-[0.18em] leading-none" style={{ color: 'var(--muted)' }}>
          estudio
        </span>
      </div>
    </a>
  );
}

const THEME_BUTTONS = [
  { id: 'mixed',  label: 'Mix',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg> },
  { id: 'dark',   label: 'Oscuro',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg> },
  { id: 'light',  label: 'Claro',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg> },
];

export default function Navbar({ onContactClick, onNosotrosClick, onModeChange, mode = 'mixed' }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [progress, setProgress] = useState(0);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop(); else lenis.start();
    return () => lenis.start();
  }, [open, lenis]);

  const isDark = mode === 'dark';
  const bg     = isDark
    ? (scrolled ? 'rgba(38,36,26,0.95)' : 'rgba(38,36,26,0.55)')
    : (scrolled ? 'rgba(241,234,212,0.95)' : 'rgba(241,234,212,0.72)');
  const txt    = isDark ? 'var(--crema)' : 'var(--ink)';
  const muted  = isDark ? 'rgba(241,234,212,0.65)' : 'var(--muted)';
  const border = scrolled ? (isDark ? 'rgba(241,234,212,0.08)' : 'rgba(38,36,26,0.08)') : 'transparent';

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] z-60 origin-left pointer-events-none"
        style={{ transform: `scaleX(${progress})`, background: 'var(--ocre)', transformOrigin: 'left' }}
        aria-hidden
      />

      <header
        className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 backdrop-blur-md"
        style={{ background: bg, borderBottom: `1px solid ${border}` }}
      >
        <nav
          className="max-w-[1320px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between"
          style={{ color: txt }}
          aria-label="Navegación principal"
        >
          <Logo isDark={isDark} />

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1" role="list">
            {NAV_LINKS.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="px-3.5 py-2 rounded-md text-[13.5px] font-medium hover:bg-black/5 transition-colors"
                  style={{ color: muted }}
                  onMouseEnter={e => { e.currentTarget.style.color = txt; }}
                  onMouseLeave={e => { e.currentTarget.style.color = muted; }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={onNosotrosClick}
              className="text-[13.5px] font-medium px-3 py-2 rounded-md transition-colors"
              style={{ color: muted }}
              onMouseEnter={e => { e.currentTarget.style.color = txt; }}
              onMouseLeave={e => { e.currentTarget.style.color = muted; }}
            >
              Nosotros
            </button>
            <button
              onClick={onContactClick}
              className="flex items-center gap-2 pl-4 pr-2 py-2 rounded-full btn-fill text-[13px] font-semibold"
              style={{
                background: isDark ? 'var(--lima)' : 'var(--ink)',
                color: isDark ? 'var(--ink)' : 'var(--crema)',
              }}
            >
              Empezar proyecto
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{
                  background: isDark ? 'var(--ink)' : 'var(--lima)',
                  color: isDark ? 'var(--lima)' : 'var(--ink)',
                }}
              >
                <I.arrowUR className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden w-10 h-10 rounded-md flex items-center justify-center transition-colors"
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            style={{ color: txt }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {open
                ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><I.x className="w-5 h-5" /></motion.div>
                : <motion.div key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><I.menu className="w-5 h-5" /></motion.div>
              }
            </AnimatePresence>
          </button>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t"
              style={{ borderColor: border }}
            >
              <div
                className="px-5 py-4 flex flex-col gap-1"
                style={{ color: txt, background: isDark ? 'var(--tierra)' : 'var(--crema)' }}
              >
                {NAV_LINKS.map(l => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="px-3 py-3 rounded-md text-[14px] font-medium hover:bg-black/5 min-h-[44px] flex items-center"
                  >
                    {l.label}
                  </a>
                ))}
                <button
                  onClick={() => { setOpen(false); onNosotrosClick?.(); }}
                  className="px-3 py-3 rounded-md text-[14px] font-medium hover:bg-black/5 min-h-[44px] flex items-center w-full text-left"
                >
                  Nosotros
                </button>
                {/* Theme switcher mobile */}
                <div className="flex items-center gap-1 mt-1 p-1 rounded-full self-start"
                  style={{ background: 'rgba(26,21,13,0.06)', border: '1px solid var(--crema-edge)' }}>
                  {THEME_BUTTONS.map(b => {
                    const active = mode === b.id;
                    return (
                      <button
                        key={b.id}
                        onClick={() => onModeChange?.(b.id)}
                        aria-label={`Tema ${b.label}`}
                        aria-pressed={active}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full mono text-[11px] tracking-[0.14em] uppercase transition-colors"
                        style={{
                          background: active ? 'var(--ink)' : 'transparent',
                          color: active ? 'var(--lima)' : 'var(--ink-soft)',
                        }}
                      >
                        {b.icon}
                        <span>{b.label}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => { setOpen(false); onContactClick(); }}
                  className="mt-2 px-4 py-3 rounded-full btn-fill text-[14px] font-semibold min-h-[44px]"
                  style={{
                    background: isDark ? 'var(--lima)' : 'var(--ink)',
                    color: isDark ? 'var(--ink)' : 'var(--crema)',
                  }}
                >
                  Empezar proyecto →
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
