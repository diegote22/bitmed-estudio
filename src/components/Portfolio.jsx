import { motion } from 'framer-motion';
import { Heart, LogIn, MousePointer2 } from 'lucide-react';

export default function Portfolio({ projects, user, onLike, loading, onLogin }) {
  const isAnon = !user || user.isAnonymous;

  return (
    <section id="proyectos" className="py-24 px-4 sm:px-6" aria-labelledby="portfolio-heading">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-widest mb-4">
              Portafolio
            </span>
            <h2
              id="portfolio-heading"
              className="text-4xl sm:text-5xl font-display font-black tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Trabajo real,<br />resultados reales
            </h2>
          </motion.div>

          {isAnon && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex-shrink-0"
            >
              <button
                onClick={onLogin}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.09] transition-colors duration-150 min-h-[44px]"
              >
                <LogIn size={15} aria-hidden="true" />
                Iniciá sesión para puntuar
              </button>
            </motion.div>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading
            ? Array.from({ length: 6 }, (_, i) => (
                <div
                  key={i}
                  aria-hidden="true"
                  className="h-64 rounded-2xl bg-white/[0.03] animate-pulse"
                />
              ))
            : projects.map((project, i) => {
                const hasLiked = project.likes?.includes(user?.uid);
                const tags = project.tags ?? ['React', 'Tailwind', 'n8n'];

                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="group rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:border-violet-500/20 overflow-hidden transition-colors duration-200 relative flex flex-col"
                  >
                    {project.url && (
                      <a href={project.url} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10" aria-label={`Ver proyecto ${project.title}`}></a>
                    )}
                    
                    {/* Thumbnail */}
                    <div className="relative aspect-video bg-gradient-to-br from-violet-900/25 via-slate-900 to-cyan-900/15 overflow-hidden">
                      {/* Screenshot thumbnail */}
                      {project.thumbnail && (
                        <img
                          src={project.thumbnail}
                          alt={`Vista previa de ${project.title}`}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                      )}
                      {/* Fallback grid pattern (shown when no image) */}
                      {!project.thumbnail && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-20"
                          style={{
                            backgroundImage:
                              'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
                            backgroundSize: '24px 24px',
                          }}
                        />
                      )}
                      {/* Hover overlay */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 flex items-center justify-center"
                      >
                        <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center pointer-events-none">
                          <MousePointer2 size={18} className="text-white" aria-hidden="true" />
                        </div>
                      </div>
                      {/* Tags overlay */}
                      <div className="absolute bottom-3 left-3 flex gap-1.5 flex-wrap z-20 pointer-events-none">
                        {tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-[10px] font-bold text-slate-200 border border-white/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="px-5 py-4 flex items-center justify-between gap-3 relative z-20 pointer-events-none">
                      <h3 className="font-bold text-white text-sm truncate">{project.title}</h3>
                      <button
                        onClick={(e) => { e.preventDefault(); onLike(project.id, project.likes ?? []); }}
                        disabled={isAnon}
                        aria-label={
                          hasLiked
                            ? `Quitar me gusta de ${project.title}`
                            : `Me gusta ${project.title}`
                        }
                        aria-pressed={hasLiked}
                        className={`pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors duration-150 flex-shrink-0 min-h-[36px] min-w-[44px] justify-center disabled:cursor-default ${
                          hasLiked
                            ? 'bg-rose-500/15 text-rose-400'
                            : 'bg-white/[0.05] text-slate-500 hover:text-rose-400 hover:bg-rose-500/10'
                        }`}
                      >
                        <Heart
                          size={13}
                          aria-hidden="true"
                          fill={hasLiked ? 'currentColor' : 'none'}
                        />
                        <span>{project.likes?.length ?? 0}</span>
                      </button>
                    </div>
                  </motion.article>
                );
              })}
        </div>
      </div>
    </section>
  );
}
