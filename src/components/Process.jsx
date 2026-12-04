import { SectionHeader, Em } from './ui';

const PROCESS = [
  { t: 'Discovery',   d: 'Llamada inicial: entendemos negocio, audiencia y métricas. Sin formularios eternos.' },
  { t: 'Estrategia',  d: 'Definimos arquitectura, copy, paleta y referencias. Te entregamos un norte claro.' },
  { t: 'Diseño',      d: 'Maquetamos en alta fidelidad. Iterás hasta sentir que es tu marca.' },
  { t: 'Desarrollo',  d: 'Código limpio. Componentes, accesibilidad y performance desde el día uno.' },
  { t: 'Lanzamiento', d: 'Deploy, dominio, analítica y handoff. Te dejamos manejándolo solo.' },
  { t: 'Soporte',     d: '12 meses de respaldo. Ajustes, optimizaciones y consultas sin costo extra.' },
];

export default function Process() {
  return (
    <section id="proceso" className="bm-section" style={{ background: 'var(--paper-alt)' }}>
      <div className="bm-container">
        <SectionHeader
          eyebrow="Cómo trabajamos"
          title={<>Seis pasos, sin <Em>fricción</Em></>}
          aside={<p className="bm-body">De la primera llamada al soporte post-lanzamiento, siempre sabés en qué etapa está tu proyecto.</p>}
        />
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
          {PROCESS.map((p, i) => (
            <li key={p.t} className="bm-card bm-glow bm-glow--soft">
              <div className="flex items-baseline gap-3">
                <span className="bm-serif text-[40px] leading-none" style={{ color: 'var(--forest-700)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="bm-h3">{p.t}</h3>
              </div>
              <p className="bm-body mt-4">{p.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
