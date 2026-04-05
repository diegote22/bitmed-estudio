import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Layout, ShoppingBag, Globe, Cpu, Zap, ArrowUpRight } from 'lucide-react';

const SERVICES = [
  {
    Icon: Layout,
    title: 'Landing Pages',
    tag: 'Conversión',
    accent: '#8B5CF6',
    desc: 'Creamos landing pages en días según tus necesidades, optimizadas para el SEO y diseñadas para captar al público.',
  },
  {
    Icon: ShoppingBag,
    title: 'E-commerce',
    tag: 'Ventas',
    accent: '#06B6D4',
    desc: 'Tiendas online con checkout optimizado, gestión de stock automática y experiencia de compra premium que genera ventas mientras dormís.',
  },
  {
    Icon: Globe,
    title: 'Soluciones Web',
    tag: 'Escalabilidad',
    accent: '#F59E0B',
    desc: 'Portales, plataformas y sistemas web a medida. Desde MVPs rápidos hasta productos empresariales robustos y escalables.',
  },
  {
    Icon: Cpu,
    title: 'Micro SaaS',
    tag: 'Producto',
    accent: '#10B981',
    desc: 'Construimos tu producto digital desde cero: validación, diseño, desarrollo y lanzamiento al mercado con estrategia real.',
  },
  {
    Icon: Zap,
    title: 'Automatizaciones',
    tag: 'Eficiencia',
    accent: '#EC4899',
    desc: 'Integramos y automatizamos tus procesos con n8n e IA. Tu negocio corriendo en piloto automático, sin errores humanos ni tiempo perdido.',
  },
];

// 3-D tilt card
function TiltCard({ children, className, style: extraStyle }) {
  const ref = useRef(null);
  const shouldReduce = useReducedMotion();

  const handleMouseMove = (e) => {
    if (shouldReduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 14;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -14;
    ref.current.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${y}deg) translateY(-4px)`;
    ref.current.style.transition = 'transform 0.05s linear';
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = '';
    ref.current.style.transition = 'transform 0.45s cubic-bezier(0.25,0.46,0.45,0.94)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative shimmer-hover ${className}`}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform', ...extraStyle }}
    >
      {children}
    </div>
  );
}

export default function Services() {
  return (
    <section id="servicios" className="py-24 px-4 sm:px-6" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-widest mb-4">
            Servicios
          </span>
          <h2
            id="services-heading"
            className="font-display font-black tracking-tight mb-4"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', textWrap: 'balance' }}
          >
            Todo lo que tu negocio<br />necesita en la web
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Un equipo boutique especializado en cinco áreas clave del desarrollo digital moderno.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((svc, i) => {
            const isLast = i === SERVICES.length - 1;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className={isLast ? 'sm:col-span-2 lg:col-span-1 lg:col-start-2' : ''}
              >
                <TiltCard
                  className="group h-full p-7 rounded-2xl cursor-default border border-white/[0.07] hover:border-white/[0.14] transition-colors duration-300"
                  style={{ background: 'rgba(255,255,255,0.025)' }}
                >
                  {/* Hover glow */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                    style={{ background: `radial-gradient(circle at 50% 0%, ${svc.accent}08, transparent 65%)` }}
                  />

                  <div className="relative">
                    {/* Icon */}
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300"
                      style={{
                        background: `${svc.accent}15`,
                        color: svc.accent,
                        boxShadow: `0 0 0 0 ${svc.accent}00`,
                      }}
                      onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 4px 20px ${svc.accent}30`; e.currentTarget.style.background = `${svc.accent}25`; }}
                      onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 0 0 0 ${svc.accent}00`; e.currentTarget.style.background = `${svc.accent}15`; }}
                    >
                      <svc.Icon size={22} aria-hidden="true" />
                    </div>

                    {/* Tag */}
                    <span
                      className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider mb-3"
                      style={{ background: `${svc.accent}12`, color: svc.accent }}
                    >
                      {svc.tag}
                    </span>

                    <h3 className="text-xl font-bold text-white mb-2">{svc.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-5">{svc.desc}</p>

                    <span
                      className="flex items-center gap-1.5 text-sm font-semibold transition-all duration-200 group-hover:gap-2.5"
                      style={{ color: `${svc.accent}80` }}
                      aria-hidden="true"
                    >
                      Explorar
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
