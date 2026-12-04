import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import I from '../lib/icons';

const PROJECTS_WEB = [
  { id: 1,  title: 'Gym Godoy Cruz Reservas', tags: ['React', 'Tailwind'],    url: 'https://gymgodoycruzreservas.netlify.app/',         img: '/images/gym_godoy_cruz_reservas.png' },
  { id: 2,  title: 'Mendoza Al Mundo',         tags: ['React', 'Tailwind'],    url: 'https://mendozaalmundo.netlify.app/',               img: '/images/mendoza_al_mundo.png' },
  { id: 3,  title: 'Mendoza City Tours',       tags: ['React', 'Framer'],      url: 'https://mendoza-city-tours.netlify.app/',           img: '/images/mendoza-city-tours.png' },
  { id: 4,  title: 'Zippy Lokum',              tags: ['HTML', 'CSS'],          url: 'https://zippy-lokum-ae3d75.netlify.app/#',         img: '/images/zippy-lokum.png' },
  { id: 5,  title: 'Web Responsive Saboniss',  tags: ['React', 'CSS'],         url: 'https://web-responsive-saboniss.netlify.app/',      img: '/images/web-responsive-saboniss.png' },
  { id: 6,  title: 'Los 18 de Ivan Heras',     tags: ['React', 'Evento'],      url: 'https://los-18-de-ivan-heras.netlify.app/',        img: '/images/los-18-de-ivan-heras.png' },
  { id: 7,  title: 'Banco del Este',           tags: ['React', 'Finanzas'],    url: 'https://banco-del-este.netlify.app/',              img: '/images/banco-del-este.png' },
  { id: 8,  title: 'Gamer Mendoza',            tags: ['React', 'Gaming'],      url: 'https://gamermendoza.netlify.app/',                img: '/images/gamer_mendoza.png' },
  { id: 9,  title: 'Convocatoria BitMed',      tags: ['React', 'Landing'],     url: 'https://convocatoriabitmed.netlify.app/',          img: '/images/web_promocional.png' },
  { id: 10, title: 'Cumple Dalia & Basti',     tags: ['React', 'Evento'],      url: 'https://cumple-dalia-basti.web.app/',              img: '/images/cumple_dalia_basti.png' },
  { id: 11, title: 'Zero Cero Indumentaria',   tags: ['React', 'E-commerce'],  url: 'https://zero-cero-indumentarias.netlify.app/',    img: '/images/web_ecommerce_zero.png' },
  { id: 12, title: 'Basti Panel',              tags: ['React', 'Dashboard'],   url: 'https://bastipanel.com/login',                    img: '/images/bastipanel.png' },
  { id: 13, title: 'Techos Poliuretano Expandido', tags: ['React', 'Landing'], url: 'https://techospoliuretanoexpandido.com',         img: '/images/techos_poliuretano_expandido.png' },
];

const PROJECTS_DESIGN = [
  { id: 'd1', title: 'Chepería y Pintura',               tags: ['Branding', 'Logo'],   img: '/images/diseño_1_chpaeria_y_pintura.png' },
  { id: 'd2', title: 'Pizza Uh',                         tags: ['Branding', 'Logo'],   img: '/images/diseño_2_pizza_uh.png' },
  { id: 'd3', title: 'Disur',                            tags: ['Identidad'],           img: '/images/diseño_3_disur.png' },
  { id: 'd4', title: 'Merci',                            tags: ['Branding'],            img: '/images/diseño_4_merci.png' },
  { id: 'd5', title: 'Inquietitos Kids',                 tags: ['Branding', 'Logo'],   img: '/images/diseño_5_inquietitos_kids.png' },
  { id: 'd6', title: 'Panadería Dulzuras Emanuel',       tags: ['Branding', 'Print'],  img: '/images/diseño_6_panaderia_y_confiteria_dulzuras_emanuel.png' },
  { id: 'd7', title: 'India Vegan Food Truck',           tags: ['Branding', 'Logo'],   img: '/images/diseño_7_india_vegan_foot_truck.png' },
];

