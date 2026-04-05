import { motion } from 'framer-motion';
import { Zap, CheckCircle2 } from 'lucide-react';
import { WHATSAPP_URL } from '../lib/constants';

const FEATURES = [
  {
    title: 'Captura de leads',
    desc: 'Formularios → CRM automático. Sin errores humanos ni copiar-pegar.',
  },
  {
    title: 'Bots con IA',
    desc: 'Atención al cliente 24/7 entrenado con el conocimiento de tu negocio.',
  },
  {
    title: 'Reportes automáticos',
    desc: 'Dashboards e informes en tiempo real enviados a tu bandeja de entrada.',
  },
  {
    title: 'Integraciones',
    desc: 'Conectamos WhatsApp, Slack, HubSpot, Gmail, Sheets y cualquier API.',
  },
];

/* ── Iconos SVG inline ─────────────────────────────────────────────────── */
const IconN8N = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6" aria-hidden="true">
    <rect width="40" height="40" rx="10" fill="#EA4B71" />
    <path d="M10 20 L20 12 L30 20 L20 28 Z" fill="white" opacity="0.9" />
    <circle cx="10" cy="20" r="3" fill="white" />
    <circle cx="30" cy="20" r="3" fill="white" />
  </svg>
);

const IconGmail = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6" aria-hidden="true">
    <rect width="40" height="40" rx="10" fill="#1a1a2e" />
    <rect x="6" y="10" width="28" height="20" rx="2" fill="none" stroke="#EA4335" strokeWidth="1.5" />
    <path d="M6 12 L20 22 L34 12" stroke="#EA4335" strokeWidth="1.5" />
    <path d="M6 12 L14 20" stroke="#FBBC04" strokeWidth="1.5" />
    <path d="M34 12 L26 20" stroke="#34A853" strokeWidth="1.5" />
  </svg>
);

const IconWhatsApp = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6" aria-hidden="true">
    <rect width="40" height="40" rx="10" fill="#25D366" opacity="0.15" />
    <rect width="40" height="40" rx="10" fill="none" stroke="#25D366" strokeWidth="1.5" />
    <path
      d="M20 8C13.37 8 8 13.37 8 20c0 2.14.56 4.14 1.54 5.87L8 32l6.3-1.51A11.94 11.94 0 0020 32c6.63 0 12-5.37 12-12S26.63 8 20 8zm5.95 16.54c-.25.7-1.47 1.34-2.02 1.42-.55.08-1.23.12-2-.13a18.2 18.2 0 01-1.81-.67c-3.18-1.37-5.26-4.58-5.42-4.79-.16-.21-1.28-1.7-1.28-3.24s.81-2.3 1.1-2.61c.29-.31.63-.39.84-.39.21 0 .42 0 .6.01.19.01.45-.07.7.54.26.62.88 2.14.96 2.3.08.16.13.34.03.55-.1.21-.16.34-.31.52-.16.18-.33.4-.47.54-.16.16-.32.33-.14.65.18.32.8 1.32 1.72 2.13 1.18 1.05 2.18 1.38 2.5 1.54.31.16.5.13.68-.08.18-.21.77-.9 .97-1.21.2-.31.4-.26.68-.16.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.12.08.72-.17 1.42z"
      fill="#25D366"
    />
  </svg>
);

const IconSlack = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6" aria-hidden="true">
    <rect width="40" height="40" rx="10" fill="#1a1a2e" />
    <path d="M14 22a2 2 0 100-4 2 2 0 000 4z" fill="#E01E5A" />
    <path d="M14 22v4a2 2 0 104 0v-4h-4z" fill="#E01E5A" />
    <path d="M18 14a2 2 0 10-4 0 2 2 0 004 0z" fill="#36C5F0" />
    <path d="M18 14h4a2 2 0 100-4h-4v4z" fill="#36C5F0" />
    <path d="M26 18a2 2 0 100 4 2 2 0 000-4z" fill="#2EB67D" />
    <path d="M26 18v-4a2 2 0 10-4 0v4h4z" fill="#2EB67D" />
    <path d="M22 26a2 2 0 104 0 2 2 0 00-4 0z" fill="#ECB22E" />
    <path d="M22 26h-4a2 2 0 100 4h4v-4z" fill="#ECB22E" />
  </svg>
);

const IconCRM = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6" aria-hidden="true">
    <rect width="40" height="40" rx="10" fill="#7C3AED" opacity="0.2" />
    <rect width="40" height="40" rx="10" fill="none" stroke="#7C3AED" strokeWidth="1.5" />
    <rect x="10" y="10" width="8" height="8" rx="2" fill="#7C3AED" />
    <rect x="22" y="10" width="8" height="8" rx="2" fill="#7C3AED" opacity="0.6" />
    <rect x="10" y="22" width="8" height="8" rx="2" fill="#7C3AED" opacity="0.6" />
    <rect x="22" y="22" width="8" height="8" rx="2" fill="#7C3AED" opacity="0.4" />
  </svg>
);

