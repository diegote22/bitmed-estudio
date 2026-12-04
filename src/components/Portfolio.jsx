import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import I from '../lib/icons';
import { SectionHeader, Em, Button, ProjectCard, Chip } from './ui';

const PROJECTS_WEB = [
  { id: 1,  title: 'Gym Godoy Cruz · Reservas',    desc: 'Turnos online con panel para el staff.',   tags: ['React', 'Tailwind', 'Web app'], url: 'https://gymgodoycruzreservas.netlify.app/',      img: '/images/gym_godoy_cruz_reservas.png', featured: true },
  { id: 11, title: 'Zero Cero Indumentaria',       desc: 'Tienda online con Mercado Pago y stock.',  tags: ['React', 'E-commerce'],          url: 'https://zero-cero-indumentarias.netlify.app/',  img: '/images/web_ecommerce_zero.png',      featured: true },
  { id: 12, title: 'Basti Panel',                  desc: 'Dashboard de gestión a medida.',           tags: ['React', 'Dashboard'],           url: 'https://bastipanel.com/login',                  img: '/images/bastipanel.png',              featured: true },
  { id: 13, title: 'Techos Poliuretano Expandido', desc: 'Landing para captar presupuestos.',        tags: ['React', 'Landing'],             url: 'https://techospoliuretanoexpandido.com',        img: '/images/techos_poliuretano_expandido.png', featured: true },
  { id: 2,  title: 'Mendoza Al Mundo',         tags: ['React', 'Tailwind'],  url: 'https://mendozaalmundo.netlify.app/',          img: '/images/mendoza_al_mundo.png' },
  { id: 3,  title: 'Mendoza City Tours',       tags: ['React', 'Framer'],    url: 'https://mendoza-city-tours.netlify.app/',      img: '/images/mendoza-city-tours.png' },
  { id: 4,  title: 'Zippy Lokum',              tags: ['HTML', 'CSS'],        url: 'https://zippy-lokum-ae3d75.netlify.app/#',     img: '/images/zippy-lokum.png' },
  { id: 5,  title: 'Web Responsive Saboniss',  tags: ['React', 'CSS'],       url: 'https://web-responsive-saboniss.netlify.app/', img: '/images/web-responsive-saboniss.png' },
  { id: 6,  title: 'Los 18 de Ivan Heras',     tags: ['React', 'Evento'],    url: 'https://los-18-de-ivan-heras.netlify.app/',    img: '/images/los-18-de-ivan-heras.png' },
  { id: 7,  title: 'Banco del Este',           tags: ['React', 'Finanzas'],  url: 'https://banco-del-este.netlify.app/',          img: '/images/banco-del-este.png' },
  { id: 8,  title: 'Gamer Mendoza',            tags: ['React', 'Gaming'],    url: 'https://gamermendoza.netlify.app/',            img: '/images/gamer_mendoza.png' },
  { id: 9,  title: 'Convocatoria BitMed',      tags: ['React', 'Landing'],   url: 'https://convocatoriabitmed.netlify.app/',      img: '/images/web_promocional.png' },
  { id: 10, title: 'Cumple Dalia & Basti',     tags: ['React', 'Evento'],    url: 'https://cumple-dalia-basti.web.app/',          img: '/images/cumple_dalia_basti.png' },
  { id: 14, title: 'Ambo Pre',                 tags: ['Plataforma', 'Educación'], url: 'https://www.ambopre.com/',                img: '/images/ambopre.png' },
];

const PROJECTS_DESIGN = [
  { id: 'd1', title: 'Chepería y Pintura',         tags: ['Branding', 'Logo'], img: '/images/diseño_1_chpaeria_y_pintura.png' },
  { id: 'd2', title: 'Pizza Uh',                   tags: ['Branding', 'Logo'], img: '/images/diseño_2_pizza_uh.png' },
  { id: 'd3', title: 'Disur',                      tags: ['Identidad'],        img: '/images/diseño_3_disur.png' },
  { id: 'd4', title: 'Merci',                      tags: ['Branding'],         img: '/images/diseño_4_merci.png' },
  { id: 'd5', title: 'Inquietitos Kids',           tags: ['Branding', 'Logo'], img: '/images/diseño_5_inquietitos_kids.png' },
  { id: 'd6', title: 'Panadería Dulzuras Emanuel', tags: ['Branding', 'Print'], img: '/images/diseño_6_panaderia_y_confiteria_dulzuras_emanuel.png' },
  { id: 'd7', title: 'India Vegan Food Truck',     tags: ['Branding', 'Logo'], img: '/images/diseño_7_india_vegan_foot_truck.png' },
];

