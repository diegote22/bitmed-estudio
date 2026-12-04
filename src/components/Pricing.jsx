import { motion } from 'framer-motion';
import I from '../lib/icons';

const TIERS = [
  {
    name: 'Landing',
    price: '$175k', priceMax: '$200k', cur: 'ARS',
    blurb: 'Página única para captar leads, presentar producto o convertir tráfico.',
    items: ['Diseño + copy incluído', 'Hasta 5 secciones', 'Animaciones suaves', 'SEO técnico básico', 'Hosting primer año'],
    eta: '4–7 días', cta: 'Empezar landing',
    featured: false, accent: 'var(--ocre)',
  },
  {
    name: 'E-commerce',
    price: '$200k', priceMax: '$300k', cur: 'ARS',
    blurb: 'Tienda online completa con pasarela, stock y panel de gestión.',
    items: ['Catálogo ilimitado', 'MP + Stripe + Transferencia', 'Panel admin propio', 'Email automático orden', 'Integración WhatsApp', '+1 automatización n8n'],
    eta: '7–10 días', cta: 'Quiero mi tienda',
    featured: true, accent: 'var(--lima-deep)',
  },
  {
    name: 'Custom',
    price: 'Cotizá', priceMax: '', cur: '',
    blurb: 'Soluciones web a medida, micro-SaaS, dashboards o sistemas internos.',
    items: ['Discovery + scope', 'Stack a definir', 'Multi-rol + auth', 'CI/CD configurado', 'Soporte 12 meses'],
    eta: 'Variable', cta: 'Hablar del proyecto',
    featured: false, accent: 'var(--ink-soft)',
  },
];

export default function Pricing({ onContactClick }) {
  return (
    <section
      id="precios"
      className="py-24 px-5 sm:px-8 relative overflow-hidden ridge-top ridge-bottom-dark"
      style={{ background: 'var(--tierra)', color: 'var(--crema)', borderColor: 'var(--tierra-line)' }}
    >
      <div className="absolute inset-0 topo-dark opacity-100 pointer-events-none" aria-hidden />
      <div className="max-w-[1320px] mx-auto relative">

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14 items-end">
          <div className="lg:col-span-8">
            <motion.div
              className="flex items-center gap-3 mb-5 mono text-[11px] uppercase tracking-[0.22em]"
              style={{ color: 'rgba(241,234,216,0.6)' }}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-px" style={{ background: 'var(--lima)' }} />
              <span>[ §03 — Precios transparentes ]</span>
            </motion.div>
            <motion.h2
              className="display text-[clamp(40px,7vw,96px)]"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.05 }}
            >
              Precios <span className="serif-it" style={{ color: 'var(--lima)' }}>justos</span>,
              <br />sin sorpresas.
            </motion.h2>
          </div>
          <motion.p
            className="lg:col-span-4 serif-it text-[18px] leading-snug"
            style={{ color: 'rgba(241,234,216,0.75)' }}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
          >
            Pagás 50% al arrancar, 50% al entregar. Soporte 12 meses incluído. Lo que ves es lo que vale.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {TIERS.map((t, idx) => (
            <motion.article
              key={t.name}
              className="relative p-8 rounded-2xl flex flex-col"
              style={{
                background: t.featured ? 'var(--lima)' : 'var(--tierra-soft)',
                color: t.featured ? 'var(--ink)' : 'var(--crema)',
                border: `1px solid ${t.featured ? 'var(--lima-deep)' : 'var(--tierra-line)'}`,
              }}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              {t.featured && (
                <span
                  className="absolute -top-3 left-6 px-3 py-1 rounded-full mono text-[10px] tracking-[0.2em] uppercase"
                  style={{ background: 'var(--ink)', color: 'var(--lima)' }}
                >
                  ★ Más elegido
                </span>
              )}

              <div className="flex items-baseline justify-between mb-4">
                <h3 className="display-tight text-[34px] uppercase">{t.name}</h3>
                <span className="mono text-[10px] uppercase tracking-[0.16em] opacity-70">{t.eta}</span>
              </div>

              <div className="mb-5">
                <span className="display text-[64px] leading-none">{t.price}</span>
                {t.priceMax && <span className="display text-[28px] opacity-60 ml-1">– {t.priceMax}</span>}
                {t.cur && <span className="ml-2 mono text-[11px] tracking-[0.18em] uppercase opacity-60">{t.cur}</span>}
              </div>

              <p className="text-[14px] leading-relaxed mb-6 opacity-80">{t.blurb}</p>

              <ul className="space-y-2.5 mb-8 flex-1">
                {t.items.map(it => (
                  <li key={it} className="flex items-start gap-2.5 text-[13.5px]">
                    <I.check
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: t.featured ? 'var(--ocre-deep)' : 'var(--lima)' }}
                    />
                    <span className={t.featured ? '' : 'opacity-90'}>{it}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={onContactClick}
                className="flex items-center justify-between gap-2 pl-5 pr-2 py-3 rounded-full text-[13px] font-semibold w-full transition-opacity hover:opacity-90"
                style={{
                  background: t.featured ? 'var(--ink)' : 'var(--lima)',
                  color: t.featured ? 'var(--lima)' : 'var(--ink)',
                }}
              >
                {t.cta}
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: t.featured ? 'var(--lima)' : 'var(--ink)',
                    color: t.featured ? 'var(--ink)' : 'var(--lima)',
                  }}
                >
                  <I.arrowUR className="w-4 h-4" />
                </span>
              </button>
            </motion.article>
          ))}
        </div>

        <p className="text-center mt-10 text-[12.5px] mono tracking-[0.12em] uppercase" style={{ color: 'rgba(241,234,216,0.55)' }}>
          ↳ +30k automatización adicional · +20k integración con sitio existente
        </p>
      </div>
    </section>
  );
}
