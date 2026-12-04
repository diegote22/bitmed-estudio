import { motion } from 'framer-motion';
import I from '../lib/icons';

const TEAM = [
  {
    name: 'Diego Godoy Torres',
    role: 'Desarrollo Full-stack · Automatizaciones',
    bio: 'Del diseño al deploy. React, Node, MERN, PERN, T3 Stack, React + Supabase, Laravel TALL Stack, n8n e IA para construir productos que escalan.',
    tags: ['MERN', 'PERN', 'T3', 'TALL', 'n8n', 'OpenAI'],
    accent: 'var(--ocre)',
    img: '/images/remera_bitmed_diego.png',
  },
  {
    name: 'Fer Andrawos',
    role: 'Diseño & Estrategia · Branding',
    bio: 'Diseñadora gráfica especializada en sistemas de marca. Identidades que comunican con propósito.',
    tags: ['Branding', 'Sistema', 'Editorial'],
    accent: 'var(--lima-deep)',
    img: '/images/remera_bitmed_fer.png',
  },
];

export default function Staff({ onNosotrosClick }) {
  return (
    <section
      id="equipo"
      className="py-24 px-5 sm:px-8 ridge-top ridge-bottom-dark relative overflow-hidden"
      style={{ background: 'var(--tierra)', color: 'var(--crema)', borderColor: 'var(--tierra-line)' }}
    >
      <div className="absolute inset-0 topo-dark opacity-100 pointer-events-none" aria-hidden />
      <div className="max-w-[1320px] mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left — copy */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-5 mono text-[11px] uppercase tracking-[0.22em]" style={{ color: 'rgba(241,234,216,0.6)' }}>
              <span className="w-8 h-px" style={{ background: 'var(--lima)' }} />
              <span>[ §05 — Equipo ]</span>
            </div>
            <h2 className="display text-[clamp(40px,7vw,84px)] mb-6" style={{ lineHeight: 1.05 }}>
              Pequeños,<br />
              <span className="serif-it" style={{ color: 'var(--lima)' }}>obsesivos</span>,<br />
              cercanos.
            </h2>
            <p className="serif-it text-[20px] leading-snug mb-6" style={{ color: 'rgba(241,234,216,0.85)' }}>
              No somos una agencia de cien personas. Somos quienes tomamos la llamada y quienes escribimos el código.
            </p>
            <p className="text-[14px] leading-relaxed mb-6" style={{ color: 'rgba(241,234,216,0.7)' }}>
              Estudio boutique en Mendoza, Argentina. Nos dedicamos a poca gente y mucha atención. Cada proyecto pasa por las mismas dos manos del principio al final.
            </p>
            <button
              onClick={onNosotrosClick}
              className="inline-flex items-center gap-2 mono text-[12px] uppercase tracking-[0.18em] pb-1 border-b bg-transparent"
              style={{ color: 'var(--lima)', borderColor: 'var(--lima)' }}
            >
              Conocé al equipo <I.arrowUR className="w-3.5 h-3.5" />
            </button>
          </motion.div>

          {/* Right — cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TEAM.map((m, idx) => (
              <motion.article
                key={m.name}
                className="rounded-2xl p-6 card-ridge-dark relative overflow-hidden"
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="aspect-4/5 rounded-xl mb-5 relative overflow-hidden">
                  <img
                    src={m.img}
                    alt={m.name}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, var(--tierra) 0%, transparent 100%)' }}
                  />
                </div>
                <h3 className="display-tight text-[22px] uppercase mb-1">{m.name}</h3>
                <p className="mono text-[10.5px] tracking-[0.14em] uppercase mb-3" style={{ color: m.accent }}>{m.role}</p>
                <p className="text-[13px] leading-relaxed mb-4" style={{ color: 'rgba(241,234,216,0.75)' }}>{m.bio}</p>
                <div className="flex flex-wrap gap-1.5">
                  {m.tags.map(t => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-full text-[10.5px] mono uppercase tracking-widest"
                      style={{ border: '1px solid var(--tierra-line)', color: 'rgba(241,234,216,0.7)' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