function ProjectThumb({ p, onClick, idx }) {
  return (
    <motion.article
      onClick={onClick}
      className="light-card group cursor-pointer relative rounded-xl overflow-hidden"
      style={{ border: '1px solid var(--crema-edge)', background: '#FAF4E4' }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: (idx % 6) * 0.06 }}
    >
      <div className="aspect-4/3 relative overflow-hidden" style={{ background: 'var(--crema-soft)' }}>
        <img
          src={p.img}
          alt={p.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div
          className="absolute top-3 left-3 mono text-[10px] tracking-[0.18em] uppercase px-2 py-0.5 rounded-full"
          style={{ background: 'var(--ink)', color: 'var(--crema)' }}
        >
          № {String(idx + 1).padStart(2, '0')}
        </div>
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
          style={{ background: 'rgba(38,36,26,0.55)' }}
        >
          <span className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'var(--lima)', color: 'var(--ink)' }}>
            <I.arrowUR className="w-5 h-5" />
          </span>
        </div>
      </div>

      <div className="p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="display-tight text-[16px] uppercase truncate ink-text" style={{ color: 'var(--ink)' }}>{p.title}</h3>
          <div className="flex gap-1.5 mt-1 flex-wrap">
            {p.tags.map(t => (
              <span key={t} className="mono text-[10px] tracking-widest uppercase" style={{ color: 'var(--muted)' }}>{t}</span>
            ))}
          </div>
        </div>
        {p.url && (
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="chip-soft shrink-0 flex items-center gap-1 mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full hover:opacity-80 transition-opacity"
            style={{ background: 'var(--crema-soft)', color: 'var(--ink-soft)', border: '1px solid var(--crema-edge)' }}
          >
            <I.arrowUR className="w-3 h-3" /> Ver
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function Portfolio() {
  const [tab, setTab]   = useState('web');
  const [open, setOpen] = useState(null);
  const items = tab === 'web' ? PROJECTS_WEB : PROJECTS_DESIGN;

  useEffect(() => {
    if (open === null) return;
    const onKey = e => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section id="proyectos" className="pt-24 pb-16 px-5 sm:px-8 paper relative overflow-hidden">
      <div className="absolute inset-0 topo opacity-40 pointer-events-none" aria-hidden />
      <div className="max-w-[1320px] mx-auto relative">

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-end">
          <div className="lg:col-span-8">
            <motion.div
              className="flex items-center gap-3 mb-5 mono text-[11px] uppercase tracking-[0.22em]"
              style={{ color: 'var(--muted)' }}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-px" style={{ background: 'var(--ocre)' }} />
              <span>[ §06 — Trabajo seleccionado ]</span>
            </motion.div>
            <motion.h2
              className="display text-[clamp(40px,7vw,96px)] ink-text"
              style={{ lineHeight: 1.05, color: 'var(--ink)' }}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.05 }}
            >
              <span>Proyectos que </span>
              <span className="serif-it" style={{ color: 'var(--ocre)' }}>cuentan</span><br />
              <span>algo de </span>
              <span style={{
                background: 'var(--lima)', color: 'var(--ink)',
                padding: '0.02em 0.12em',
                boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
              }}>verdad</span>.
            </motion.h2>
          </div>

          <div className="lg:col-span-4 flex gap-2 lg:justify-end">
            {[{ k: 'web', l: 'Web' }, { k: 'design', l: 'Diseño' }].map(({ k, l }) => {
              const active = tab === k;
              return (
                <button
                  key={k}
                  onClick={() => setTab(k)}
                  className="adapt-border-ink portfolio-tab px-5 py-2.5 rounded-full mono text-[11px] uppercase tracking-[0.18em] transition-colors"
                  data-active={active}
                  style={{
                    background: active ? 'var(--ink)' : 'transparent',
                    color: active ? 'var(--crema)' : 'var(--ink)',
                    border: '1px solid var(--ink)',
                  }}
                >
                  {l}
                </button>
              );
            })}
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((p, i) => (
            <ProjectThumb key={p.id} p={p} idx={i} onClick={() => setOpen(i)} />
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {open !== null && (
            <motion.div
              className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
              style={{ background: 'rgba(38,36,26,0.92)', backdropFilter: 'blur(8px)' }}
              onClick={() => setOpen(null)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className="max-w-4xl w-full"
                onClick={e => e.stopPropagation()}
                initial={{ scale: 0.95, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 16 }}
                transition={{ duration: 0.25 }}
              >
                <div className="rounded-2xl overflow-hidden" style={{ background: '#FAF4E4', border: '1px solid var(--crema-edge)' }}>

                  {/* Image + arrows overlay */}
                  <div className="aspect-video relative" style={{ background: 'var(--crema-soft)' }}>
                    <img
                      src={items[open].img}
                      alt={items[open].title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    {/* Prev */}
                    <button
                      onClick={() => setOpen(o => (o - 1 + items.length) % items.length)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
                      style={{ background: 'rgba(38,36,26,0.6)', color: 'var(--crema)', border: '1px solid rgba(241,234,212,0.2)' }}
                      aria-label="Anterior"
                    >
                      <I.arrowL className="w-4 h-4" />
                    </button>
                    {/* Next */}
                    <button
                      onClick={() => setOpen(o => (o + 1) % items.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-opacity hover:opacity-80"
                      style={{ background: 'rgba(38,36,26,0.6)', color: 'var(--crema)', border: '1px solid rgba(241,234,212,0.2)' }}
                      aria-label="Siguiente"
                    >
                      <I.arrow className="w-4 h-4" />
                    </button>
                    {/* Close */}
                    <button
                      onClick={() => setOpen(null)}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(38,36,26,0.65)', color: 'var(--crema)', border: '1px solid rgba(241,234,212,0.2)' }}
                      aria-label="Cerrar"
                    >
                      <I.x className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Footer */}
                  <div className="px-5 py-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="display-tight text-[18px] sm:text-[22px] uppercase truncate" style={{ color: 'var(--ink)' }}>
                        {items[open].title}
                      </h3>
                      <div className="flex gap-1.5 mt-1 flex-wrap">
                        {items[open].tags.map(t => (
                          <span key={t} className="px-2 py-0.5 rounded-full text-[10px] mono uppercase tracking-widest"
                            style={{ background: 'var(--crema-soft)', color: 'var(--ink-soft)', border: '1px solid var(--crema-edge)' }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    {items[open].url && (
                      <a
                        href={items[open].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 h-10 px-4 rounded-full flex items-center gap-1.5 mono text-[11px] uppercase tracking-widest font-semibold"
                        style={{ background: 'var(--lima)', color: 'var(--ink)' }}
                      >
                        Ver <I.arrowUR className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
