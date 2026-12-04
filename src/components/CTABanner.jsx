import { CTABand, Em } from './ui';

export default function CTABanner({ onAuditClick }) {
  return (
    <section id="auditoria" className="bm-section" style={{ paddingTop: 0 }}>
      <div className="bm-container">
        <CTABand
          title={<>Auditamos tu web <Em>gratis</Em></>}
          text="Mandanos tu URL y en 48 h te devolvemos un informe con 5 mejoras concretas para subir conversiones."
          cta="Pedir auditoría"
          onCta={onAuditClick}
        />
      </div>
    </section>
  );
}
