import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/constants';
import { trackPricingCTA, trackWhatsApp } from '../lib/analytics';

const PLANS = [
  {
    id: 'landing',
    name: 'Landing Page',
    tagline: 'Captá leads y vendé tu servicio',
    price: '$175.000',
    priceMax: '$200.000',
    timeframe: '4–7 días',
    accent: '#8B5CF6',
    popular: false,
    features: [
      'Diseño personalizado 100%',
      'Responsive (mobile + desktop)',
      'SEO técnico básico',
      'Formulario de contacto',
      'Integración directa con WhatsApp',
      'Animaciones y efectos visuales',
      'Soporte 12 meses incluido',
    ],
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    tagline: 'Tu tienda online lista para vender',
    price: '$200.000',
    priceMax: '$300.000',
    timeframe: '7–10 días',
    accent: '#06B6D4',
    popular: true,
    features: [
      'Todo lo de Landing Page +',
      'Tienda online completa',
      'Carrito y checkout optimizado',
      'Gestión de stock y productos',
      'Pasarela de pago integrada',
      'Panel de administración',
      'Soporte 12 meses incluido',
    ],
  },
];

const ADDON = {
  name: 'Automatizaciones',
  accent: '#EC4899',
  options: [
    { label: 'Sumado a un e-commerce', price: '+$30.000' },
    { label: 'Para tu web ya creada', price: '+$20.000' },
  ],
  features: [
    'Workflows con n8n',
    'Bots con IA (atención 24/7)',
    'Captura automática de leads → CRM',
    'Reportes y dashboards automáticos',
    'Integraciones: WhatsApp, Gmail, Sheets…',
  ],
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.14, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Pricing({ onContactClick }) {
  return (
    <section
      id="precios"
      className="py-24 px-5 sm:px-8 bg-white/[0.015]"
      aria-labelledby="pricing-heading"
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-widest mb-4">
            Precios
          </span>
          <h2
            id="pricing-heading"
            className="text-4xl sm:text-5xl font-display font-black tracking-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            Inversión clara, sin sorpresas
          </h2>
          <p className="text-slate-400 text-base max-w-lg mx-auto">
            Precios en pesos argentinos. Comenzás con el 50% y pagás el resto
            al recibir tu proyecto terminado.
          </p>
        </motion.div>

        {/* Main plan cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="relative rounded-3xl overflow-hidden"
              style={{
                background: plan.popular
                  ? `linear-gradient(145deg, ${plan.accent}12, rgba(255,255,255,0.03))`
                  : 'rgba(255,255,255,0.02)',
                border: `1px solid ${plan.popular ? plan.accent + '35' : 'rgba(255,255,255,0.07)'}`,
              }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div
                  className="absolute top-0 right-6 px-3 py-1 rounded-b-xl text-[10px] font-black uppercase tracking-widest"
                  style={{ background: plan.accent, color: '#fff' }}
                >
                  Más elegido
                </div>
              )}

              <div className="p-8">
                {/* Name + tagline */}
                <div className="mb-6">
                  <h3
                    className="font-display font-black text-2xl mb-1"
                    style={{ color: plan.accent }}
                  >
                    {plan.name}
                  </h3>
                  <p className="text-slate-400 text-sm">{plan.tagline}</p>
                </div>

                {/* Price range */}
                <div className="mb-2">
                  <div className="flex items-end gap-2">
                    <span className="font-display font-black text-4xl text-white">
                      {plan.price}
                    </span>
                    <span className="text-slate-500 text-lg mb-1">– {plan.priceMax}</span>
                  </div>
                  <p className="text-slate-600 text-xs mt-1">ARS · pesos argentinos</p>
                </div>

                {/* Timeframe */}
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-8"
                  style={{ background: `${plan.accent}12`, color: plan.accent }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  Entrega en {plan.timeframe}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                      <Check
                        size={15}
                        className="flex-shrink-0 mt-0.5"
                        style={{ color: plan.accent }}
                        aria-hidden="true"
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => { trackPricingCTA(plan.id); onContactClick(); }}
                  className="w-full py-3.5 rounded-2xl font-bold text-sm transition-all duration-200 min-h-[48px]"
                  style={
                    plan.popular
                      ? {
                          background: `linear-gradient(135deg, ${plan.accent}, ${plan.accent}cc)`,
                          color: '#fff',
                          boxShadow: `0 8px 24px ${plan.accent}35`,
                        }
                      : {
                          background: 'rgba(255,255,255,0.05)',
                          color: '#fff',
                          border: '1px solid rgba(255,255,255,0.1)',
                        }
                  }
                  onMouseEnter={e => {
                    if (plan.popular) e.currentTarget.style.boxShadow = `0 12px 32px ${plan.accent}50`;
                    else e.currentTarget.style.background = 'rgba(255,255,255,0.09)';
                  }}
                  onMouseLeave={e => {
                    if (plan.popular) e.currentTarget.style.boxShadow = `0 8px 24px ${plan.accent}35`;
                    else e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  }}
                >
                  Empezar proyecto
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add-on: Automatizaciones */}
        <motion.div
          custom={2}
          variants={cardVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="rounded-3xl p-8"
          style={{
            background: `linear-gradient(135deg, ${ADDON.accent}08, rgba(255,255,255,0.02))`,
            border: `1px solid ${ADDON.accent}25`,
          }}
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-8">

            {/* Left */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${ADDON.accent}18`, color: ADDON.accent }}
                >
                  <Zap size={16} aria-hidden="true" />
                </div>
                <h3 className="font-display font-black text-xl" style={{ color: ADDON.accent }}>
                  {ADDON.name}
                </h3>
                <span
                  className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider"
                  style={{ background: `${ADDON.accent}18`, color: ADDON.accent }}
                >
                  Add-on
                </span>
              </div>
              <p className="text-slate-400 text-sm mb-5">
                Automatizá tus procesos con n8n e IA. Sumalo a tu proyecto nuevo o a un sitio que ya tenés.
              </p>

              {/* Features grid */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ADDON.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check size={13} style={{ color: ADDON.accent }} aria-hidden="true" className="flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: pricing options */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:min-w-[220px]">
              {ADDON.options.map((opt) => (
                <div
                  key={opt.label}
                  className="flex items-center justify-between gap-4 px-5 py-4 rounded-2xl"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                >
                  <span className="text-slate-400 text-xs leading-tight">{opt.label}</span>
                  <span
                    className="font-display font-black text-xl whitespace-nowrap"
                    style={{ color: ADDON.accent }}
                  >
                    {opt.price}
                  </span>
                </div>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => { trackPricingCTA('automatizacion_addon'); trackWhatsApp('pricing'); }}
                className="flex items-center justify-center py-3.5 rounded-2xl font-bold text-sm text-white transition-all duration-200 min-h-[48px]"
                style={{ background: `${ADDON.accent}20`, border: `1px solid ${ADDON.accent}40`, color: ADDON.accent }}
                onMouseEnter={e => { e.currentTarget.style.background = `${ADDON.accent}30`; }}
                onMouseLeave={e => { e.currentTarget.style.background = `${ADDON.accent}20`; }}
              >
                Consultar por WhatsApp
              </a>
            </div>

          </div>
        </motion.div>

        {/* Footer note */}
        <motion.p
          className="text-center text-slate-600 text-xs mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Todos los precios incluyen soporte post-lanzamiento de 12 meses · Comenzás abonando el 50%
        </motion.p>

      </div>
    </section>
  );
}
