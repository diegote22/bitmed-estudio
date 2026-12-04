import { motion } from 'framer-motion';
import I from '../lib/icons';

const AUTO_FEAT = [
  { t: 'Captura de leads', d: 'Formularios → CRM automático. Sin copiar-pegar.' },
  { t: 'Bots con IA',      d: 'Atención 24/7 entrenada con tu negocio.' },
  { t: 'Reportes auto',    d: 'Dashboards en tiempo real a tu inbox.' },
  { t: 'Integraciones',    d: 'WhatsApp, Slack, HubSpot, Gmail, Sheets, APIs.' },
];

function Node({ label, sub, color, badge }) {
  return (
    <div
      className="relative flex flex-col items-center gap-1.5 px-3 py-2.5 rounded-lg min-w-[88px]"
      style={{ background: 'var(--tierra-soft)', border: `1px solid ${color}55` }}
    >
      {badge && (
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full" style={{ background: 'var(--lima)' }} />
      )}
      <div
        className="w-8 h-8 rounded-md flex items-center justify-center"
        style={{ background: `${color}25`, color }}
      >
        <span className="display-tight text-[12px]">{sub?.[0] || '●'}</span>
      </div>
      <div className="text-center">
        <p className="text-[10.5px] font-bold" style={{ color: 'var(--crema)' }}>{label}</p>
        <p className="text-[9px] mono" style={{ color: 'rgba(241,234,212,0.5)' }}>{sub}</p>
      </div>
    </div>
  );
}

function Conn({ vert }) {
  return (
    <div className={`relative flex items-center justify-center ${vert ? 'h-6 w-px' : 'w-6 h-px'}`}>
      <div className={`${vert ? 'w-px h-full' : 'h-px w-full'}`} style={{ background: 'rgba(201,162,74,0.4)' }} />
      <div
        className="absolute w-1.5 h-1.5 rounded-full"
        style={{
          background: 'var(--lima)',
          animation: vert ? 'connPulseY 1.4s linear infinite' : 'connPulseX 1.4s linear infinite',
        }}
      />
      <style>{`
        @keyframes connPulseX { 0%{transform:translateX(-100%)} 100%{transform:translateX(100%)} }
        @keyframes connPulseY { 0%{transform:translateY(-100%)} 100%{transform:translateY(100%)} }
      `}</style>
    </div>
  );
}

