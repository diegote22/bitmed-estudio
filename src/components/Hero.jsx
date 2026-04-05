import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, Layout, ShoppingBag, Globe, Cpu, Zap } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/constants';

// ── Cycling words ─────────────────────────────────────────────────────────
const WORDS = [
  { text: 'venden',      from: '#8B5CF6', to: '#C4B5FD' },
  { text: 'convierten',  from: '#06B6D4', to: '#67E8F9' },
  { text: 'escalan',     from: '#F59E0B', to: '#FCD34D' },
  { text: 'impactan',    from: '#10B981', to: '#6EE7B7' },
  { text: 'sorprenden',  from: '#EC4899', to: '#F9A8D4' },
];

const STATS = [
  { value: '+15',   label: 'Proyectos'    },
  { value: '+++',   label: 'Satisfacción' },
  { value: '<48 h', label: 'Respuestas'   },
  { value: '3x',    label: 'Conversiones' },
];

const FLOAT_CARDS = [
  { Icon: Layout,    label: 'Landing Pages',    meta: '↑ +200% leads',  accent: '#8B5CF6', delay: 0,   pos: { top: '0%',   right: '0'   } },
  { Icon: ShoppingBag, label: 'E-commerce',     meta: 'Checkout listo', accent: '#06B6D4', delay: 0.5, pos: { top: '22%',  left:  '0'   } },
  { Icon: Globe,     label: 'Soluciones Web',   meta: 'Full-stack',     accent: '#F59E0B', delay: 1.0, pos: { top: '44%',  right: '5%'  } },
  { Icon: Cpu,       label: 'Micro SaaS',       meta: 'MVP en 4 sem.',  accent: '#10B981', delay: 1.5, pos: { top: '64%',  left:  '10%' } },
  { Icon: Zap,       label: 'Automatizaciones', meta: 'n8n + IA',       accent: '#EC4899', delay: 2.0, pos: { top: '84%',  right: '0'   } },
];

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·#@%';

// ── Hooks ─────────────────────────────────────────────────────────────────
function useWordCycle(words, ms = 2500) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(n => (n + 1) % words.length), ms);
    return () => clearInterval(t);
  }, [words.length, ms]);
  return words[i];
}

function useScramble(target, { duration = 1200, delay = 0 } = {}) {
  const shouldReduce = useReducedMotion();
  const [text, setText] = useState(shouldReduce ? target : '');
  const rafRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (shouldReduce) { setText(target); return; }
    setText('');
    let startTime = null;

    timeoutRef.current = setTimeout(() => {
      const step = (ts) => {
        if (!startTime) startTime = ts;
        const progress = Math.min((ts - startTime) / duration, 1);
        const revealed = Math.floor(progress * target.length);

        setText(
          target.split('').map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < revealed) return char;
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          }).join('')
        );

        if (progress < 1) rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    }, delay);

    return () => {
      clearTimeout(timeoutRef.current);
      cancelAnimationFrame(rafRef.current);
    };
  }, [target, shouldReduce, duration, delay]);

  return text;
}

