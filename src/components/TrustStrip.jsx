import { useRef, useEffect, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useTransform } from 'framer-motion';

const TRUST_TECH = [
  'React', 'Next.js', 'Tailwind', 'n8n', 'Firebase', 'Supabase', 'Node', 'Stripe',
  'Mercado Pago', 'Shopify', 'Framer Motion', 'TypeScript', 'OpenAI', 'WhatsApp Cloud API',
  'Laravel TALL Stack', 'MERN', 'PERN', 'T3 Stack',
];

const ITEMS = [...TRUST_TECH, ...TRUST_TECH];
const SPEED = 40; // px per second

function Marquee({ isDark }) {
  const trackRef = useRef(null);
  const x = useMotionValue(0);
  const [trackW, setTrackW] = useState(0);

  useEffect(() => {
    if (trackRef.current) {
      setTrackW(trackRef.current.scrollWidth / 2);
    }
  }, []);

  useAnimationFrame((_, delta) => {
    if (!trackW) return;
    let next = x.get() - (SPEED * delta) / 1000;
    if (next <= -trackW) next = 0;
    x.set(next);
  });

  return (
    <div className="overflow-hidden flex-1 min-w-0">
      <motion.div
        ref={trackRef}
        style={{ x, display: 'flex', width: 'max-content' }}
      >
        {ITEMS.map((t, i) => (
          <span
            key={i}
            className="display-tight text-[20px] uppercase tracking-[0.04em] whitespace-nowrap flex items-center"
            style={{
              color: isDark ? 'var(--crema)' : 'var(--ink)',
              marginRight: '2rem',
            }}
          >
            {t}
            <span
              className="w-1.5 h-1.5 rounded-full ml-8 shrink-0"
              style={{ background: 'var(--ocre)' }}
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function TrustStrip({ mode }) {
  const isDark = mode === 'dark';
  return (
    <section
      className="py-7 ridge-top ridge-bottom overflow-hidden"
      style={{
        background: isDark ? 'var(--tierra-soft)' : 'var(--crema-soft)',
        borderColor: isDark ? 'var(--tierra-line)' : 'var(--crema-edge)',
      }}
    >
      <div className="flex items-center gap-6 px-5 sm:px-8">
        <span
          className="mono text-[10px] tracking-[0.22em] uppercase whitespace-nowrap hidden md:block shrink-0"
          style={{ color: isDark ? 'rgba(241,234,216,0.55)' : 'var(--muted)' }}
        >
          [ Stack ]
        </span>
        <Marquee isDark={isDark} />
      </div>
    </section>
  );
}
