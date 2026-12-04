import { Eyebrow, Em, Button } from './ui';

const AUTO_FEAT = [
  { t: 'Captura de leads', d: 'Formularios → CRM automático. Sin copiar y pegar.' },
  { t: 'Bots con IA',      d: 'Atención 24/7 entrenada con la info de tu negocio.' },
  { t: 'Reportes auto',    d: 'Dashboards y resúmenes que llegan solos a tu inbox.' },
  { t: 'Integraciones',    d: 'WhatsApp, Slack, HubSpot, Gmail, Sheets y APIs.' },
];

export default function AutomationSection({ onContactClick }) {
  return (
    <section id="automatizacion" className="bm-section">
      <div className="bm-container">
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center rounded-[16px] p-8 md:p-12"
          style={{ background: 'var(--forest-900)', color: 'var(--on-forest)' }}
        >
          <div>
            <Eyebrow light>Automatización IA</Eyebrow>
            <h2 className="bm-h2 mt-4" style={{ color: 'var(--on-forest)' }}>
              Poné tu negocio en <Em>piloto automático</Em>
            </h2>
            <p className="mt-5 mb-7 text-[17px] leading-[27px]" style={{ color: 'var(--on-forest-muted)' }}>
              Usamos n8n e IA para conectar y automatizar cada área. Del formulario al cierre, sin tareas manuales.
            </p>
            <Button onClick={onContactClick}>Consultar automatización</Button>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {AUTO_FEAT.map(f => (
              <li
                key={f.t}
                className="rounded-[10px] p-5 bm-glow bm-glow--dark"
                style={{ background: 'var(--forest-800)', border: '1px solid var(--forest-700)' }}
              >
                <span
                  className="grid place-items-center w-[18px] h-[18px] rounded-full text-[10px] font-bold"
                  style={{ background: 'var(--lime-400)', color: 'var(--on-lime)' }}
                  aria-hidden="true"
                >
                  ✓
                </span>
                <h3 className="text-[16px] font-medium mt-4">{f.t}</h3>
                <p className="text-[13px] leading-5 mt-1" style={{ color: 'var(--on-forest-muted)' }}>{f.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
