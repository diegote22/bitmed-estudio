import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { POSTS } from '../lib/blogPosts';
import { trackBlogOpen } from '../lib/analytics';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('es-AR', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
}

export default function Blog({ onPostClick }) {
  return (
    <section
      id="blog"
      className="py-24 px-5 sm:px-8"
      aria-labelledby="blog-heading"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-4">
              Recursos
            </span>
            <h2
              id="blog-heading"
              className="text-4xl sm:text-5xl font-display font-black tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Blog & Guías
            </h2>
          </div>
          <p className="text-slate-400 text-sm max-w-xs sm:text-right">
            Diseño web, e-commerce y automatización para negocios argentinos.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {POSTS.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group flex flex-col rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              onClick={() => { trackBlogOpen(post.slug); onPostClick(post.slug); }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${post.accent}35`;
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.025)';
              }}
              role="button"
              tabIndex={0}
              aria-label={`Leer: ${post.title}`}
              onKeyDown={e => e.key === 'Enter' && onPostClick(post.slug)}
            >
              {/* Category strip */}
              <div
                className="h-1 w-full"
                style={{ background: `linear-gradient(to right, ${post.accent}, ${post.accent}55)` }}
                aria-hidden="true"
              />

              <div className="flex flex-col flex-1 p-6">
                {/* Category + read time */}
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider"
                    style={{ background: `${post.accent}15`, color: post.accent }}
                  >
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-slate-600 text-[11px]">
                    <Clock size={11} aria-hidden="true" />
                    {post.readTime} min
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-white font-bold text-[15px] leading-snug mb-3 group-hover:text-violet-200 transition-colors duration-200">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-5">
                  {post.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-slate-600 text-[11px]">
                    <Calendar size={11} aria-hidden="true" />
                    {formatDate(post.date)}
                  </span>
                  <span
                    className="flex items-center gap-1 text-xs font-semibold transition-all duration-200 group-hover:gap-2"
                    style={{ color: post.accent }}
                  >
                    Leer
                    <ArrowRight size={12} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