const IconWebhook = () => (
  <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6" aria-hidden="true">
    <rect width="40" height="40" rx="10" fill="#F59E0B" opacity="0.15" />
    <rect width="40" height="40" rx="10" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
    <circle cx="14" cy="20" r="4" stroke="#F59E0B" strokeWidth="1.5" />
    <circle cx="26" cy="14" r="4" stroke="#F59E0B" strokeWidth="1.5" />
    <circle cx="26" cy="26" r="4" stroke="#F59E0B" strokeWidth="1.5" />
    <path d="M18 20 L22 14" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M18 20 L22 26" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/* ── Nodo del flujo ────────────────────────────────────────────────────── */
function FlowNode({ icon, label, sublabel, active = true, delay = 0, accent = 'violet' }) {
  const accents = {
    violet: 'border-violet-500/40 bg-violet-500/5',
    green: 'border-[#25D366]/40 bg-[#25D366]/5',
    red: 'border-[#EA4335]/40 bg-[#EA4335]/5',
    amber: 'border-amber-500/40 bg-amber-500/5',
    pink: 'border-pink-500/40 bg-pink-500/5',
    slate: 'border-slate-500/30 bg-slate-500/5',
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay }}
      className={`relative flex flex-col items-center gap-2 px-4 py-3 rounded-xl border ${accents[accent]} backdrop-blur-sm min-w-[80px]`}
    >
      {active && (
        <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0A0A12]" />
      )}
      <div className="flex-shrink-0">{icon}</div>
      <div className="text-center">
        <p className="text-[11px] font-bold text-white leading-tight">{label}</p>
        {sublabel && <p className="text-[9px] text-slate-500 mt-0.5">{sublabel}</p>}
      </div>
    </motion.div>
  );
}

/* ── Conector animado ──────────────────────────────────────────────────── */
function Connector({ vertical = false, delay = 0 }) {
  return (
    <div
      className={`relative flex items-center justify-center flex-shrink-0 ${vertical ? 'h-8 w-px' : 'w-8 h-px'}`}
      aria-hidden="true"
    >
      <div
        className={`${vertical ? 'w-px h-full' : 'h-px w-full'} bg-gradient-to-r from-violet-500/30 via-violet-400/60 to-violet-500/30`}
      />
      <motion.div
        className={`absolute ${vertical ? 'w-1.5 h-1.5' : 'w-1.5 h-1.5'} rounded-full bg-violet-400`}
        animate={vertical ? { y: ['-100%', '100%'] } : { x: ['-100%', '100%'] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'linear', delay }}
      />
    </div>
  );
}

