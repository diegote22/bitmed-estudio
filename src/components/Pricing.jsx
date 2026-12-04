import { SectionHeader, Em, Button, PricingCard } from './ui';
import { trackPricingCTA } from '../lib/analytics';

const TIERS = [
  {
    plan: 'Landing', amount: '$175k',
    desc: 'Página única para captar leads, presentar producto o convertir tráfico. Entrega en 4–7 días.',
    items: ['Diseño + copy incluido', 'Hasta 5 secciones', 'Animaciones suaves', 'SEO técnico básico', 'Hosting primer año'],
    cta: 'Empezar landing',
  },
  {
    plan: 'E-commerce', amount: '$200k', featured: true,
    desc: 'Tienda online completa con pasarela, stock y panel de gestión. Entrega en 7–10 días.',
    items: ['Catálogo ilimitado', 'Mercado Pago + Stripe + transferencia', 'Panel admin propio', 'Email automático por orden', 'Integración WhatsApp', '+1 automatización n8n'],
    cta: 'Quiero mi tienda',
  },
];

export default function Pricing({ onContactClick }) {
  const cta = plan => () => { trackPricingCTA(plan); onContactClick?.(); };

  return (
    <section id="precios" className="bm-section" style={{ paddingTop: 0 }}>
      <div className="bm-container" style={{ maxWidth: 920 + 96 }}>
        <SectionHeader
          center
          eyebrow="Precios"
          title={<>Precios <Em>transparentes</Em>, sin sorpresas</>}
          aside="Pagás 50% al arrancar y 50% al entregar. Soporte 12 meses incluido."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
          {TIERS.map(t => (
            <PricingCard key={t.plan} from {...t} onCta={cta(t.plan)} />
          ))}
        </div>

        <article className="bm-price bm-glow mt-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="bm-h3">Custom</h3>
            <p className="bm-small mt-1 max-w-[460px]">
              Soluciones web a medida, micro SaaS, dashboards o sistemas internos. Discovery + scope, stack a definir,
              multi-rol + auth, CI/CD configurado y soporte 12 meses.
            </p>
          </div>
          <Button variant="dark" onClick={cta('Custom')}>Hablar del proyecto</Button>
        </article>

        <p className="bm-small text-center mt-4">
          +$30k automatización adicional · +$20k integración con sitio existente
        </p>
      </div>
    </section>
  );
}
