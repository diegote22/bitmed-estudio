import { motion } from 'framer-motion';
import I from '../lib/icons';

const SERVICES = [
  {
    n: '01', icon: 'layout', title: 'Landing Pages',
    desc: 'Páginas de alto impacto pensadas para convertir. Copy, diseño y desarrollo en un solo entregable.',
    tags: ['Copy + Diseño', 'Animaciones', 'SEO básico'], accent: 'var(--ocre)',
  },
  {
    n: '02', icon: 'palette', title: 'Branding & Identidad',
    desc: 'Sistema visual completo: logo, paleta, tipografía y guías de uso. Identidad que aguanta años.',
    tags: ['Logo', 'Sistema', 'Guidelines'], accent: 'var(--lima-deep)',
  },
  {
    n: '03', icon: 'shop', title: 'E-commerce',
    desc: 'Tiendas online con pasarela de pago, gestión de stock y panel de admin. Vender desde el día uno.',
    tags: ['MP / Stripe', 'Stock', 'Admin'], accent: 'var(--ocre-deep)',
  },
  {
    n: '04', icon: 'globe', title: 'Soluciones Web',
    desc: 'Aplicaciones full-stack a medida: dashboards, portales internos, sistemas de reservas, CRM.',
    tags: ['Full-stack', 'Auth', 'Dashboards'], accent: 'var(--ink-soft)',
  },
  {
    n: '05', icon: 'layers', title: 'Micro SaaS',
    desc: 'Producto digital propio o whitelabel. Subscripciones, multi-tenant y onboarding automatizado.',
    tags: ['Subs', 'Multi-tenant', 'API'], accent: 'var(--ocre)',
  },
  {
    n: '06', icon: 'zap', title: 'Automatizaciones IA',
    desc: 'Conectamos formularios, CRM, WhatsApp, Slack y Gmail con n8n e IA. Cero intervención manual.',
    tags: ['n8n', 'OpenAI', 'WhatsApp'], accent: 'var(--lima-deep)',
  },
];

const ICON_MAP = {
  layout: I.layout, palette: I.palette, shop: I.shop,
  globe: I.globe,   layers: I.layers,   zap: I.zap,
};

export default function Services() {
  return (
    <section id="servicios" className="py-24 px-5 sm:px-8 paper relative overflow-hidden">
      <div className="absolute inset-0 topo opacity-40 pointer-events-none" aria-hidden />
      <div className="max-w-[1320px] mx-auto relative">

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14 items-end">
          <div className="lg:col-span-8">
            <motion.div
              className="flex items-center gap-3 mb-5 mono text-[11px] uppercase tracking-[0.22em]"
              style={{ color: 'var(--muted)' }}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-px" style={{ background: 'var(--ocre)' }} />
              <span>[ §02 — Servicios ]</span>
            </motion.div>
            <motion.h2
              className="display text-[clamp(40px,7vw,96px)] ink-text"
              style={{ lineHeight: 1.05, color: 'var(--ink)' }}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.05 }}
            >
              <span>Todo lo que tu marca</span><br />
              <span>necesita, </span>
              <span style={{
                background: 'var(--lima)', color: 'var(--ink)',
                padding: '0.12em 0.14em 0.22em', lineHeight: 1.35,
                boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
              }}>bajo un mismo techo</span>
              <span style={{ color: 'var(--ocre)' }}>.</span>
            </motion.h2>
          </div>
          <motion.p
            className="lg:col-span-4 serif-it text-[18px] leading-snug ink-soft-text"
            style={{ color: 'var(--ink-soft)' }}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
          >
            Seis capas de trabajo conectadas. Vos elegís cuál necesitás — nosotros las hacemos hablar entre sí.
          </motion.p>
        </header>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px light-grid"
          style={{ background: 'var(--crema-edge)', border: '1px solid var(--crema-edge)' }}
        >
          {SERVICES.map((s, idx) => {
            const Ico = ICON_MAP[s.icon];
            return (
              <motion.article
                key={s.n}
                className="light-card group relative p-7 transition-colors duration-200 cursor-default"
                style={{ background: '#FAF4E4' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--crema)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#FAF4E4'; }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <div className="flex items-start justify-between mb-6">
                  <span className="mono text-[11px] tracking-[0.18em] muted-text" style={{ color: 'var(--muted)' }}>
                    {s.n} / 06
                  </span>
                  <Ico className="w-7 h-7" style={{ color: s.accent }} />
                </div>
                <h3 className="display-tight text-[28px] leading-[1] mb-3 uppercase ink-text" style={{ color: 'var(--ink)' }}>
                  {s.title}
                </h3>
                <p className="text-[14px] leading-relaxed mb-5 ink-soft-text" style={{ color: 'var(--ink-soft)' }}>
                  {s.desc}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {s.tags.map(t => (
                    <span
                      key={t}
                      className="chip-soft px-2.5 py-1 rounded-full text-[11px] mono uppercase tracking-[0.1em]"
                      style={{ background: 'var(--crema-soft)', color: 'var(--ink-soft)', border: '1px solid var(--crema-edge)' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="absolute top-7 right-7 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--ink)', color: 'var(--lima)' }}>
                    <I.arrowUR className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
