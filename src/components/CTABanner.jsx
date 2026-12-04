import { motion } from 'framer-motion';
import I from '../lib/icons';

export default function CTABanner({ onContactClick }) {
  return (
    <section className="py-24 px-5 sm:px-8 paper relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto relative">
        <motion.div
          className="rounded-3xl relative overflow-hidden p-10 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          style={{ background: 'var(--lima)', border: '1px solid var(--lima-deep)' }}
          initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.65 }}
        >
          <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" aria-hidden />
          <div className="absolute bottom-0 left-0 right-0 opacity-30 pointer-events-none" style={{ color: 'var(--ink)' }} aria-hidden>
            <I.mountains className="w-full h-[140px]" />
          </div>

          {/* Left — copy */}
          <div className="lg:col-span-7 relative">
            <div className="flex items-center gap-3 mb-5 mono text-[11px] uppercase tracking-[0.22em]" style={{ color: 'var(--ocre-deep)' }}>
              <span className="w-8 h-px" style={{ background: 'var(--ink)' }} />
              <span>[ §10 — Vamos? ]</span>
            </div>
            <h2 className="display text-[clamp(36px,6vw,84px)] pb-2" style={{ color: 'var(--ink)', lineHeight: 1 }}>
              Auditamos tu web<br />
              <span className="serif-it">gratis</span>. Sin compromiso.
            </h2>
            <p className="serif-it text-[20px] leading-snug mt-6 max-w-md" style={{ color: 'var(--ink-soft)' }}>
              Mandanos tu URL y en 48h te devolvemos un informe con 5 mejoras concretas para subir conversiones.
            </p>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-5 relative">
            <form
              onSubmit={e => { e.preventDefault(); onContactClick?.(); }}
              className="rounded-2xl p-3 flex flex-col sm:flex-row sm:items-center gap-2"
              style={{ background: 'var(--ink)' }}
            >
              <input
                type="email"
                placeholder="Tu email"
                required
                className="flex-1 bg-transparent px-4 py-3 outline-none text-[14px] min-w-0 w-full"
                style={{ color: 'var(--crema)' }}
              />
              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-[13px] font-semibold whitespace-nowrap"
                style={{ background: 'var(--lima)', color: 'var(--ink)' }}
              >
                Auditar <I.arrowUR className="w-4 h-4" />
              </button>
            </form>
            <div className="flex items-center gap-3 mt-4 mono text-[11px]" style={{ color: 'var(--ocre-deep)' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--ocre-deep)' }} />
              48h respuesta · 0% spam · 100% honesto
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
