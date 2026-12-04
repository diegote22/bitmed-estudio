import { useEffect } from 'react';
import { motion } from 'framer-motion';
import I from '../lib/icons';
import { WHATSAPP_URL } from '../lib/constants';

const TEAM = [
  {
    name: 'Diego Godoy Torres',
    role: 'Desarrollo Full-stack · Automatizaciones',
    bio: 'Del diseño al deploy. React, Node, MERN, PERN, T3 Stack, Laravel TALL Stack, n8n e IA para construir productos que escalan.',
    tags: ['MERN', 'PERN', 'T3', 'TALL', 'n8n', 'OpenAI'],
    accent: 'var(--ocre)',
    img: '/images/remera_bitmed_diego.png',
  },
  {
    name: 'Fer Andrawos',
    role: 'Diseño & Estrategia · Branding',
    bio: 'Diseñadora gráfica especializada en sistemas de marca. Identidades que comunican con propósito, generan confianza y quedan en la mente.',
    tags: ['Branding', 'Sistema', 'Editorial', 'Identidad Visual'],
    accent: 'var(--lima-deep)',
    img: '/images/remera_bitmed_fer.png',
  },
];

const VALUES = [
  {
    icon: <I.palette className="w-5 h-5" />,
    title: 'Diseño con propósito',
    desc: 'Cada decisión visual existe por una razón. Diseñamos para comunicar, conectar y convertir — no solo para que se vea bien.',
  },
  {
    icon: <I.code className="w-5 h-5" />,
    title: 'Código que escala',
    desc: 'Construimos con las tecnologías correctas para cada proyecto. Sin deuda técnica, sin atajos que cuesten caro después.',
  },
  {
    icon: <I.zap className="w-5 h-5" />,
    title: 'Velocidad y claridad',
    desc: 'Procesos simples, comunicación directa y entregas en tiempo. Tu negocio no puede esperar — nosotros tampoco.',
  },
  {
    icon: <I.heart className="w-5 h-5" />,
    title: 'Relación real',
    desc: 'Somos boutique: conocemos tu proyecto de memoria, respondemos rápido y nos importa el resultado tanto como a vos.',
  },
];

