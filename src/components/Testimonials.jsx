import { Eyebrow, Em, Testimonial } from './ui';

/*
 * TODO: cargar SOLO testimonios reales (nombre, rol, cita y foto con permiso del cliente).
 * Mientras el array esté vacío, la sección no se renderiza.
 * Ejemplo de entrada:
 *   { name: 'Nombre Apellido', role: 'Dueño · Gym Godoy Cruz', quote: '…', photo: '/images/cliente-gym.jpg', initial: 'G' }
 */
const TESTIMONIALS = [];

export default function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section id="testimonios" className="bm-section" style={{ paddingTop: 0 }}>
      <div className="bm-container">
        <Eyebrow>Testimonios</Eyebrow>
        <h2 className="bm-h2 mt-4 mb-10">Lo que dicen <Em>nuestros clientes</Em></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TESTIMONIALS.map(t => <Testimonial key={t.name} {...t} />)}
        </div>
      </div>
    </section>
  );
}
