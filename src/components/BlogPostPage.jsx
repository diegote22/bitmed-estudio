import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, Share2 } from 'lucide-react';
import { POSTS } from '../lib/blogPosts';
import { WHATSAPP_URL } from '../lib/constants';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('es-AR', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
}

export default function BlogPostPage({ slug, onBack }) {
  const post = POSTS.find(p => p.slug === slug);

  // Update document title + meta for SEO
  useEffect(() => {
    if (!post) return;
    document.title = `${post.title} | Bit.Med Estudio`;
    let meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', post.description);
    return () => {
      document.title = 'Bit.Med Estudio | Diseño Web, E-commerce & Automatización · Mendoza';
      if (meta) meta.setAttribute('content', 'Estudio digital boutique en Mendoza. Diseñamos landing pages, e-commerce, soluciones web, micro SaaS y automatizaciones con n8n e IA. Resultados reales, código que escala.');
    };
  }, [post]);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-slate-400">
        <p>Artículo no encontrado.</p>
        <button onClick={onBack} className="text-violet-400 underline text-sm">Volver al inicio</button>
      </div>
    );
  }

  const shareUrl = `${window.location.origin}/blog/${post.slug}`;

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: post.title, url: shareUrl }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(shareUrl).catch(() => {});
      alert('¡Link copiado!');
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-24 px-5 sm:px-8">
      <div className="max-w-2xl mx-auto">

        {/* Back button */}
        <motion.button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors duration-150 mb-10 min-h-[44px] -ml-1 group"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
        >
          <ArrowLeft size={16} aria-hidden="true" className="transition-transform duration-150 group-hover:-translate-x-1" />
          Volver al blog
        </motion.button>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-5">
            <span
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider"
              style={{ background: `${post.accent}15`, color: post.accent }}
            >
              {post.category}
            </span>
            <span className="flex items-center gap-1.5 text-slate-600 text-xs">
              <Clock size={11} aria-hidden="true" /> {post.readTime} min de lectura
            </span>
            <span className="flex items-center gap-1.5 text-slate-600 text-xs">
              <Calendar size={11} aria-hidden="true" /> {formatDate(post.date)}
            </span>
          </div>

          <h1 className="font-display font-black text-3xl sm:text-4xl leading-tight tracking-tight text-white mb-5">
            {post.title}
          </h1>

          <p className="text-slate-400 text-base leading-relaxed">
            {post.description}
          </p>

          {/* Divider + share */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/[0.06]">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #8B5CF6, #06B6D4)' }}
                aria-hidden="true"
              >
                <span className="text-white font-black text-xs">B</span>
              </div>
              <div>
                <p className="text-white text-xs font-semibold">Bit.Med Estudio</p>
                <p className="text-slate-600 text-[10px]">Mendoza, Argentina</p>
              </div>
            </div>
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors duration-150 min-h-[36px]"
            >
              <Share2 size={13} aria-hidden="true" />
              Compartir
            </button>
          </div>
        </motion.header>

        {/* Post body */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="prose-bitmed"
          style={{
            '--accent': post.accent,
          }}
        >
          {post.content}
        </motion.div>

        {/* CTA at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 p-8 rounded-2xl text-center"
          style={{
            background: `linear-gradient(135deg, ${post.accent}10, rgba(255,255,255,0.02))`,
            border: `1px solid ${post.accent}25`,
          }}
        >
          <p className="text-white font-bold text-lg mb-2">¿Querés empezar tu proyecto?</p>
          <p className="text-slate-400 text-sm mb-6">
            Contanos en qué etapa está tu negocio y te decimos qué necesitás.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-white transition-all duration-200 min-h-[48px]"
            style={{
              background: 'linear-gradient(135deg, #7C3AED, #6D28D9)',
              boxShadow: '0 4px 20px rgba(124,58,237,0.3)',
            }}
          >
            Consultanos por WhatsApp
          </a>
        </motion.div>

      </div>
    </div>
  );
}
