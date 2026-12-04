import { motion } from 'framer-motion';
import I from '../lib/icons';

const POSTS = [
  { slug: 'diseno-web-mendoza-guia-completa',          cat: 'Diseño Web',          title: 'Diseño web en Mendoza: qué tener en cuenta antes de contratar', read: 6, date: '15 mar 2025', hue: 28 },
  { slug: 'que-es-n8n-automatizacion-negocios-argentina', cat: 'Automatización',   title: 'n8n: cómo automatizar tu negocio sin saber programar',           read: 7, date: '28 mar 2025', hue: 60 },
  { slug: 'landing-page-vs-sitio-web-cual-necesito',   cat: 'Estrategia Digital',  title: 'Landing page vs sitio web: ¿cuál necesita tu negocio?',          read: 5, date: '01 abr 2025', hue: 14 },
];

export default function Blog({ onPostClick }) {
  return (
    <section
      id="blog"
      className="py-24 px-5 sm:px-8 ridge-top ridge-bottom-dark relative overflow-hidden"
      style={{ background: 'var(--tierra)', color: 'var(--crema)', borderColor: 'var(--tierra-line)' }}
    >
      <div className="absolute inset-0 topo-dark opacity-100 pointer-events-none" aria-hidden />
      <div className="max-w-[1320px] mx-auto relative">

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-end">
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.55 }}
          >
            <div className="flex items-center gap-3 mb-5 mono text-[11px] uppercase tracking-[0.22em]" style={{ color: 'rgba(241,234,212,0.6)' }}>
              <span className="w-8 h-px" style={{ background: 'var(--lima)' }} />
              <span>[ §09 — Blog & Recursos ]</span>
            </div>
            <h2 className="display text-[clamp(40px,7vw,80px)]">
              Notas de <span className="serif-it" style={{ color: 'var(--lima)' }}>campo</span>.
            </h2>
          </motion.div>
          <motion.p
            className="lg:col-span-4 serif-it text-[18px] leading-snug"
            style={{ color: 'rgba(241,234,212,0.75)' }}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
          >
            Escribimos lo que aprendemos. Diseño, e-commerce y automatización para negocios reales.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {POSTS.map((p, i) => (
            <motion.article
              key={p.slug}
              className="group rounded-2xl overflow-hidden cursor-pointer flex flex-col"
              style={{ background: 'var(--tierra-soft)', border: '1px solid var(--tierra-line)' }}
              onClick={() => onPostClick?.(p.slug)}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <div className="aspect-video relative overflow-hidden">
                <svg viewBox="0 0 400 250" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
                  <defs>
                    <linearGradient id={`bg-${p.slug}`} x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor={`hsl(${p.hue}, 50%, 35%)`} />
                      <stop offset="1" stopColor={`hsl(${p.hue + 10}, 40%, 18%)`} />
                    </linearGradient>
                  </defs>
                  <rect width="400" height="250" fill={`url(#bg-${p.slug})`} />
                  <path d="M0 200 L80 140 L160 180 L240 110 L320 170 L400 140 L400 250 L0 250 Z" fill="#26241A" opacity="0.7" />
                  <text x="20" y="38" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="2" fill="#F1EAD4" opacity="0.7">№ 0{i + 1}</text>
                </svg>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="mono text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--lima)' }}>{p.cat}</span>
                  <span className="mono text-[10px]" style={{ color: 'rgba(241,234,212,0.5)' }}>· {p.read} min</span>
                </div>
                <h3 className="display-tight text-[19px] leading-snug uppercase mb-3 flex-1" style={{ color: 'var(--crema)' }}>{p.title}</h3>
                <div className="flex items-center justify-between mt-2 pt-3 border-t" style={{ borderColor: 'var(--tierra-line)' }}>
                  <span className="mono text-[10px]" style={{ color: 'rgba(241,234,212,0.5)' }}>{p.date}</span>
                  <span className="flex items-center gap-1 mono text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--lima)' }}>
                    Leer <I.arrowUR className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
