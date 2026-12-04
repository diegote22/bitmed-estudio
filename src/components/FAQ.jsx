import { useState } from 'react';
import { motion } from 'framer-motion';
import I from '../lib/icons';

const FAQS = [
  { q: '¿Cuánto cuesta un proyecto?',           a: 'Landings desde $175k, e-commerce desde $200k, automatizaciones desde $20k. Cotizamos custom para soluciones a medida.' },
  { q: '¿Cuánto tarda la entrega?',              a: 'Entre 4 y 10 días hábiles según complejidad. Te damos un plazo claro antes de arrancar y lo cumplimos.' },
  { q: '¿Qué necesito para empezar?',            a: 'Un 50% del valor total. Con eso arranca discovery, definimos objetivos y empezamos. El otro 50% al entregar.' },
  { q: '¿Tienen soporte después del lanzamiento?', a: 'Sí, 12 meses de soporte incluído. Ajustes, optimizaciones y consultas técnicas sin costo extra.' },
  { q: '¿Trabajan con clientes de toda Argentina?', a: 'Sí, 100% remoto desde Mendoza. Trabajamos en BsAs, Córdoba, Rosario y todo el país por WhatsApp + videollamada.' },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-16 px-5 sm:px-8 paper relative overflow-hidden">
      <div className="absolute inset-0 topo opacity-40 pointer-events-none" aria-hidden />
      <div className="max-w-[900px] mx-auto relative">

        <motion.header
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.55 }}
        >
          <div className="flex items-center justify-center gap-3 mb-5 mono text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--muted)' }}>
            <span className="w-8 h-px" style={{ background: 'var(--ocre)' }} />
            <span>[ §08 — FAQ ]</span>
            <span className="w-8 h-px" style={{ background: 'var(--ocre)' }} />
          </div>
          <h2 className="display text-[clamp(40px,7vw,80px)] ink-text" style={{ color: 'var(--ink)' }}>
            Preguntas <span className="serif-it" style={{ color: 'var(--ocre)' }}>frecuentes</span>.
          </h2>
        </motion.header>

        <div className="space-y-2">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                className={`faq-item${isOpen ? ' is-open' : ''} rounded-xl overflow-hidden transition-colors`}
                style={{ background: '#FBF7EC', border: `1px solid ${isOpen ? 'var(--ocre)' : 'var(--crema-edge)'}` }}
                initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div className="flex items-center gap-4">
                    <span className="mono text-[11px] tracking-[0.16em]" style={{ color: 'var(--muted)' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="display-tight text-[18px] uppercase ink-text" style={{ color: 'var(--ink)' }}>
                      {f.q}
                    </span>
                  </div>
                  <span
                    className={`faq-pill${isOpen ? ' is-open' : ''} w-9 h-9 rounded-full flex items-center justify-center shrink-0`}
                    style={{
                      background: isOpen ? 'var(--ink)' : 'var(--crema-soft)',
                      color: isOpen ? 'var(--lima)' : 'var(--ink)',
                    }}
                  >
                    {isOpen ? <I.minus className="w-4 h-4" /> : <I.plus className="w-4 h-4" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pl-[68px] text-[14px] leading-relaxed ink-soft-text" style={{ color: 'var(--ink-soft)' }}>
                    {f.a}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
