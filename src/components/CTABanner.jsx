import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/constants';
import { trackWhatsApp } from '../lib/analytics';

const WA_ICON = (
  <svg aria-hidden="true" className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function CTABanner() {
  return (
    <section className="py-24 px-4 sm:px-6" aria-labelledby="cta-heading">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden text-center px-8 py-16 sm:px-16"
        >
          {/* Background layers */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-violet-950 via-[#0e0b1c] to-slate-950 border border-violet-500/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.4]"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(139,92,246,0.1) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full"
            style={{
              background: 'rgba(139,92,246,0.1)',
              filter: 'blur(60px)',
            }}
          />

          {/* Content */}
          <div className="relative">
            <h2
              id="cta-heading"
              className="text-4xl sm:text-5xl font-display font-black tracking-tight text-white mb-5"
              style={{ textWrap: 'balance' }}
            >
              ¿Listo para el{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                siguiente nivel?
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto mb-10">
              Contanos tu proyecto. Te respondemos en menos de 24 horas con una propuesta
              personalizada y sin compromiso.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp('cta_banner')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[#25D366] hover:bg-[#20C55A] text-white font-bold text-base transition-colors duration-200 shadow-xl shadow-[#25D366]/20 min-h-[52px] active:scale-[0.98]"
              >
                {WA_ICON}
                Hablar por WhatsApp
              </a>
              <a
                href="#servicios"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/[0.06] hover:bg-white/[0.10] border border-white/[0.08] text-white font-bold text-base transition-colors duration-200 min-h-[52px] active:scale-[0.98]"
              >
                Ver servicios
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
