import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/constants';

const FAQS = [
  {
    q: '¿Cuánto cuesta un proyecto?',
    a: (
      <div className="space-y-3">
        <p>Los precios varían según el tipo de proyecto:</p>
        <ul className="space-y-2">
          <li className="flex items-start gap-3">
            <span className="mt-1 w-2 h-2 rounded-full bg-violet-400 flex-shrink-0" />
            <span><strong className="text-slate-200">Landing pages:</strong> $175.000 – $200.000</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-1 w-2 h-2 rounded-full bg-cyan-400 flex-shrink-0" />
            <span><strong className="text-slate-200">E-commerce:</strong> $200.000 – $300.000</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-1 w-2 h-2 rounded-full bg-pink-400 flex-shrink-0" />
            <span>
              <strong className="text-slate-200">Automatizaciones:</strong> $30.000 sumado a un e-commerce,
              o $20.000 si ya tenés tu propio sitio web y querés incorporarlas.
            </span>
          </li>
        </ul>
      </div>
    ),
    accent: '#8B5CF6',
  },
  {
    q: '¿Cuánto tiempo tarda la entrega?',
    a: 'Entre 4 y 10 días hábiles según la complejidad del proyecto. Una landing page sencilla puede estar lista en menos tiempo, mientras que un e-commerce completo con automatizaciones puede llegar al límite superior. Siempre te damos un plazo estimado claro antes de empezar.',
    accent: '#06B6D4',
  },
  {
    q: '¿Qué necesito para empezar?',
    a: 'Solo un pago del 50% del valor total del proyecto. Con eso arrancamos el proceso de descubrimiento, definimos objetivos y ponemos manos a la obra. El 50% restante se abona al entregar el proyecto finalizado.',
    accent: '#F59E0B',
  },
  {
    q: '¿Tienen soporte después del lanzamiento?',
    a: 'Sí. Todos nuestros proyectos incluyen soporte post-lanzamiento por 12 meses. Si algo falla, necesitás un ajuste o surge alguna duda técnica, estamos disponibles para ayudarte sin costo adicional durante ese período.',
    accent: '#10B981',
  },
  {
    q: '¿Trabajan con clientes de toda Argentina?',
    a: 'Sí, trabajamos de forma 100% remota con clientes de todo el país. Somos un estudio basado en Mendoza pero nuestros proyectos llegan a Buenos Aires, Córdoba, Rosario y cualquier punto de Argentina. La comunicación es por WhatsApp y videollamada.',
    accent: '#EC4899',
  },
];

function FAQItem({ item, index, isOpen, onToggle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      <div
        className="rounded-2xl border transition-colors duration-200 overflow-hidden"
        style={{
          background: isOpen ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)',
          borderColor: isOpen ? `${item.accent}35` : 'rgba(255,255,255,0.07)',
        }}
      >
        {/* Question row */}
        <button
          onClick={onToggle}
          aria-expanded={isOpen}
          className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer group min-h-[64px]"
        >
          {/* Accent dot */}
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full flex-shrink-0 transition-all duration-300"
            style={{ background: isOpen ? item.accent : 'rgba(255,255,255,0.2)' }}
          />

          <span
            className="flex-1 font-semibold text-[15px] leading-snug transition-colors duration-200"
            style={{ color: isOpen ? '#fff' : '#cbd5e1' }}
          >
            {item.q}
          </span>

          {/* Toggle icon */}
          <span
            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200"
            style={{
              background: isOpen ? `${item.accent}20` : 'rgba(255,255,255,0.05)',
              color: isOpen ? item.accent : '#64748b',
            }}
            aria-hidden="true"
          >
            {isOpen ? <Minus size={15} /> : <Plus size={15} />}
          </span>
        </button>

        {/* Answer */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="answer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="px-6 pb-6 pl-[3.25rem] text-slate-400 text-sm leading-relaxed">
                {typeof item.a === 'string' ? <p>{item.a}</p> : item.a}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => setOpenIndex(prev => (prev === i ? null : i));

  return (
    <section
      id="faq"
      className="py-24 px-5 sm:px-8"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-widest mb-4">
            FAQ
          </span>
          <h2
            id="faq-heading"
            className="text-4xl sm:text-5xl font-display font-black tracking-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            Preguntas frecuentes
          </h2>
          <p className="text-slate-400 text-base max-w-md mx-auto">
            Todo lo que necesitás saber antes de empezar tu proyecto.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {FAQS.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-slate-500 text-sm mb-4">¿Tenés alguna otra duda?</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 min-h-[44px]"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #6D28D9)', boxShadow: '0 4px 20px rgba(124,58,237,0.3)' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #8B5CF6, #7C3AED)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #7C3AED, #6D28D9)'; }}
          >
            Consultanos por WhatsApp
          </a>
        </motion.div>

      </div>
    </section>
  );
}
