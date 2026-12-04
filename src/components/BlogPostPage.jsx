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
        <p className="mono text-[13px] uppercase tracking-[0.18em]" style={{ color: 'var(--ink-muted)' }}>Artículo no encontrado.</p>
        <button onClick={onBack} className="display-tight text-[14px]" style={{ color: 'var(--forest-700)' }}>← Volver al blog</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen paper relative">

      <div className="relative max-w-[720px] mx-auto px-5 sm:px-8 pt-16 pb-24">

        {/* Back */}
        <motion.button
          onClick={onBack}
          className="group flex items-center gap-2 mb-10 mono text-[11px] uppercase tracking-[0.2em] transition-opacity hover:opacity-70"
          style={{ color: 'var(--ink-muted)' }}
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
              style={{ background: 'var(--forest-700)', color: 'var(--on-forest)' }}
            >
              {post.category}
            </span>
            <span className="mono text-[10px] tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
              {post.readTime} min · {formatDate(post.date)}
            </span>
          </div>

          {/* Title */}
          <h1 className="display text-[clamp(32px,5vw,64px)] mb-6" style={{ lineHeight: 1.05, color: 'var(--ink)' }}>
            {post.title}
          </h1>

          {/* Excerpt/description */}
          <p className="serif-it text-[20px] leading-snug" style={{ color: 'var(--ink-muted)' }}>
            {post.description}
          </p>

          {/* Meta bar */}
          <div
            className="flex items-center justify-between mt-8 pt-6 border-t flex-wrap gap-4"
            style={{ borderColor: 'var(--line)' }}
          >
            {/* Author */}
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-full grid place-items-center text-[14px] font-semibold"
                style={{ background: 'var(--forest-900)', color: 'var(--on-forest)' }}
                aria-hidden="true"
              >
                B<span style={{ color: 'var(--lime-400)' }}>.</span>
              </div>
              <div>
                <p className="display-tight text-[13px]" style={{ color: 'var(--ink)' }}>Bit.Med Estudio</p>
                <p className="mono text-[10px] tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>Mendoza, Argentina</p>
              </div>
            </div>

            {/* Share */}
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 mono text-[10px] uppercase tracking-[0.18em] px-3 py-2 rounded-full transition-opacity hover:opacity-70"
              style={{ border: '1px solid var(--line)', color: 'var(--ink-muted)' }}
            >
              <I.send className="w-3.5 h-3.5" />
              Compartir
            </button>
          </div>
        </motion.header>

        {/* Divider */}
        <div className="w-full h-px mb-12" style={{ background: 'var(--line)' }} />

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
          style={{ background: 'var(--forest-900)', border: '1px solid var(--forest-700)' }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
        >
          <div className="relative">
            <div className="mb-4"><span className="bm-eyebrow bm-eyebrow--light">¿Siguiente paso?</span></div>
            <h2 className="display text-[clamp(24px,4vw,48px)] mb-3" style={{ color: 'var(--on-forest)', lineHeight: 1.05 }}>
              Hablemos de tu <span className="serif-it" style={{ color: 'var(--lime-400)' }}>proyecto</span>.
            </h2>
            <p className="text-[14px] leading-relaxed mb-8 max-w-md" style={{ color: 'rgba(243,246,239,0.75)' }}>
              Contanos en qué etapa está tu negocio y te decimos exactamente qué necesitás.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 pl-5 pr-2 py-3 rounded-full text-[13px] font-semibold"
              style={{ background: 'var(--lime-400)', color: 'var(--ink)' }}
            >
              Consultanos por WhatsApp
              <span className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'var(--ink)', color: 'var(--lime-400)' }}>
                <I.whatsapp className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
