import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

/**
 * TESTIMONIOS — para agregar fotos reales:
 *   1. Guardá la foto en public/images/testimonials/nombre-apellido.jpg (400×400 px mínimo)
 *   2. Agregá el campo `photo: '/images/testimonials/nombre-apellido.jpg'` al objeto
 *   3. Cambiá `name` al nombre completo real
 *   El componente muestra la foto si existe, o las iniciales como fallback.
 */
const TESTIMONIALS = [
  {
    name: 'Santiago R.',
    role: 'CEO',
    company: 'LogiTrack Argentina',
    initials: 'SR',
    photo: null,                          // → reemplazá por '/images/testimonials/santiago-r.jpg'
    accentFrom: '#8B5CF6',
    accentTo: '#6D28D9',
    rating: 5,
    tag: 'Automatizaciones',
    quote:
      'Automatizaron todo nuestro flujo de leads con n8n. Lo que antes nos llevaba 3 horas diarias, ahora se hace solo. El ROI fue inmediato y el equipo estuvo disponible en cada paso.',
  },
  {
    name: 'Valentina M.',
    role: 'Fundadora',
    company: 'Orquídea Studio',
    initials: 'VM',
    photo: null,                          // → reemplazá por '/images/testimonials/valentina-m.jpg'
    accentFrom: '#06B6D4',
    accentTo: '#0284C7',
    rating: 5,
    tag: 'Landing Pages',
    quote:
      'La landing page que diseñaron triplicó nuestras consultas en el primer mes. Estética, rápida y que convierte de verdad. Además me explicaron cada decisión de diseño. 100% recomendados.',
  },
  {
    name: 'Marcos D.',
    role: 'Director',
    company: 'Patagonia Inversiones',
    initials: 'MD',
    photo: null,                          // → reemplazá por '/images/testimonials/marcos-d.jpg'
    accentFrom: '#EC4899',
    accentTo: '#BE185D',
    rating: 5,
    tag: 'Micro SaaS',
    quote:
      'Desarrollaron nuestra plataforma SaaS desde cero con comunicación impecable durante todo el proceso. Cumplieron cada plazo y el resultado superó nuestras expectativas. Seguimos trabajando juntos.',
  },
];

function Avatar({ photo, initials, accentFrom, accentTo, name }) {
  if (photo) {
    return (
      <img
        src={photo}
        alt={`Foto de ${name}`}
        width={44}
        height={44}
        className="w-11 h-11 rounded-full object-cover flex-shrink-0 ring-2 ring-white/10"
        loading="lazy"
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className="w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-black flex-shrink-0 ring-2 ring-white/10"
      style={{ background: `linear-gradient(135deg, ${accentFrom}, ${accentTo})` }}
    >
      {initials}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonios"
      className="py-24 px-5 sm:px-8 bg-white/[0.015]"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-4">
            Testimonios
          </span>
          <h2
            id="testimonials-heading"
            className="text-4xl sm:text-5xl font-display font-black tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-slate-500 text-sm mt-4">
            Resultados reales de negocios que decidieron dar el paso.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative flex flex-col p-7 rounded-2xl transition-colors duration-200"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${t.accentFrom}30`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
            >
              {/* Quote icon */}
              <Quote
                size={22}
                aria-hidden="true"
                className="mb-4 flex-shrink-0"
                style={{ color: t.accentFrom, opacity: 0.6 }}
              />

              {/* Stars */}
              <div
                className="flex gap-0.5 mb-4"
                aria-label={`Calificación: ${t.rating} de 5 estrellas`}
                role="img"
              >
                {Array.from({ length: t.rating }, (_, k) => (
                  <Star key={k} size={13} aria-hidden="true" className="text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Quote text */}
              <blockquote className="text-slate-300 text-sm leading-relaxed flex-1 mb-6">
                "{t.quote}"
              </blockquote>

              {/* Author */}
              <figcaption className="flex items-center gap-3 pt-5 border-t border-white/[0.06]">
                <Avatar
                  photo={t.photo}
                  initials={t.initials}
                  accentFrom={t.accentFrom}
                  accentTo={t.accentTo}
                  name={t.name}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-white text-sm font-semibold leading-tight">{t.name}</p>
                  <p className="text-slate-500 text-xs leading-tight mt-0.5">
                    {t.role} · {t.company}
                  </p>
                </div>
                <span
                  className="flex-shrink-0 px-2 py-0.5 rounded-md text-[10px] font-bold"
                  style={{
                    background: `${t.accentFrom}15`,
                    color: t.accentFrom,
                  }}
                >
                  {t.tag}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* "Foto real" nudge — visible only in dev via comment, removed on prod */}
        {/* Para agregar fotos: ver comentario en TESTIMONIALS arriba ↑ */}

      </div>
    </section>
  );
}