/* ── Diagrama completo ─────────────────────────────────────────────────── */
function N8NWorkflow() {
  return (
    <div
      className="relative w-full bg-[#080810] border border-white/[0.06] rounded-2xl overflow-hidden shadow-2xl"
      role="img"
      aria-label="Diagrama de flujo de automatización con n8n"
    >
      {/* Cabecera estilo editor */}
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.06]">
        <div className="w-3 h-3 rounded-full bg-red-500/60" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
        <div className="w-3 h-3 rounded-full bg-green-500/60" />
        <span className="ml-3 text-[11px] text-slate-600 font-mono">bitmed_automation.json — n8n workflow</span>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">● ACTIVO</span>
        </div>
      </div>

      {/* Grid de fondo */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />

      {/* Contenido del flujo */}
      <div className="relative p-6 sm:p-8">
        {/* Fila principal: Trigger → n8n → AI */}
        <div className="flex items-center gap-0 justify-center flex-wrap gap-y-4">
          <FlowNode
            icon={<IconWebhook />}
            label="Form / Web"
            sublabel="Trigger"
            accent="amber"
            delay={0}
          />
          <Connector delay={0} />
          <FlowNode
            icon={<IconN8N />}
            label="n8n"
            sublabel="Orquestador"
            accent="pink"
            delay={0.1}
          />
          <Connector delay={0.3} />
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="relative flex flex-col items-center gap-2 px-4 py-3 rounded-xl border border-cyan-500/40 bg-cyan-500/5 min-w-[80px]"
          >
            <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#0A0A12]" />
            <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6" aria-hidden="true">
              <rect width="40" height="40" rx="10" fill="#06B6D4" opacity="0.15"/>
              <rect width="40" height="40" rx="10" fill="none" stroke="#06B6D4" strokeWidth="1.5"/>
              <circle cx="20" cy="16" r="5" stroke="#06B6D4" strokeWidth="1.5"/>
              <path d="M10 30c0-5.52 4.48-10 10-10s10 4.48 10 10" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <div className="text-center">
              <p className="text-[11px] font-bold text-white leading-tight">IA Score</p>
              <p className="text-[9px] text-slate-500 mt-0.5">Clasificación</p>
            </div>
          </motion.div>
        </div>

        {/* Separador vertical */}
        <div className="flex justify-center my-2" aria-hidden="true">
          <Connector vertical delay={0.6} />
        </div>

        {/* Etiqueta "Si score alto →" */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mb-2"
        >
          <span className="px-2 py-0.5 rounded bg-violet-500/10 border border-violet-500/20 text-violet-400 text-[10px] font-bold font-mono">
            IF score &gt; 80 →
          </span>
        </motion.div>

        {/* Fila de salidas */}
        <div className="flex items-start justify-center gap-3 flex-wrap">
          {[
            { icon: <IconWhatsApp />, label: 'WhatsApp', sublabel: 'Notificación', accent: 'green', delay: 0.3 },
            { icon: <IconGmail />, label: 'Gmail', sublabel: 'Demo meeting', accent: 'red', delay: 0.4 },
            { icon: <IconCRM />, label: 'CRM', sublabel: 'Upsert lead', accent: 'violet', delay: 0.5 },
            { icon: <IconSlack />, label: 'Slack', sublabel: 'Alerta interna', accent: 'slate', delay: 0.6 },
          ].map((node) => (
            <div key={node.label} className="flex flex-col items-center gap-0">
              <Connector vertical delay={node.delay - 0.1} />
              <FlowNode {...node} />
            </div>
          ))}
        </div>

        {/* Log de ejecución */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-6 rounded-xl bg-black/40 border border-white/[0.05] p-3 font-mono text-[10px] leading-relaxed"
          aria-label="Log de ejecución del workflow"
        >
          <p className="text-slate-600">{'// Última ejecución — hace 2 min'}</p>
          <p><span className="text-emerald-400">✓</span> <span className="text-slate-400">Form triggered:</span> <span className="text-cyan-400">lead@empresa.com</span></p>
          <p><span className="text-emerald-400">✓</span> <span className="text-slate-400">AI score:</span> <span className="text-violet-400">94/100</span> <span className="text-slate-600">— high intent</span></p>
          <p><span className="text-emerald-400">✓</span> <span className="text-slate-400">WhatsApp sent to:</span> <span className="text-[#25D366]">+54 9 261 ···</span></p>
          <p><span className="text-emerald-400">✓</span> <span className="text-slate-400">Gmail:</span> <span className="text-[#EA4335]">Demo scheduled</span></p>
          <p><span className="text-emerald-400">✓</span> <span className="text-slate-400">CRM updated · Slack notified</span></p>
          <p className="text-slate-600 mt-1">{'// 0 intervención manual · 4.2s total'}</p>
        </motion.div>
      </div>
    </div>
  );
}

/* ── Sección principal ─────────────────────────────────────────────────── */
export default function AutomationSection() {
  return (
    <section
      id="automatizacion"
      className="py-24 px-4 sm:px-6"
      aria-labelledby="automation-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-3xl border border-violet-500/20 overflow-hidden bg-gradient-to-br from-[#110d1f] via-[#0c0c18] to-[#09090F]">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* ── Izquierda – copy ──────────────────────────────── */}
            <motion.div
              className="p-10 lg:p-14 flex flex-col justify-center"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/25 text-violet-400 text-xs font-semibold uppercase tracking-widest mb-6 w-fit">
                <Zap size={10} aria-hidden="true" />
                Automatización con IA
              </span>

              <h2
                id="automation-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-white mb-5"
                style={{ textWrap: 'balance' }}
              >
                Poné tu negocio en{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                  piloto automático
                </span>
              </h2>

              <p className="text-slate-400 text-base leading-relaxed mb-8">
                Usamos <strong className="text-white">n8n</strong> e inteligencia artificial para
                conectar, automatizar y potenciar cada área de tu empresa. Del formulario al cierre
                de venta, sin intervención manual.
              </p>

              <ul className="space-y-4 mb-10" role="list">
                {FEATURES.map((f) => (
                  <li key={f.title} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      aria-hidden="true"
                      className="text-violet-400 mt-0.5 flex-shrink-0"
                    />
                    <span className="text-sm text-slate-300">
                      <strong className="text-white">{f.title}:</strong> {f.desc}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm transition-colors duration-200 w-fit shadow-lg shadow-violet-500/20 min-h-[44px]"
              >
                Consultar automatización
                <Zap size={15} aria-hidden="true" />
              </a>
            </motion.div>

            {/* ── Derecha – diagrama n8n ─────────────────────── */}
            <motion.div
              className="relative p-6 lg:p-10 flex items-center"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div
                className="absolute -inset-4 rounded-2xl opacity-40"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(139,92,246,0.08), transparent 70%)',
                }}
                aria-hidden="true"
              />
              <div className="relative w-full">
                <N8NWorkflow />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
