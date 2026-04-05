import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/constants';
import { trackWhatsApp } from '../lib/analytics';

const NAV_LINKS = [
  { href: '#servicios',     label: 'Servicios'      },
  { href: '#precios',       label: 'Precios'        },
  { href: '#proyectos',     label: 'Portafolio'     },
  { href: '#automatizacion',label: 'Automatización' },
  { href: '#faq',           label: 'FAQ'            },
];

const WA_ICON = (
  <svg aria-hidden="true" className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function Navbar({ user, onLogin, onLogout }) {
  const [isOpen, setIsOpen]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress }   = useScroll();
  const isLoggedIn = user && !user.isAnonymous;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const close = () => {
    document.body.style.overflow = '';
    setIsOpen(false);
  };

  const closeAndScroll = (href) => (e) => {
    e.preventDefault();
    close();
    // Wait for menu exit animation (200ms) then scroll
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }, 220);
  };

  return (
    <>
      {/* ── Scroll progress bar ─────────────────────────────────────── */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left"
        style={{
          scaleX: scrollYProgress,
          background: 'linear-gradient(to right, #8B5CF6, #06B6D4)',
        }}
      />

      {/* ── Header ──────────────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? 'bg-[#09090F]/96 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
        style={scrolled || isOpen ? { boxShadow: '0 1px 0 rgba(255,255,255,0.04)' } : {}}
      >
        <nav
          className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between"
          aria-label="Navegación principal"
        >
          {/* Logo */}
          <a href="#" onClick={close} className="flex items-center gap-1.5 rounded-lg group">
            <img
              src="/images/logo_bit_med_estudio.png"
              alt=""
              aria-hidden="true"
              className="h-11 w-auto transition-transform duration-200 group-hover:scale-105 flex-shrink-0"
              style={{ mixBlendMode: 'screen' }}
              draggable="false"
            />
            <span className="font-bold text-[15px] text-white leading-none">
              Bit<span className="text-violet-400">.</span>Med
              <span className="text-slate-500 font-normal"> Estudio</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-0.5" role="list">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="relative px-4 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-white transition-colors duration-150 group"
                >
                  {label}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-4 right-4 h-px bg-violet-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left rounded-full"
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsApp('navbar')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold transition-all duration-150 min-h-[44px]"
              style={{ background: '#25D366', boxShadow: '0 4px 14px rgba(37,211,102,0.25)' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#20C55A'; }}
              onMouseLeave={e => { e.currentTarget.style.background = '#25D366'; }}
            >
              {WA_ICON}
              WhatsApp
            </a>

          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(v => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden flex items-center justify-center w-11 h-11 rounded-xl text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors duration-150"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isOpen
                ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><X size={20} aria-hidden="true" /></motion.div>
                : <motion.div key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><Menu size={20} aria-hidden="true" /></motion.div>
              }
            </AnimatePresence>
          </button>
        </nav>
      </header>

      {/* ── Mobile menu ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-[#09090F]/98 backdrop-blur-xl border-b border-white/[0.06] md:hidden"
          >
            <nav className="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-1">
              {NAV_LINKS.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={closeAndScroll(href)}
                  className="px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors duration-150 min-h-[44px] flex items-center"
                >
                  {label}
                </a>
              ))}
              <div className="mt-4 pt-4 border-t border-white/[0.06] flex flex-col gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => { close(); trackWhatsApp('navbar_mobile'); }}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-white text-sm font-semibold min-h-[44px]"
                  style={{ background: '#25D366' }}
                >
                  {WA_ICON}
                  Escribinos por WhatsApp
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
