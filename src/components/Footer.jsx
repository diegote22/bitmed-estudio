import { motion } from 'framer-motion';
import I from '../lib/icons';

const WHATSAPP_URL = 'https://wa.me/5492615590979';

const FOOT_NAV = {
  Servicios: ['Landing Pages', 'Branding', 'E-commerce', 'Soluciones Web', 'Micro SaaS', 'Automatizaciones', 'Precios'],
  Empresa:   ['Portafolio', 'Nosotros', 'Blog', 'FAQ', 'Testimonios', 'WhatsApp'],
  Legal:     ['Aviso legal', 'Privacidad', 'Cookies', 'Términos'],
};

const SOCIALS = [
  { k: 'instagram', label: 'Instagram', Icon: I.instagram, url: '#' },
  { k: 'facebook',  label: 'Facebook',  Icon: I.facebook,  url: '#' },
  { k: 'youtube',   label: 'YouTube',   Icon: I.youtube,   url: '#' },
  { k: 'x',         label: 'X / Twitter', Icon: I.xtwitter, url: '#' },
];

export default function Footer() {
  return (
    <footer
      className="px-5 sm:px-8 pt-20 pb-8 relative overflow-hidden ridge-top-dark"
      style={{ background: 'var(--tierra)', color: 'var(--crema)', borderColor: 'var(--tierra-line)' }}
    >
      {/* Mountain silhouette */}
      <div
        className="absolute bottom-0 left-0 right-0 opacity-[0.18] pointer-events-none"
        style={{ color: 'var(--lima)' }}
        aria-hidden
      >
        <I.mountains className="w-full h-[200px]" />
      </div>

      <div className="max-w-[1320px] mx-auto relative">

        {/* Big wordmark */}
        <motion.div
          className="mb-16 pb-12 ridge-bottom-dark"
          style={{ borderColor: 'var(--tierra-line)' }}
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
        >
          <div className="display text-[clamp(80px,18vw,260px)] leading-[0.85] tracking-tight">
            <span className="block">Bit<span style={{ color: 'var(--ocre)' }}>.</span>Med</span>
            <span className="block serif-it text-[0.5em]" style={{ color: 'rgba(241,234,212,0.5)' }}>estudio</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

          {/* Brand column */}
          <div className="md:col-span-4">
            <p className="serif-it text-[20px] leading-snug mb-6" style={{ color: 'rgba(241,234,216,0.85)' }}>
              Estudio digital boutique al pie de los Andes — diseño, código y automatización para negocios argentinos.
            </p>

            <div className="flex flex-col gap-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl mono text-[12px] tracking-[0.1em] uppercase w-fit transition-opacity hover:opacity-80"
                style={{ background: 'rgba(200,225,74,0.1)', border: '1px solid rgba(200,225,74,0.25)', color: 'var(--lima)' }}
              >
                <I.whatsapp className="w-4 h-4" /> +54 9 261 559-0979
              </a>
              <a
                href="mailto:hola@bitmedestudio.com"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl mono text-[12px] tracking-[0.1em] uppercase w-fit transition-opacity hover:opacity-80"
                style={{ background: 'rgba(216,148,96,0.1)', border: '1px solid rgba(216,148,96,0.25)', color: 'var(--ocre-soft)' }}
              >
                <I.mail className="w-4 h-4" /> hola@bitmedestudio.com
              </a>
            </div>

            {/* Socials */}
            <div className="mt-6">
              <p className="mono text-[10px] tracking-[0.22em] uppercase mb-3" style={{ color: 'rgba(241,234,216,0.45)' }}>
                [ Seguinos ]
              </p>
              <div className="flex items-center gap-2">
                {SOCIALS.map(s => (
                  <a
                    key={s.k}
                    href={s.url}
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                    style={{ background: 'rgba(241,234,216,0.06)', border: '1px solid var(--tierra-line)', color: 'var(--crema)' }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'var(--lima)';
                      e.currentTarget.style.color = 'var(--ink)';
                      e.currentTarget.style.borderColor = 'var(--lima-deep)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(241,234,216,0.06)';
                      e.currentTarget.style.color = 'var(--crema)';
                      e.currentTarget.style.borderColor = 'var(--tierra-line)';
                    }}
                  >
                    <s.Icon className="w-[18px] h-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(FOOT_NAV).map(([k, items]) => (
            <div key={k} className="md:col-span-2 lg:col-span-2">
              <h3 className="mono text-[10px] tracking-[0.22em] uppercase mb-4" style={{ color: 'var(--lima)' }}>{k}</h3>
              <ul className="space-y-2">
                {items.map(it => (
                  <li key={it}>
                    <a href="#" className="text-[13.5px] hover:underline transition-opacity hover:opacity-80" style={{ color: 'rgba(241,234,216,0.7)' }}>
                      {it}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-16 pt-6 pb-20 sm:pb-0 border-t flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
          style={{ borderColor: 'var(--tierra-line)' }}
        >
          <p className="mono text-[10px] tracking-[0.18em] uppercase" style={{ color: 'rgba(241,234,216,0.5)' }}>
            © 2026 Bit.Med Estudio · Mendoza, AR · 33°5′22.69″S 68°27′37.04″O · ALT 657 m s.n.m.
          </p>
          <p className="mono text-[10px] tracking-[0.18em] uppercase" style={{ color: 'rgba(241,234,216,0.5)' }}>
            Hecho con <span style={{ color: 'var(--lima)', fontWeight: 600, letterSpacing: '0.22em' }}>PASIÓN</span>, al pie del Aconcagua
          </p>
        </div>
      </div>
    </footer>
  );
}
