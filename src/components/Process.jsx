import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Code2, TrendingUp } from 'lucide-react';

const STEPS = [
  {
    Icon: MessageCircle,
    number: '01',
    title: 'Descubrimiento',
    timeframe: '1–2 días',
    desc: 'Analizamos tu negocio, tu audiencia y tus objetivos. Definimos la estrategia digital y el alcance del proyecto sin tecnicismos.',
  },
  {
    Icon: Code2,
    number: '02',
    title: 'Diseño & Desarrollo',
    timeframe: '1–4 semanas',
    desc: 'Diseñamos cada pixel con intención. Desarrollamos con las tecnologías más modernas, iterando con tu feedback en tiempo real.',
  },
  {
    Icon: TrendingUp,
    number: '03',
    title: 'Lanzamiento & Escala',
    timeframe: 'Ongoing',
    desc: 'Desplegamos, medimos y optimizamos. Tu proyecto vive, crece y tenés acceso total a los métricas y resultados.',
  },
];

export default function Process() {
  return (
    <section
      id="proceso"
      className="py-24 px-4 sm:px-6 bg-white/[0.015]"
      aria-labelledby="process-heading"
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
            Proceso
          </span>
          <h2
            id="process-heading"
            className="text-4xl sm:text-5xl font-display font-black tracking-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            Simple, claro y sin sorpresas
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Un proceso probado que garantiza resultados de calidad, en tiempo y dentro del presupuesto acordado.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Connector line – desktop only */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-10 left-[calc(16.66%+2.5rem)] right-[calc(16.66%+2.5rem)] h-px"
            style={{
              background:
                'linear-gradient(to right, rgba(139,92,246,0.3), rgba(6,182,212,0.3), rgba(139,92,246,0.3))',
            }}
          />

          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.14 }}
              className="relative flex flex-col items-center text-center p-8 rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:border-white/[0.12] transition-colors duration-200"
            >
              {/* Icon circle */}
              <div className="relative z-10 w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500/15 to-cyan-500/15 border border-white/[0.08] flex items-center justify-center mb-6">
                <step.Icon size={28} className="text-violet-300" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 text-white text-[10px] font-black flex items-center justify-center"
                >
                  {i + 1}
                </span>
              </div>

              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-600 mb-1">
                {step.timeframe}
              </span>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
