import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import I from '../lib/icons';

const HERO_WORDS = ['venden', 'convierten', 'escalan', 'impactan', 'cuentan'];
const HERO_STATS = [
  { v: '+15',   l: 'Proyectos lanzados'  },
  { v: '<48h',  l: 'Tiempo de respuesta' },
  { v: '3×',    l: 'Más conversiones'    },
  { v: '12mo',  l: 'Soporte incluído'    },
];

const THEME_BUTTONS = [
  {
    id: 'mixed', label: 'Mix',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg>,
  },
  {
    id: 'dark', label: 'Oscuro',
    icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  },
  {
    id: 'light', label: 'Claro',
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>,
  },
];

/* Andean landscape SVG scene */
function AndeanScene() {
  return (
    <svg viewBox="0 0 800 500" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0"    stopColor="#F3ECD4"/>
          <stop offset="0.35" stopColor="#EDD9A0"/>
          <stop offset="0.7"  stopColor="#DCAC60"/>
          <stop offset="1"    stopColor="#C9A24A"/>
        </linearGradient>
        <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0"    stopColor="#F0D980" stopOpacity="0.9"/>
          <stop offset="0.55" stopColor="#C9A24A" stopOpacity="0.55"/>
          <stop offset="1"    stopColor="#C9A24A" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FAF4E4"/>
          <stop offset="1" stopColor="#E8DFC8" stopOpacity="0.7"/>
        </linearGradient>
        <linearGradient id="mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8A6228"/>
          <stop offset="1" stopColor="#5C4018"/>
        </linearGradient>
        <linearGradient id="front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#35311F"/>
          <stop offset="1" stopColor="#26241A"/>
        </linearGradient>
        <pattern id="hatchH2" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 5 L10 5" stroke="#26241A" strokeWidth="0.35" opacity="0.12"/>
        </pattern>
        <pattern id="topoFront" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 20 Q 10 14 20 20 T 40 20" fill="none" stroke="#F1EAD4" strokeWidth="0.4" opacity="0.18"/>
          <path d="M0 30 Q 10 24 20 30 T 40 30" fill="none" stroke="#F1EAD4" strokeWidth="0.4" opacity="0.12"/>
        </pattern>
      </defs>
      <rect width="800" height="500" fill="url(#sky2)"/>
      <rect width="800" height="500" fill="url(#hatchH2)"/>
      <g fill="none" stroke="#26241A" strokeWidth="1" strokeLinecap="round" opacity="0.35">
        <path d="M120 110 q 5 -5 10 0 q 5 -5 10 0"/>
        <path d="M170 95  q 4 -4 8 0  q 4 -4 8 0"/>
        <path d="M210 130 q 3 -3 6 0  q 3 -3 6 0"/>
      </g>
      <circle cx="610" cy="170" r="120" fill="url(#sunGlow)"/>
      <circle cx="610" cy="170" r="58" fill="#E8CC70"/>
      <circle cx="610" cy="170" r="58" fill="#C9A24A" opacity="0.7"/>
      <path d="M610 112 a58 58 0 0 1 0 116 a44 58 0 0 0 0 -116 z" fill="#A07D2E" opacity="0.4"/>
      <g stroke="#C9A24A" strokeWidth="1.2" opacity="0.5">
        <line x1="610" y1="80" x2="610" y2="58"/>
        <line x1="700" y1="170" x2="722" y2="170"/>
        <line x1="520" y1="170" x2="498" y2="170"/>
        <line x1="673" y1="107" x2="688" y2="92"/>
        <line x1="547" y1="107" x2="532" y2="92"/>
        <line x1="673" y1="233" x2="688" y2="248"/>
      </g>
      <path d="M0 380 L70 290 L130 320 L200 220 L260 270 L330 180 L400 240 L470 200 L540 260 L600 230 L670 290 L740 250 L800 290 L800 500 L0 500 Z" fill="#7A5028" opacity="0.55"/>
      <path d="M180 235 L200 220 L220 240 L210 245 Z" fill="url(#snow)" opacity="0.85"/>
      <path d="M315 195 L330 180 L347 200 L338 205 Z" fill="url(#snow)" opacity="0.9"/>
      <path d="M455 215 L470 200 L487 220 L478 225 Z" fill="url(#snow)" opacity="0.85"/>
      <path d="M0 380 L70 290 L130 320 L200 220 L260 270 L330 180 L400 240 L470 200 L540 260 L600 230 L670 290 L740 250 L800 290" stroke="#26241A" strokeWidth="0.8" fill="none" opacity="0.35"/>
      <path d="M0 410 L60 360 L120 380 L180 320 L240 360 L320 290 L390 340 L460 310 L520 360 L590 330 L660 380 L730 340 L800 380 L800 500 L0 500 Z" fill="url(#mid)" opacity="0.92"/>
      <path d="M310 305 L320 290 L332 308 L322 312 Z" fill="url(#snow)" opacity="0.7"/>
      <path d="M450 322 L460 310 L472 324 L463 328 Z" fill="url(#snow)" opacity="0.6"/>
      <path d="M0 410 L60 360 L120 380 L180 320 L240 360 L320 290 L390 340 L460 310 L520 360 L590 330 L660 380 L730 340 L800 380" stroke="#26241A" strokeWidth="1" fill="none" opacity="0.55"/>
      <path d="M0 450 L80 400 L160 430 L240 380 L320 420 L420 380 L500 420 L580 390 L660 430 L740 400 L800 430 L800 500 L0 500 Z" fill="#A07D2E" opacity="0.95"/>
      <path d="M0 450 L80 400 L160 430 L240 380 L320 420 L420 380 L500 420 L580 390 L660 430 L740 400 L800 430" stroke="#26241A" strokeWidth="1.1" fill="none" opacity="0.5"/>
      <path d="M0 480 L70 430 L150 465 L230 410 L310 460 L400 420 L490 470 L570 430 L660 480 L740 440 L800 470 L800 500 L0 500 Z" fill="url(#front)"/>
      <path d="M0 480 L70 430 L150 465 L230 410 L310 460 L400 420 L490 470 L570 430 L660 480 L740 440 L800 470 L800 500 L0 500 Z" fill="url(#topoFront)"/>
      <g fill="#1A1610" opacity="0.85">
        <path d="M120 470 l4 -10 l4 10 z"/>
        <path d="M250 458 l3 -8 l3 8 z"/>
        <path d="M260 462 l4 -11 l4 11 z"/>
        <path d="M380 462 l3 -9 l3 9 z"/>
        <path d="M540 462 l4 -10 l4 10 z"/>
        <path d="M620 472 l3 -8 l3 8 z"/>
        <path d="M700 470 l4 -11 l4 11 z"/>
      </g>
      <g transform="translate(28,28)">
        <rect width="208" height="30" rx="15" fill="#F1EAD4" stroke="#26241A"/>
        <circle cx="14" cy="15" r="3" fill="#D24A3A"/>
        <text x="24" y="19" fontFamily="JetBrains Mono" fontSize="10" letterSpacing="2.4" fill="#26241A">CORDILLERA · MENDOZA</text>
      </g>
      <g transform="translate(28, 444)" fontFamily="JetBrains Mono" fontSize="9" letterSpacing="1.6" fill="#F1EAD4" opacity="0.85">
        <text>33°5′22.69″S · 68°27′37.04″O</text>
        <text y="14">ALT 657 M S.N.M. · ABR 26</text>
      </g>
      <g transform="translate(750, 50)" stroke="#26241A" strokeWidth="0.8" fill="none" opacity="0.5">
        <circle cx="0" cy="0" r="14"/>
        <line x1="0" y1="-14" x2="0" y2="-8"/>
        <line x1="0" y1="14" x2="0" y2="8"/>
        <line x1="-14" y1="0" x2="-8" y2="0"/>
        <line x1="14" y1="0" x2="8" y2="0"/>
        <text x="-3" y="-17" fontFamily="JetBrains Mono" fontSize="8" fill="#26241A" stroke="none">N</text>
      </g>
    </svg>
  );
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Hero({ onContactClick, mode = 'mixed', onModeChange }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % HERO_WORDS.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      className="relative pt-[112px] pb-12 sm:pb-20 px-5 sm:px-8 paper overflow-hidden"
      aria-label="Inicio"
    >
      {/* Topo background */}
      <div className="absolute inset-0 topo opacity-90 pointer-events-none" aria-hidden />

      {/* Mountain silhouette bottom */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none opacity-[0.10]" style={{ color: 'var(--ocre)' }} aria-hidden>
        <I.mountains className="w-full h-[160px]" />
      </div>

      {/* Theme switcher */}
      <div
        className="theme-switcher absolute top-[84px] right-5 sm:right-10 hidden md:flex items-center gap-1 p-1 rounded-full"
        style={{ background: 'rgba(250,244,228,0.7)', border: '1px solid var(--crema-edge)', backdropFilter: 'blur(8px)' }}
      >
        {THEME_BUTTONS.map(b => {
          const active = mode === b.id;
          return (
            <button
              key={b.id}
              onClick={() => onModeChange?.(b.id)}
              title={`Tema: ${b.label}`}
              aria-label={`Tema ${b.label}`}
              aria-pressed={active}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full mono text-[10px] tracking-[0.16em] uppercase transition-colors"
              style={{
                background: active ? 'var(--ink)' : 'transparent',
                color: active ? 'var(--lima)' : 'var(--ink-soft)',
              }}
            >
              {b.icon}
              <span>{b.label}</span>
            </button>
          );
        })}
      </div>

      <div className="max-w-[1320px] mx-auto relative">

        {/* Eyebrow badge */}
        <motion.div
          variants={fadeUp} initial="initial" animate="animate"
          className="flex items-center gap-3 mb-8 mono text-[11px] uppercase tracking-[0.22em]"
          style={{ color: 'var(--ink-soft)' }}
        >
          <span className="w-8 h-px" style={{ background: 'var(--ocre)' }} />
          <span>[ Estudio Digital · Mendoza, AR ]</span>
          <span
            className="hidden sm:inline-flex items-center gap-1.5 ml-1.5 px-2 py-0.5 rounded-full"
            style={{ background: 'var(--lima)', color: 'var(--ink)', letterSpacing: '0.12em' }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--ocre-deep)' }} />
            DISPONIBLE 26
          </span>
        </motion.div>

        {/* Headline + right aside */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-10 items-end">
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h1 className="display text-[clamp(48px,9vw,148px)]" style={{ color: 'var(--ink)' }}>
              <span className="block">Diseñamos</span>
              <span className="block">
                webs que <span className="serif-it" style={{ color: 'var(--ocre)' }}>te</span>
              </span>

              {/* Cycling word */}
              <span className="flex items-baseline gap-[0.08em]" style={{ flexWrap: 'nowrap' }}>
                <span
                  className="cycler relative inline-block overflow-hidden"
                  style={{ height: '1.15em', lineHeight: '1.15em', verticalAlign: 'bottom' }}
                >
                  <span aria-hidden="true" style={{ visibility: 'hidden', display: 'inline-block', padding: '0 0.18em' }}>convierten</span>
                  {HERO_WORDS.map((w, i) => (
                    <span
                      key={w}
                      aria-hidden={i !== idx}
                      className="absolute left-0 top-0 transition-all duration-500"
                      style={{
                        transform: i === idx ? 'translateY(0)' : (i < idx ? 'translateY(-110%)' : 'translateY(110%)'),
                        opacity: i === idx ? 1 : 0,
                        background: 'var(--lima)',
                        color: 'var(--ink)',
                        padding: '0 0.18em',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {w}
                    </span>
                  ))}
                </span>
                <span style={{ color: 'var(--ocre)' }}>.</span>
              </span>
            </h1>
          </motion.div>

          {/* Right: subtitle + CTAs */}
          <motion.aside
            className="hero-aside lg:col-span-4 lg:pl-6 lg:border-l"
            style={{ borderColor: 'var(--crema-edge)' }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="serif-it text-[20px] leading-snug mb-4" style={{ color: 'var(--ink-soft)' }}>
              Diseño, desarrollo y automatización para negocios que quieren crecer de verdad.
            </p>
            <p className="text-[14px] leading-relaxed mb-6" style={{ color: 'var(--ink-soft)' }}>
              Estudio boutique al pie de los Andes. Construimos plataformas que combinan estética editorial con código que escala.
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                onClick={onContactClick}
                className="flex-1 flex items-center justify-between gap-2 pl-5 pr-2 py-3 rounded-full text-[13px] font-semibold btn-fill"
              >
                Empezar proyecto
                <span className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--lima)', color: 'var(--ink)' }}>
                  <I.arrowUR className="w-4 h-4" />
                </span>
              </button>
              <a
                href="#proyectos"
                className="adapt-border-ink adapt-ink flex items-center justify-center gap-2 px-5 py-3 rounded-full text-[13px] font-semibold border"
                style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}
              >
                Ver portafolio
              </a>
            </div>
          </motion.aside>
        </div>

        {/* Stat row + Andean scene */}
        <motion.div
          className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Andean scene image */}
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden card-ridge h-[320px] sm:h-[420px]">
            <AndeanScene />
            <div
              className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 rounded-full mono text-[10px] uppercase tracking-[0.18em]"
              style={{ background: 'var(--ink)', color: 'var(--crema)' }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--lima)', boxShadow: '0 0 0 3px rgba(201,162,74,0.25)' }} />
              FRAME · 01 / 06
            </div>
            <div className="absolute top-0 left-0 w-12 h-12 pointer-events-none">
              <div className="absolute top-3 left-3 w-px h-3" style={{ background: 'var(--ink)', opacity: 0.3 }} />
              <div className="absolute top-3 left-3 h-px w-3" style={{ background: 'var(--ink)', opacity: 0.3 }} />
            </div>
          </div>

          {/* Stats panel */}
          <div className="lg:col-span-5 rounded-2xl card-ridge-dark relative overflow-hidden">
            <div className="absolute inset-0 topo-dark opacity-90" aria-hidden />
            <div className="relative p-7 flex flex-col h-full">
              <div className="flex items-center justify-between mb-6">
                <span className="mono text-[10px] tracking-[0.22em] uppercase" style={{ color: 'rgba(241,234,216,0.55)' }}>↳ Datos</span>
                <span className="mono text-[10px] tracking-[0.22em] uppercase" style={{ color: 'var(--lima)' }}>v.26</span>
              </div>
              <p className="serif-it text-[22px] leading-snug mb-6" style={{ color: 'var(--crema)' }}>
                «Diseño con propósito, código que escala, palabras que conectan.»
              </p>
              <div className="grid grid-cols-2 gap-px mt-auto" style={{ background: 'var(--tierra-line)' }}>
                {HERO_STATS.map(s => (
                  <div key={s.l} className="p-4 flex flex-col gap-1" style={{ background: 'var(--tierra-soft)' }}>
                    <span className="display text-[34px]" style={{ color: 'var(--lima)' }}>{s.v}</span>
                    <span className="mono text-[10px] tracking-[0.16em] uppercase" style={{ color: 'rgba(241,234,216,0.65)' }}>{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
