import { Button, Eyebrow, Em } from './ui';
import useSectionNav from '../lib/useSectionNav';

const CLIENTS = [
  { k: 'G', bg: 'var(--lime-400)',        title: 'Gym Godoy Cruz' },
  { k: 'Z', bg: 'var(--on-forest-muted)', title: 'Zero Cero Indumentaria' },
  { k: 'T', bg: 'var(--lime-500)',        title: 'Techos Poliuretano Expandido' },
  { k: 'B', bg: 'var(--on-forest)',       title: 'Basti Panel' },
];

const STACK = ['React', 'Next.js', 'Tailwind', 'n8n', 'Supabase', 'Node', 'Laravel', 'Mercado Pago', 'OpenAI', 'Shopify'];

export default function Hero({ onContactClick }) {
  const goTo = useSectionNav();
  return (
    <section
      aria-labelledby="hero-title"
      style={{ background: 'var(--forest-900)', color: 'var(--on-forest)' }}
      className="pb-16 md:pb-[72px]"
    >
      <div className="bm-container pt-10 md:pt-14">
        <div className="flex items-center gap-3">
          <div className="flex" aria-hidden="true">
            {CLIENTS.map((c, i) => (
              <span
                key={c.k}
                title={c.title}
                className="grid place-items-center rounded-full text-[12px] font-semibold"
                style={{
                  width: 34, height: 34, marginLeft: i === 0 ? 0 : -10,
                  border: '2px solid var(--forest-900)', background: c.bg, color: 'var(--on-lime)',
                }}
              >
                {c.k}
              </span>
            ))}
          </div>
          <div>
            <div className="text-[13px] font-semibold">+15 proyectos lanzados</div>
            <div className="text-[12px]" style={{ color: 'var(--on-forest-muted)' }}>Negocios de toda Argentina</div>
          </div>
        </div>

        <div className="mt-7">
          <Eyebrow light>Diseño · Desarrollo · Automatización</Eyebrow>
        </div>

        <h1
          id="hero-title"
          className="bm-h1 mt-[18px] max-w-[760px]"
          style={{ color: 'var(--on-forest)' }}
        >
          El estudio detrás de tu <Em>próximo</Em> gran paso digital
        </h1>

        <p
          className="max-w-[520px] mt-5 mb-7 text-[17px] leading-[27px]"
          style={{ color: 'var(--on-forest-muted)' }}
        >
          Diseñamos y desarrollamos webs, tiendas y automatizaciones para negocios que quieren crecer de verdad.
          Precios claros, entrega rápida y soporte 12 meses.
        </p>

        <div className="flex flex-wrap gap-3">
          <Button onClick={onContactClick}>Empezar proyecto</Button>
          <Button variant="ghost" onForest href="#proyectos" onClick={e => { e.preventDefault(); goTo('proyectos'); }}>Ver proyectos</Button>
        </div>

        <ul className="bm-tiles mt-12 md:mt-16" aria-label="Tecnologías con las que trabajamos">
          {STACK.map(t => <li key={t} className="bm-tile">{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