const FEATURED = PROJECTS_WEB.filter(p => p.featured);

function Lightbox({ items, index, onClose, onNav }) {
  const p = items[index];
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
      style={{ background: 'rgba(11,33,26,0.9)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
      role="dialog" aria-modal="true" aria-label={p.title}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="max-w-4xl w-full rounded-[16px] overflow-hidden"
        style={{ background: 'var(--paper)' }}
        onClick={e => e.stopPropagation()}
        initial={{ scale: 0.96, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 12 }}
        transition={{ duration: 0.22 }}
      >
        <div className="aspect-video relative" style={{ background: 'var(--paper-alt)' }}>
          <img src={p.img} alt={p.title} className="absolute inset-0 w-full h-full object-cover object-top" />
          {[
            { k: 'prev', cls: 'left-3 top-1/2 -translate-y-1/2', label: 'Anterior',  Icon: I.arrowL, fn: () => onNav(-1) },
            { k: 'next', cls: 'right-3 top-1/2 -translate-y-1/2', label: 'Siguiente', Icon: I.arrow,  fn: () => onNav(1) },
            { k: 'close', cls: 'top-3 right-3', label: 'Cerrar', Icon: I.x, fn: onClose },
          ].map(b => (
            <button
              key={b.k}
              type="button"
              onClick={b.fn}
              aria-label={b.label}
              className={`absolute ${b.cls} w-10 h-10 rounded-full flex items-center justify-center`}
              style={{ background: 'var(--forest-900)', color: 'var(--on-forest)' }}
            >
              <b.Icon className="w-4 h-4" />
            </button>
          ))}
        </div>
        <div className="px-5 py-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-[18px] font-medium truncate">{p.title}</h3>
            <div className="flex gap-2 mt-2 flex-wrap">{p.tags.map(t => <Chip key={t}>{t}</Chip>)}</div>
          </div>
          {p.url && (
            <Button href={p.url} target="_blank" rel="noopener noreferrer">Ver sitio</Button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [expanded, setExpanded] = useState(false);
  const [tab, setTab]           = useState('web');
  const [open, setOpen]         = useState(null);

  const items = !expanded ? FEATURED : tab === 'web' ? PROJECTS_WEB : PROJECTS_DESIGN;

  useEffect(() => {
    if (open === null) return;
    const onKey = e => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen(o => (o + 1) % items.length);
      if (e.key === 'ArrowLeft')  setOpen(o => (o - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, items.length]);

  return (
    <section id="proyectos" className="bm-section">
      <div className="bm-container">
        <SectionHeader
          eyebrow="Proyectos"
          title={<>Mirá lo <Em>último</Em> que lanzamos</>}
          aside={
            expanded ? (
              <div className="flex gap-2" role="tablist" aria-label="Tipo de proyecto">
                {[{ k: 'web', l: `Web (${PROJECTS_WEB.length})` }, { k: 'design', l: `Diseño (${PROJECTS_DESIGN.length})` }].map(({ k, l }) => (
                  <button
                    key={k}
                    type="button"
                    role="tab"
                    aria-selected={tab === k}
                    onClick={() => setTab(k)}
                    className={`bm-btn ${tab === k ? 'bm-btn--dark' : 'bm-btn--ghost'}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            ) : (
              <Button variant="ghost" onClick={() => setExpanded(true)}>Ver los {PROJECTS_WEB.length} proyectos</Button>
            )
          }
        />

        <div className={`grid grid-cols-1 gap-y-8 gap-x-6 mt-12 ${expanded ? 'sm:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2'}`}>
          {items.map((p, i) => (
            <ProjectCard key={p.id} {...p} onClick={() => setOpen(i)} />
          ))}
        </div>

        {expanded && (
          <div className="mt-10 text-center">
            <Button variant="ghost" onClick={() => { setExpanded(false); setTab('web'); }}>Ver menos</Button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {open !== null && items[open] && (
          <Lightbox
            items={items}
            index={open}
            onClose={() => setOpen(null)}
            onNav={d => setOpen(o => (o + d + items.length) % items.length)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
