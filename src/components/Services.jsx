import { motion } from 'framer-motion';
import { SectionHeader, Em } from './ui';

const SERVICES = [
  { title: 'Landing pages',       desc: 'Páginas de alto impacto pensadas para convertir. Copy, diseño y desarrollo en un solo entregable.' },
  { title: 'Branding & identidad', desc: 'Sistema visual completo: logo, paleta, tipografía y guías de uso. Identidad que aguanta años.' },
  { title: 'E-commerce',          desc: 'Tiendas online con pasarela de pago, gestión de stock y panel de admin. Vendés desde el día uno.' },
  { title: 'Soluciones web',      desc: 'Aplicaciones full-stack a medida: dashboards, portales internos, sistemas de reservas, CRM.' },
  { title: 'Micro SaaS',          desc: 'Producto digital propio o whitelabel. Suscripciones, multi-tenant y onboarding automatizado.' },
  { title: 'Automatizaciones IA', desc: 'Conectamos formularios, CRM, WhatsApp, Slack y Gmail con n8n e IA. Cero intervención manual.' },
];

export default function Services() {
  return (
    <section id="servicios" className="bm-section" style={{ background: 'var(--paper-alt)' }}>
      <div className="bm-container">
        <SectionHeader
          eyebrow="Servicios"
          title={<>Todo lo que tu marca necesita, <Em>bajo un mismo techo</Em></>}
          aside={<p className="bm-body">Seis capas de trabajo conectadas. Vos elegís cuál necesitás; nosotros las hacemos hablar entre sí.</p>}
        />

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12" role="list">
          {SERVICES.map((s, i) => (
            <motion.li
              key={s.title}
              className="bm-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
            >
              <div className="bm-small" style={{ fontWeight: 500 }}>{String(i + 1).padStart(2, '0')} / 06</div>
              <h3 className="bm-h3 mt-10 mb-2">{s.title}</h3>
              <p className="bm-body">{s.desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
