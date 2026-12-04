import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function isLabourDay() {
  const d = new Date();
  return d.getMonth() === 4 && d.getDate() === 1; // May 1
}

export default function DiaDelTrabajadorModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isLabourDay()) return;
    const t = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(t);
  }, []);

  const close = () => setOpen(false);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-200"
            style={{ background: 'rgba(11,33,26,0.72)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={close}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-201 flex items-center justify-center px-4"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="relative w-full max-w-[520px] rounded-3xl overflow-hidden"
              style={{
                background: 'var(--forest-900)',
                border: '1px solid var(--forest-700)',
                boxShadow: '0 32px 80px -16px rgba(11,33,26,0.7)',
              }}
              onClick={e => e.stopPropagation()}
            >
              {/* Topo texture */}

              {/* Image */}
              <div className="relative z-10 w-full aspect-4/3 overflow-hidden">
                <img
                  src="/images/dia_del_trabajador.webp"
                  alt="Feliz Día del Trabajador"
                  className="w-full h-full object-cover"
                />
                {/* gradient fade to forest */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, var(--forest-900) 0%, transparent 100%)' }}
                />
              </div>

              {/* Body */}
              <div className="relative z-10 px-8 pb-8 -mt-4">
                {/* Eyebrow */}
                <div className="mb-4"><span className="bm-eyebrow bm-eyebrow--light">1° de Mayo · Mendoza, Argentina</span></div>

                <h2 className="display text-[clamp(26px,5vw,38px)] mb-3" style={{ color: 'var(--on-forest)', lineHeight: 1.05 }}>
                  Feliz Día del<br />
                  <span className="serif-it" style={{ color: 'var(--lime-400)' }}>Trabajador</span>.
                </h2>

                <p className="text-[13.5px] leading-relaxed mb-7" style={{ color: 'rgba(243,246,239,0.72)' }}>
                  Para quienes construyen con las manos, con el código y con la cabeza — gracias por el laburo de cada día.
                </p>

                <button
                  onClick={close}
                  className="w-full py-3.5 rounded-xl display-tight text-[13px] tracking-[0.12em] transition-opacity hover:opacity-85 active:opacity-70"
                  style={{ background: 'var(--lime-400)', color: 'var(--ink)' }}
                >
                  ¡Gracias, BitMed!
                </button>
              </div>

              {/* Close X */}
              <button
                onClick={close}
                aria-label="Cerrar"
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full flex items-center justify-center mono text-[14px] transition-opacity hover:opacity-70"
                style={{ background: 'rgba(11,33,26,0.55)', color: 'var(--on-forest)', border: '1px solid rgba(243,246,239,0.15)' }}
              >
                ✕
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
