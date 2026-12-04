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
            style={{ background: 'rgba(38,36,26,0.72)', backdropFilter: 'blur(4px)' }}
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
                background: 'var(--tierra)',
                border: '1px solid var(--tierra-line)',
                boxShadow: '0 32px 80px -16px rgba(38,36,26,0.7)',
              }}
              onClick={e => e.stopPropagation()}
            >
              {/* Topo texture */}
              <div className="absolute inset-0 topo-dark opacity-100 pointer-events-none z-0" aria-hidden />

              {/* Image */}
              <div className="relative z-10 w-full aspect-4/3 overflow-hidden">
                <img
                  src="/images/dia_del_trabajador.png"
                  alt="Feliz Día del Trabajador"
                  className="w-full h-full object-cover"
                />
                {/* gradient fade to tierra */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, var(--tierra) 0%, transparent 100%)' }}
                />
              </div>

              {/* Body */}
              <div className="relative z-10 px-8 pb-8 -mt-4">
                {/* Eyebrow */}
                <div className="flex items-center gap-3 mb-4 mono text-[10px] uppercase tracking-[0.22em]" style={{ color: 'rgba(241,234,212,0.5)' }}>
                  <span className="w-6 h-px" style={{ background: 'var(--lima)' }} />
                  <span>1° de Mayo · Mendoza, Argentina</span>
                </div>

                <h2 className="display text-[clamp(26px,5vw,38px)] mb-3" style={{ color: 'var(--crema)', lineHeight: 1.05 }}>
                  Feliz Día del<br />
                  <span className="serif-it" style={{ color: 'var(--lima)' }}>Trabajador</span>.
                </h2>

                <p className="text-[13.5px] leading-relaxed mb-7" style={{ color: 'rgba(241,234,212,0.72)' }}>
                  Para quienes construyen con las manos, con el código y con la cabeza — gracias por el laburo de cada día.
                </p>

                <button
                  onClick={close}
                  className="w-full py-3.5 rounded-xl display-tight text-[13px] uppercase tracking-[0.12em] transition-opacity hover:opacity-85 active:opacity-70"
                  style={{ background: 'var(--lima)', color: 'var(--ink)' }}
                >
                  ¡Gracias, BitMed!
                </button>
              </div>

              {/* Close X */}
              <button
                onClick={close}
                aria-label="Cerrar"
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full flex items-center justify-center mono text-[14px] transition-opacity hover:opacity-70"
                style={{ background: 'rgba(38,36,26,0.55)', color: 'var(--crema)', border: '1px solid rgba(241,234,212,0.15)' }}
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
