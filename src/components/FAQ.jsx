import { useState } from 'react';
import I from '../lib/icons';
import { SectionHeader, Em } from './ui';

const FAQS = [
  { q: '¿Cuánto cuesta un proyecto?',              a: 'Landings desde $175k, e-commerce desde $200k, automatizaciones desde $20k. Cotizamos custom para soluciones a medida.' },
  { q: '¿Cuánto tarda la entrega?',                a: 'Entre 4 y 10 días hábiles según complejidad. Te damos un plazo claro antes de arrancar y lo cumplimos.' },
  { q: '¿Qué necesito para empezar?',              a: 'Un 50% del valor total. Con eso arranca el discovery, definimos objetivos y empezamos. El otro 50% al entregar.' },
  { q: '¿Tienen soporte después del lanzamiento?', a: 'Sí, 12 meses de soporte incluido. Ajustes, optimizaciones y consultas técnicas sin costo extra.' },
  { q: '¿Trabajan con clientes de toda Argentina?', a: 'Sí, 100% remoto desde Mendoza. Trabajamos con clientes de Buenos Aires, Córdoba, Rosario y todo el país por WhatsApp y videollamada.' },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="bm-section" style={{ background: 'var(--paper-alt)' }}>
      <div className="bm-container" style={{ maxWidth: 920 + 96 }}>
        <SectionHeader center eyebrow="FAQ" title={<>Preguntas <Em>frecuentes</Em></>} />

        <div className="mt-10 grid gap-2">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <div
                key={f.q}
                className="rounded-[10px] transition-colors"
                style={{ background: 'var(--paper)', border: `1px solid ${isOpen ? 'var(--forest-900)' : 'var(--line)'}` }}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-panel`}
                    id={`${id}-btn`}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left text-[17px] font-medium rounded-[10px]"
                  >
                    {f.q}
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: isOpen ? 'var(--forest-900)' : 'var(--paper-alt)',
                        color: isOpen ? 'var(--lime-400)' : 'var(--ink)',
                      }}
                      aria-hidden="true"
                    >
                      {isOpen ? <I.minus className="w-4 h-4" /> : <I.plus className="w-4 h-4" />}
                    </span>
                  </button>
                </h3>
                <div
                  id={`${id}-panel`}
                  role="region"
                  aria-labelledby={`${id}-btn`}
                  hidden={!isOpen}
                  className="px-6 pb-5 bm-body"
                >
                  {f.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
