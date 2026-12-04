import { motion } from 'framer-motion';

const PROCESS = [
  { n: '01', t: 'Discovery',    d: 'Llamada inicial, entendemos negocio, audiencia y métricas. Sin formularios eternos.' },
  { n: '02', t: 'Estrategia',   d: 'Definimos arquitectura, copy, paleta y referencias. Te entregamos un norte claro.' },
  { n: '03', t: 'Diseño',       d: 'Maquetamos en alta fidelidad. Iterás hasta sentir que es tu marca.' },
  { n: '04', t: 'Desarrollo',   d: 'Codeamos limpio. Componentes, accesibilidad y performance desde el día uno.' },
  { n: '05', t: 'Lanzamiento',  d: 'Deploy, dominio, analítica y handoff. Te dejamos manejándolo solo.' },
  { n: '06', t: 'Soporte',      d: '12 meses de respaldo. Ajustes, optimizaciones y consultas sin costo extra.' },
];

export default function Process() {
  return (
    <section className="py-24 px-5 sm:px-8 paper relative overflow-hidden">
      <div className="absolute inset-0 topo opacity-40 pointer-events-none" aria-hidden />
      <div className="max-w-[1320px] mx-auto relative">

        <header className="mb-12">
          <motion.div
            className="flex items-center gap-3 mb-5 mono text-[11px] uppercase tracking-[0.22em]"
            style={{ color: 'var(--muted)' }}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
          >
            <span className="w-8 h-px" style={{ background: 'var(--ocre)' }} />
            <span>[ §04 — Cómo trabajamos ]</span>
          </motion.div>
          <motion.h2
            className="display text-[clamp(40px,7vw,96px)] ink-text"
            style={{ color: 'var(--ink)' }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.05 }}
          >
            Seis pasos. Sin <span className="serif-it" style={{ color: 'var(--ocre)' }}>fricción</span>.
          </motion.h2>
        </header>

        <ol
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px light-grid"
          style={{ background: 'var(--crema-edge)', border: '1px solid var(--crema-edge)' }}
        >
          {PROCESS.map((p, idx) => (
            <motion.li
              key={p.n}
              className="light-card p-7"
              style={{ background: '#FBF7EC' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.07 }}
            >
              <div className="flex items-baseline gap-3 mb-4">
                <span className="display text-[64px] leading-none" style={{ color: 'var(--ocre)' }}>{p.n}</span>
                <span className="display-tight text-[24px] uppercase ink-text" style={{ color: 'var(--ink)' }}>{p.t}</span>
              </div>
              <p className="text-[14px] leading-relaxed ink-soft-text" style={{ color: 'var(--ink-soft)' }}>{p.d}</p>
            </motion.li>
          ))}
        </ol>

      </div>
    </section>
  );
}
