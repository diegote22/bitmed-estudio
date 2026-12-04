import { Eyebrow, Em, StatCard } from './ui';

const STATS = [
  { value: '+15',      label: 'Proyectos lanzados',  checks: ['Landings, e-commerce y SaaS', 'Clientes de toda Argentina'] },
  { value: '<48h',     label: 'Tiempo de respuesta', checks: ['Llamada inicial sin cargo', 'Presupuesto cerrado'] },
  { value: '12 meses', label: 'De soporte incluido', checks: ['Ajustes sin costo extra', 'Hosting el primer año'] },
];

export default function Numbers() {
  return (
    <section className="bm-section" aria-labelledby="numeros-title">
      <div className="bm-container">
        <Eyebrow>Por los números</Eyebrow>
        <h2 id="numeros-title" className="bm-h2 mt-4 max-w-[820px]">
          Los números <Em>reflejan</Em> más que resultados: muestran confianza, <Em>cercanía</Em> y trabajo bien hecho.
        </h2>

        <div className="mt-12 md:relative">
          <div className="bm-photo bm-photo--deco h-[200px] md:h-[480px]">
            <span className="bm-photo__word" aria-hidden="true">Bit.Med</span>
            {/* TODO: cuando haya foto real (equipo con un cliente), agregar:
                <img src="/images/numeros.jpg" alt="El equipo de Bit.Med trabajando con un cliente" loading="lazy" /> */}
          </div>
          <div className="bm-stats relative -mt-24 md:mt-0 md:absolute md:left-8 md:right-8 md:bottom-8" aria-label="Indicadores">
            {STATS.map(s => <StatCard key={s.value} {...s} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