export default function NosotrosPage({ onBack }) {
  useEffect(() => {
    document.title = 'Nosotros | Bit.Med Estudio';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return () => {
      document.title = 'Bit.Med Estudio | Diseño Web, E-commerce & Automatización · Mendoza';
    };
  }, []);

  return (
    <div className="min-h-screen paper relative overflow-x-hidden">
      <div className="absolute inset-0 topo opacity-30 pointer-events-none" aria-hidden />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative max-w-[1320px] mx-auto px-5 sm:px-8 pt-28 pb-20">

        {/* Back */}
        <motion.button
          onClick={onBack}
          className="group flex items-center gap-2 mb-12 mono text-[11px] uppercase tracking-[0.2em] transition-opacity hover:opacity-70"
          style={{ color: 'var(--muted)' }}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
        >
          <I.arrowL className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          Volver al inicio
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <div className="flex items-center gap-3 mb-5 mono text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--muted)' }}>
              <span className="w-8 h-px" style={{ background: 'var(--ocre)' }} />
              <span>[ — Nosotros ]</span>
            </div>
            <h1 className="display text-[clamp(40px,7vw,84px)] mb-6" style={{ color: 'var(--ink)', lineHeight: 1.05 }}>
              Un estudio<br />
              <span className="serif-it" style={{ color: 'var(--ocre)' }}>boutique</span> con<br />
              visión completa.
            </h1>
            <p className="text-[16px] leading-relaxed max-w-lg" style={{ color: 'var(--ink-soft)' }}>
              Somos un equipo pequeño y comprometido, basados en Mendoza, Argentina. Unimos diseño gráfico profesional, desarrollo web moderno y estrategia digital bajo un mismo techo.
            </p>
          </motion.div>

          {/* Mountain decoration */}
          <motion.div
            className="lg:col-span-5 hidden lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <I.mountains
              className="w-full"
              style={{ color: 'var(--ocre)', opacity: 0.18, height: '160px' }}
            />
          </motion.div>
        </div>
      </section>

      {/* ── Team ─────────────────────────────────────────────────────────── */}
      <section
        className="py-20 px-5 sm:px-8 ridge-top ridge-bottom-dark relative overflow-hidden"
        style={{ background: 'var(--tierra)', color: 'var(--crema)', borderColor: 'var(--tierra-line)' }}
      >
        <div className="absolute inset-0 topo-dark opacity-100 pointer-events-none" aria-hidden />
        <div className="max-w-[1320px] mx-auto relative">

          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4 mono text-[11px] uppercase tracking-[0.22em]" style={{ color: 'rgba(241,234,216,0.5)' }}>
              <span className="w-6 h-px" style={{ background: 'var(--lima)' }} />
              <span>[ §01 — El equipo ]</span>
            </div>
            <h2 className="display text-[clamp(28px,4vw,52px)]" style={{ color: 'var(--crema)', lineHeight: 1.05 }}>
              Pequeños, <span className="serif-it" style={{ color: 'var(--lima)' }}>obsesivos</span>, cercanos.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {TEAM.map((m, idx) => (
              <motion.article
                key={m.name}
                className="rounded-2xl p-6 card-ridge-dark relative overflow-hidden"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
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
      </section>

      {/* ── Values ───────────────────────────────────────────────────────── */}
      <section className="py-20 px-5 sm:px-8 relative">
        <div className="max-w-[1320px] mx-auto">

          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4 mono text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--muted)' }}>
              <span className="w-6 h-px" style={{ background: 'var(--ocre)' }} />
              <span>[ §02 — Cómo trabajamos ]</span>
            </div>
            <h2 className="display text-[clamp(28px,4vw,52px)]" style={{ color: 'var(--ink)', lineHeight: 1.05 }}>
              Los principios que guían<br />
              <span className="serif-it" style={{ color: 'var(--ocre)' }}>cada proyecto.</span>
            </h2>
          </motion.div>

          <div className="values-grid grid grid-cols-1 sm:grid-cols-2 gap-px">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                className="value-card p-8"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
              >
                <div className="value-icon w-10 h-10 rounded-xl flex items-center justify-center mb-5 shrink-0" style={{ color: 'var(--ocre)' }}>
                  {v.icon}
                </div>
                <h3 className="display-tight text-[18px] uppercase mb-2" style={{ color: 'var(--ink)' }}>{v.title}</h3>
                <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="px-5 sm:px-8 pb-24">
        <div className="max-w-[1320px] mx-auto">
          <motion.div
            className="rounded-3xl p-10 sm:p-16 relative overflow-hidden"
            style={{ background: 'var(--tierra)', border: '1px solid var(--tierra-line)' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div className="absolute inset-0 topo-dark opacity-100 pointer-events-none" aria-hidden />

            {/* Mountain decoration inside CTA */}
            <I.mountains
              className="absolute bottom-0 left-0 right-0 w-full pointer-events-none"
              style={{ color: 'var(--lima)', opacity: 0.08, height: '90px' }}
            />

            <div className="relative">
              <div className="flex items-center gap-3 mb-5 mono text-[10px] uppercase tracking-[0.22em]" style={{ color: 'rgba(241,234,216,0.5)' }}>
                <span className="w-6 h-px" style={{ background: 'var(--lima)' }} />
                <span>¿Siguiente paso?</span>
              </div>
              <h2 className="display text-[clamp(28px,4vw,56px)] mb-4 max-w-xl" style={{ color: 'var(--crema)', lineHeight: 1.05 }}>
                Hablemos de tu <span className="serif-it" style={{ color: 'var(--lima)' }}>proyecto</span>.
              </h2>
              <p className="text-[14px] leading-relaxed mb-8 max-w-md" style={{ color: 'rgba(241,234,216,0.72)' }}>
                Contanos en qué etapa está tu negocio y te decimos exactamente qué necesitás. Sin formularios, sin demoras.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 pl-5 pr-2 py-3 rounded-full text-[13px] font-semibold transition-opacity hover:opacity-85"
                style={{ background: 'var(--lima)', color: 'var(--ink)' }}
              >
                Consultanos por WhatsApp
                <span className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'var(--ink)', color: 'var(--lima)' }}>
                  <I.whatsapp className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