// ── Floating service card ─────────────────────────────────────────────────
function FloatCard({ Icon, label, meta, accent, delay, pos }) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="absolute"
      style={{ ...pos, minWidth: 188 }}
      aria-hidden="true"
    >
      <motion.div
        animate={shouldReduce ? {} : { y: [0, -10, 0] }}
        transition={{
          duration: 3.5 + delay * 0.4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay * 0.2,
          repeatType: 'mirror',
        }}
        className="flex items-center gap-3 px-4 py-3 rounded-2xl"
        style={{
          background: 'rgba(255,255,255,0.035)',
          border: `1px solid ${accent}28`,
          backdropFilter: 'blur(16px)',
          boxShadow: `0 8px 32px ${accent}12, inset 0 1px 0 rgba(255,255,255,0.06)`,
        }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${accent}18`, color: accent }}
        >
          <Icon size={17} />
        </div>
        <div>
          <p className="text-white text-[13px] font-semibold leading-none mb-1">{label}</p>
          <p className="text-[11px] font-medium leading-none" style={{ color: accent }}>{meta}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────
const containerVariants = {
  animate: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const itemVariants = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function Hero({ onContactClick }) {
  const word = useWordCycle(WORDS, 2600);
  const badgeText = useScramble('ESTUDIO DIGITAL · MENDOZA', { duration: 1400, delay: 200 });
  const shouldReduce = useReducedMotion();

  return (
    <section
      className="relative min-h-screen flex items-center px-5 sm:px-8 pt-24 pb-16 overflow-hidden"
      aria-label="Inicio"
    >
      {/* ── Background ──────────────────────────────────────────────── */}
      {/* Dot grid is global (body::before in index.css) — only local blobs here */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
        {/* Violet blob */}
        <motion.div
          className="absolute -top-56 -left-56 w-[750px] h-[750px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)', filter: 'blur(1px)' }}
          animate={shouldReduce ? {} : { x: [0, 28, 0], y: [0, -18, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Cyan blob */}
        <motion.div
          className="absolute -bottom-56 -right-56 w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)', filter: 'blur(1px)' }}
          animate={shouldReduce ? {} : { x: [0, -22, 0], y: [0, 22, 0] }}
          transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        {/* Center vignette */}
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,92,246,0.07), transparent)' }}
        />
      </div>

      {/* ── Main grid ───────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_460px] gap-12 xl:gap-20 items-center">

        {/* Left – copy */}
        <motion.div variants={containerVariants} initial="initial" animate="animate">

          {/* Badge with scramble effect */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.08] text-slate-400 text-[11px] tracking-[0.2em] uppercase font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse flex-shrink-0" />
              {badgeText || 'ESTUDIO DIGITAL · MENDOZA'}
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-black tracking-tight leading-[0.93] mb-7"
            style={{ fontSize: 'clamp(2.2rem, 7.5vw, 5.5rem)' }}
          >
            {/* Static line */}
            <span className="block text-white">
              Diseñamos webs que
            </span>

            {/* Animated word line */}
            <span
              className="block relative overflow-hidden"
              style={{ height: 'clamp(2rem, 7vw, 5.15rem)' }}
            >
              {/* Screen reader announces word changes */}
              <span className="sr-only" aria-live="polite" aria-atomic="true">
                {word.text}
              </span>

              <AnimatePresence mode="wait">
                <motion.span
                  key={word.text}
                  aria-hidden="true"
                  className="absolute left-0 font-display font-black text-transparent bg-clip-text"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${word.from} 0%, ${word.to} 100%)`,
                    fontSize: 'clamp(2.2rem, 7.5vw, 5.5rem)',
                    lineHeight: 0.93,
                  }}
                  initial={{ opacity: 0, y: '80%' }}
                  animate={{ opacity: 1, y: '0%' }}
                  exit={{ opacity: 0, y: '-80%' }}
                  transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
                >
                  {word.text}.
                </motion.span>
              </AnimatePresence>

              {/* Animated underline sweep */}
              <AnimatePresence>
                <motion.span
                  key={`line-${word.text}`}
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[3px] rounded-full"
                  style={{ background: `linear-gradient(to right, ${word.from}, ${word.to})` }}
                  initial={{ scaleX: 0, opacity: 0, originX: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, delay: 0.32, ease: 'easeOut' }}
                />
              </AnimatePresence>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-slate-400 leading-relaxed max-w-lg mb-10"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)' }}
          >
            Landing pages, e-commerce, soluciones web a medida,{' '}
            <strong className="text-slate-200 font-medium">micro SaaS</strong> y
            automatizaciones con IA para negocios que quieren crecer de verdad.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-3 mb-14"
          >
            <button
              onClick={onContactClick}
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-2xl font-bold text-white text-base transition-all duration-200 min-h-[52px] active:scale-[0.97] shadow-xl shadow-violet-500/20"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #6D28D9)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #8B5CF6, #7C3AED)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #7C3AED, #6D28D9)'; }}
            >
              Empezar proyecto
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <a
              href="#proyectos"
              className="flex items-center justify-center px-7 py-4 rounded-2xl font-bold text-white text-base transition-all duration-200 bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.09] hover:border-white/[0.18] min-h-[52px] active:scale-[0.97]"
            >
              Ver portafolio
            </a>
          </motion.div>

          {/* Stats */}
          <motion.dl
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-white/[0.06] rounded-2xl overflow-hidden border border-white/[0.06]"
          >
            {STATS.map(({ value, label }) => (
              <div
                key={label}
                className="bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-150 px-5 py-4 flex flex-col items-center gap-0.5"
              >
                <dt className="order-2 text-[11px] text-slate-500 font-medium">{label}</dt>
                <dd className="order-1 font-display font-black text-white" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}>
                  {value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Right – floating service cards (desktop only) */}
        <div
          className="hidden lg:block relative"
          style={{ height: 520 }}
          aria-hidden="true"
        >
          {FLOAT_CARDS.map((card) => (
            <FloatCard key={card.label} {...card} />
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <motion.span
          className="text-[10px] text-slate-600 font-mono tracking-widest uppercase"
          animate={shouldReduce ? {} : { opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          scroll
        </motion.span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-slate-600 to-transparent"
          animate={shouldReduce ? {} : { scaleY: [1, 0.4, 1], originY: 0 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
