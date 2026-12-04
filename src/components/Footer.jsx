import I from '../lib/icons';
import { Logo } from './Navbar';
import { WHATSAPP_URL } from '../lib/constants';
import { trackWhatsApp } from '../lib/analytics';
import useSectionNav from '../lib/useSectionNav';

const COLS = [
  {
    title: 'Servicios',
    links: [
      { l: 'Landing pages',  h: '#servicios' },
      { l: 'Branding',       h: '#servicios' },
      { l: 'E-commerce',     h: '#servicios' },
      { l: 'Soluciones web', h: '#servicios' },
      { l: 'Automatizaciones', h: '#automatizacion' },
      { l: 'Precios',        h: '#precios' },
    ],
  },
  {
    title: 'Estudio',
    links: [
      { l: 'Proyectos', h: '#proyectos' },
      { l: 'Nosotros',  h: '#/nosotros' },
      { l: 'Proceso',   h: '#proceso' },
      { l: 'Blog',      h: '#blog' },
      { l: 'FAQ',       h: '#faq' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { l: 'Aviso legal', h: '/aviso-legal.html' },
      { l: 'Privacidad',  h: '/privacidad.html' },
      { l: 'Cookies',     h: '/cookies.html' },
    ],
  },
];

export default function Footer({ isHome = true, onGoHome, onNosotrosClick }) {
  const goTo = useSectionNav({ isHome, onGoHome });
  const handle = h => e => {
    if (!h.startsWith('#')) return; // páginas estáticas (legales): navegación normal
    e.preventDefault();
    if (h === '#/nosotros') onNosotrosClick?.();
    else goTo(h.slice(1));
  };

  return (
    <footer className="bm-footer">
      <div className="bm-container">
        <div className="bm-footer__cols">
          <div>
            <Logo ink />
            <p className="bm-small max-w-[260px] mt-3">
              Estudio digital: diseño, código y automatización para negocios argentinos. Mendoza, AR.
            </p>
            <p className="bm-small mt-3 grid gap-1">
              <a href="mailto:hola@bitmedestudio.com" className="inline-flex items-center gap-2">
                <I.mail className="w-4 h-4" aria-hidden="true" /> hola@bitmedestudio.com
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp('footer')}
                className="inline-flex items-center gap-2"
              >
                <I.whatsapp className="w-4 h-4" aria-hidden="true" /> +54 9 261 559-0979
              </a>
            </p>
          </div>

          {COLS.map(c => (
            <nav key={c.title} aria-label={c.title}>
              <h3>{c.title}</h3>
              <ul>
                {c.links.map(({ l, h }) => (
                  <li key={l}>
                    <a href={h} onClick={handle(h)}>{l}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-2 mt-12 pt-6 bm-small" style={{ borderTop: '1px solid var(--line)' }}>
          <span>© {new Date().getFullYear()} Bit.Med Estudio</span>
          <span>Diseño, código y automatización</span>
        </div>

        {/* wordmark decorativo (color `line` a propósito) */}
        <svg className="bm-footer__mark" viewBox="0 0 1000 200" aria-hidden="true" focusable="false">
          <text x="500" y="176" textAnchor="middle" fill="currentColor">Bit.Med</text>
        </svg>
      </div>
    </footer>
  );
}
