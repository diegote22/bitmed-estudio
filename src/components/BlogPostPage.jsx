import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { POSTS } from '../lib/blogPosts';
import I from '../lib/icons';

const WHATSAPP_URL = 'https://wa.me/5492615590979';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('es-AR', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
}

export default function BlogPostPage({ slug, onBack }) {
  const post = POSTS.find(p => p.slug === slug);

  useEffect(() => {
    if (!post) return;
    document.title = `${post.title} | Bit.Med Estudio`;
    let meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', post.description);
    return () => {
      document.title = 'Bit.Med Estudio | Diseño Web, E-commerce & Automatización · Mendoza';
      if (meta) meta.setAttribute('content', 'Estudio digital boutique en Mendoza.');
    };
  }, [post]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const handleShare = async () => {
    const url = `${window.location.origin}#/blog/${post?.slug}`;
    if (navigator.share) {
      await navigator.share({ title: post?.title, url }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(url).catch(() => {});
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen paper flex flex-col items-center justify-center gap-4 pt-24">
        <p className="mono text-[13px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted)' }}>Artículo no encontrado.</p>
        <button onClick={onBack} className="display-tight text-[14px] uppercase" style={{ color: 'var(--ocre)' }}>← Volver al blog</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen paper relative">
      <div className="absolute inset-0 topo opacity-30 pointer-events-none" aria-hidden />

      <div className="relative max-w-[720px] mx-auto px-5 sm:px-8 pt-28 pb-24">

        {/* Back */}
        <motion.button
          onClick={onBack}
          className="group flex items-center gap-2 mb-10 mono text-[11px] uppercase tracking-[0.2em] transition-opacity hover:opacity-70"
          style={{ color: 'var(--muted)' }}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
        >
          <I.arrowL className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          Volver al blog
        </motion.button>

        {/* Header */}
        <motion.header
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-5 flex-wrap">
            <span
              className="mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full"
              style={{ background: 'var(--ocre)', color: 'var(--crema)' }}
            >
              {post.category}
            </span>
            <span className="mono text-[10px] tracking-[0.14em]" style={{ color: 'var(--muted)' }}>
              {post.readTime} min · {formatDate(post.date)}
            </span>
          </div>

          {/* Title */}
          <h1 className="display text-[clamp(32px,5vw,64px)] mb-6" style={{ lineHeight: 1.05, color: 'var(--ink)' }}>
            {post.title}
          </h1>

          {/* Excerpt/description */}
          <p className="serif-it text-[20px] leading-snug" style={{ color: 'var(--ink-soft)' }}>
            {post.description}
          </p>

          {/* Meta bar */}
          <div
            className="flex items-center justify-between mt-8 pt-6 border-t flex-wrap gap-4"
            style={{ borderColor: 'var(--crema-edge)' }}
          >
            {/* Author */}
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--ink)' }}
              >
                <svg viewBox="0 0 36 36" className="w-full h-full rounded-lg">
                  <rect width="36" height="36" fill="var(--ink)" />
                  <path d="M0 30 L8 18 L14 24 L22 8 L36 30 Z" fill="var(--lima)" />
                  <circle cx="22" cy="8" r="1.2" fill="var(--ocre)" />
                </svg>
              </div>
              <div>
                <p className="display-tight text-[13px] uppercase" style={{ color: 'var(--ink)' }}>Bit.Med Estudio</p>
                <p className="mono text-[10px] tracking-[0.14em]" style={{ color: 'var(--muted)' }}>Mendoza, Argentina</p>
              </div>
            </div>

            {/* Share */}
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 mono text-[10px] uppercase tracking-[0.18em] px-3 py-2 rounded-full transition-opacity hover:opacity-70"
              style={{ border: '1px solid var(--crema-edge)', color: 'var(--muted)' }}
            >
              <I.send className="w-3.5 h-3.5" />
              Compartir
            </button>
          </div>
        </motion.header>

        {/* Divider */}
        <div className="w-full h-px mb-12" style={{ background: 'var(--crema-edge)' }} />

        {/* Body */}
        <motion.div
          className="prose-bitmed"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
        >
          {post.content}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-20 rounded-3xl p-8 sm:p-12 relative overflow-hidden"
          style={{ background: 'var(--tierra)', border: '1px solid var(--tierra-line)' }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
        >
          <div className="absolute inset-0 topo-dark opacity-100 pointer-events-none" aria-hidden />
          <div className="relative">
            <div className="flex items-center gap-3 mb-4 mono text-[10px] uppercase tracking-[0.22em]" style={{ color: 'rgba(241,234,212,0.55)' }}>
              <span className="w-6 h-px" style={{ background: 'var(--lima)' }} />
              <span>¿Siguiente paso?</span>
            </div>
            <h2 className="display text-[clamp(24px,4vw,48px)] mb-3" style={{ color: 'var(--crema)', lineHeight: 1.05 }}>
              Hablemos de tu <span className="serif-it" style={{ color: 'var(--lima)' }}>proyecto</span>.
            </h2>
            <p className="text-[14px] leading-relaxed mb-8 max-w-md" style={{ color: 'rgba(241,234,212,0.75)' }}>
              Contanos en qué etapa está tu negocio y te decimos exactamente qué necesitás.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pl-5 pr-2 py-3 rounded-full text-[13px] font-semibold"
              style={{ background: 'var(--lima)', color: 'var(--ink)' }}
            >
              Consultanos por WhatsApp
              <span className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'var(--ink)', color: 'var(--lima)' }}>
                <I.whatsapp className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
