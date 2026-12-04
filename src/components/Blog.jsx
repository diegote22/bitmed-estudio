import { SectionHeader, Em } from './ui';

const POSTS = [
  { slug: 'diseno-web-mendoza-guia-completa',             cat: 'Diseño web',         title: 'Diseño web en Mendoza: qué tener en cuenta antes de contratar', read: 6, date: '15 mar 2025', tone: 'forest' },
  { slug: 'que-es-n8n-automatizacion-negocios-argentina', cat: 'Automatización',     title: 'n8n: cómo automatizar tu negocio sin saber programar',          read: 7, date: '28 mar 2025', tone: 'lime' },
  { slug: 'landing-page-vs-sitio-web-cual-necesito',      cat: 'Estrategia digital', title: 'Landing page vs sitio web: ¿cuál necesita tu negocio?',         read: 5, date: '01 abr 2025', tone: 'alt' },
];

const TONES = {
  forest: { bg: 'var(--forest-900)', fg: 'var(--lime-400)' },
  lime:   { bg: 'var(--lime-100)',   fg: 'var(--forest-900)' },
  alt:    { bg: 'var(--forest-700)', fg: 'var(--on-forest)' },
};

export default function Blog({ onPostClick }) {
  return (
    <section id="blog" className="bm-section">
      <div className="bm-container">
        <SectionHeader
          eyebrow="Blog"
          title={<>Notas de <Em>campo</Em></>}
          aside={<p className="bm-body">Escribimos lo que aprendemos: diseño, e-commerce y automatización para negocios reales.</p>}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {POSTS.map((p, i) => {
            const tone = TONES[p.tone];
            return (
              <article key={p.slug}>
                <a
                  href={`#/blog/${p.slug}`}
                  onClick={e => { e.preventDefault(); onPostClick?.(p.slug); }}
                  className="group block"
                >
                  <div
                    className="aspect-[16/10] rounded-[10px] flex items-end p-5 overflow-hidden"
                    style={{ background: tone.bg, color: tone.fg }}
                    aria-hidden="true"
                  >
                    <span className="bm-serif text-[64px] leading-none transition-transform duration-300 group-hover:-translate-y-1">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex gap-2 items-center mt-4 bm-small">
                    <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{p.cat}</span>
                    <span>·</span>
                    <span>{p.read} min</span>
                    <span>·</span>
                    <time>{p.date}</time>
                  </div>
                  <h3 className="mt-2 text-[18px] leading-6 font-medium group-hover:underline underline-offset-4">{p.title}</h3>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
