import { Button, Eyebrow, Em } from './ui';

/* Sección "Nosotros" de la home. La página completa está en NosotrosPage (#/nosotros). */
export default function Staff({ onNosotrosClick }) {
  return (
    <section id="nosotros" className="bm-section" style={{ paddingTop: 0 }} aria-labelledby="nosotros-title">
      <div className="bm-container grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <Eyebrow>Nosotros</Eyebrow>
          <h2 id="nosotros-title" className="bm-h2 mt-4 mb-5">
            Pequeños, <Em>obsesivos</Em> y cercanos
          </h2>
          <p className="bm-lead">
            No somos una agencia de cien personas. Somos quienes atendemos la llamada y quienes escribimos el código:
            Diego en desarrollo y automatizaciones, Fer en diseño y branding. Cada proyecto pasa por las mismas manos
            de principio a fin.
          </p>
          <div className="mt-7">
            <Button onClick={onNosotrosClick}>Conocé al equipo</Button>
          </div>
        </div>

        <div className="bm-photo h-[320px] md:h-[420px]" style={{ background: 'var(--paper-alt)', border: '1px solid var(--line)' }}>
          {/* TODO: reemplazar por foto final del equipo → public/images/equipo.jpg */}
          <img
            src="/images/staff_1.webp"
            alt="Diego y Fer, el equipo de Bit.Med Estudio, trabajando en sus notebooks"
            loading="lazy"
            style={{ objectPosition: 'center 70%' }}
          />
        </div>
      </div>
    </section>
  );
}