export default function AutomationSection({ onContactClick }) {
  return (
    <section id="automatizacion" className="pt-16 pb-24 px-5 sm:px-8 paper relative overflow-hidden">
      <div className="max-w-[1320px] mx-auto relative">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden"
          style={{ background: 'var(--tierra)', border: '1px solid var(--tierra-line)' }}
          initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.65 }}
        >
          {/* Left – copy */}
          <div className="p-10 lg:p-14 relative" style={{ color: 'var(--crema)' }}>
            <div className="absolute inset-0 topo-dark opacity-100 pointer-events-none" aria-hidden />
            <div className="relative">
              <div className="flex items-center gap-3 mb-6 mono text-[11px] uppercase tracking-[0.22em]" style={{ color: 'rgba(241,234,212,0.6)' }}>
                <span className="w-8 h-px" style={{ background: 'var(--lima)' }} />
                <span>[ §07 — Automatización IA ]</span>
              </div>
              <h2 className="display text-[clamp(36px,5vw,72px)] mb-6" style={{ lineHeight: 1.05 }}>
                <span>Poné tu negocio en</span><br />
                <span style={{
                  background: 'var(--lima)', color: 'var(--ink)',
                  padding: '0.02em 0.12em',
                  boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
                }}>piloto automático</span>.
              </h2>
              <p className="serif-it text-[18px] leading-snug mb-8" style={{ color: 'rgba(241,234,212,0.85)' }}>
                Usamos n8n e IA para conectar y automatizar cada área. Del formulario al cierre, sin manos.
              </p>
              <ul className="space-y-3 mb-10">
                {AUTO_FEAT.map(f => (
                  <li key={f.t} className="flex items-start gap-3">
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: 'var(--lima)', color: 'var(--ink)' }}
                    >
                      <I.check className="w-3 h-3" />
                    </span>
                    <span className="text-[13.5px]" style={{ color: 'rgba(241,234,212,0.85)' }}>
                      <strong style={{ color: 'var(--crema)' }}>{f.t}:</strong> {f.d}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                onClick={onContactClick}
                className="inline-flex items-center gap-2 pl-5 pr-2 py-3 rounded-full text-[13px] font-semibold transition-opacity hover:opacity-90"
                style={{ background: 'var(--lima)', color: 'var(--ink)' }}
              >
                Consultar automatización
                <span className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'var(--ink)', color: 'var(--lima)' }}>
                  <I.arrowUR className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>

          {/* Right – n8n flow diagram */}
          <div className="p-6 lg:p-10 relative" style={{ background: 'var(--tierra-soft)', borderLeft: '1px solid var(--tierra-line)' }}>
            <div className="rounded-xl overflow-hidden" style={{ background: '#0d0a07', border: '1px solid var(--tierra-line)' }}>
              {/* Window chrome */}
              <div className="flex items-center gap-1.5 px-4 py-2.5 border-b" style={{ borderColor: 'var(--tierra-line)' }}>
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#c44' }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#cc8' }} />
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#8c8' }} />
                <span className="ml-3 mono text-[10px]" style={{ color: 'rgba(241,234,212,0.4)' }}>bitmed_workflow.json</span>
                <span className="ml-auto px-2 py-0.5 rounded mono text-[9px]" style={{ background: 'rgba(201,162,74,0.15)', color: 'var(--lima)' }}>● ACTIVO</span>
              </div>

              {/* Flow */}
              <div className="p-6">
                <div className="flex items-center justify-center flex-wrap gap-y-3">
                  <Node label="Form"  sub="Trigger"  color="#DDB86A" badge />
                  <Conn />
                  <Node label="n8n"   sub="Orquesta" color="#C9A24A" badge />
                  <Conn />
                  <Node label="IA"    sub="Score"    color="#DDB86A" badge />
                </div>
                <div className="flex justify-center my-2"><Conn vert /></div>
                <div className="flex justify-center mb-2">
                  <span className="px-2 py-0.5 rounded mono text-[9px]" style={{ background: 'rgba(201,162,74,0.1)', color: 'var(--lima)', border: '1px solid rgba(201,162,74,0.2)' }}>
                    IF score &gt; 80 →
                  </span>
                </div>
                <div className="flex items-start justify-center gap-2 flex-wrap">
                  {[
                    { l: 'WhatsApp', s: 'Notif',  c: '#C9A24A' },
                    { l: 'Gmail',    s: 'Demo',    c: '#DDB86A' },
                    { l: 'CRM',      s: 'Upsert',  c: '#A07D2E' },
                    { l: 'Slack',    s: 'Alerta',  c: '#6A6040' },
                  ].map(n => (
                    <div key={n.l} className="flex flex-col items-center">
                      <Conn vert />
                      <Node label={n.l} sub={n.s} color={n.c} badge />
                    </div>
                  ))}
                </div>

                {/* Log output */}
                <div
                  className="mt-5 rounded-lg p-3 mono text-[10px] leading-relaxed"
                  style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid var(--tierra-line)', color: 'rgba(241,234,212,0.7)' }}
                >
                  <p style={{ color: 'rgba(241,234,212,0.4)' }}>// Última ejecución — hace 2 min</p>
                  <p><span style={{ color: 'var(--lima)' }}>✓</span> Form: <span style={{ color: '#DDB86A' }}>lead@empresa.com</span></p>
                  <p><span style={{ color: 'var(--lima)' }}>✓</span> AI score: <span style={{ color: 'var(--lima)' }}>94/100</span></p>
                  <p><span style={{ color: 'var(--lima)' }}>✓</span> WhatsApp · Gmail · CRM · Slack</p>
                  <p style={{ color: 'rgba(241,234,212,0.4)' }}>// 0 manual · 4.2s total</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
