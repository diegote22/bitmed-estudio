import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import I from '../lib/icons';
import { trackModalOpen, trackModalSubmit } from '../lib/analytics';

const SERVICES = [
  'Landing Page',
  'E-commerce',
  'Soluciones web',
  'Micro SaaS',
  'Automatizaciones',
  'Otro',
];

export default function ContactModal({ isOpen, onClose, openedFrom = 'unknown' }) {
  const [formData, setFormData] = useState({ name: '', phone: '', service: '', details: '' });

  useEffect(() => {
    if (isOpen) trackModalOpen(openedFrom);
  }, [isOpen, openedFrom]);

  const handleSubmit = (e) => {
    e.preventDefault();
    trackModalSubmit(formData.service);
    const message = `¡Hola! Quiero empezar un proyecto.%0A*Nombre:* ${formData.name}%0A*Teléfono:* ${formData.phone}%0A*Servicio:* ${formData.service || 'No especificado'}%0A*Detalles:* ${formData.details}`;
    window.open(`https://wa.me/5492615590979?text=${message}`, '_blank');
    onClose();
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="modal-title">

          {/* Backdrop */}
          <motion.div
            className="fixed inset-0"
            style={{ background: 'rgba(38,36,26,0.75)', backdropFilter: 'blur(5px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-lg rounded-3xl overflow-hidden"
            style={{
              background: 'var(--tierra)',
              border: '1px solid var(--tierra-line)',
              boxShadow: '0 32px 80px -16px rgba(38,36,26,0.7)',
            }}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Topo texture */}
            <div className="absolute inset-0 topo-dark opacity-100 pointer-events-none" aria-hidden />

            {/* Header */}
            <div
              className="relative flex items-start justify-between px-8 pt-8 pb-6"
              style={{ borderBottom: '1px solid var(--tierra-line)' }}
            >
              <div>
                <div className="flex items-center gap-2 mb-2 mono text-[10px] uppercase tracking-[0.22em]" style={{ color: 'rgba(241,234,212,0.45)' }}>
                  <span className="w-5 h-px" style={{ background: 'var(--lima)' }} />
                  <span>Empezar proyecto</span>
                </div>
                <h2 id="modal-title" className="display text-[22px] uppercase" style={{ color: 'var(--crema)' }}>
                  Contanos tu <span className="serif-it" style={{ color: 'var(--lima)' }}>idea</span>.
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Cerrar"
                className="w-8 h-8 rounded-full flex items-center justify-center transition-opacity hover:opacity-70 shrink-0 mt-1"
                style={{ background: 'rgba(241,234,212,0.08)', border: '1px solid var(--tierra-line)', color: 'var(--crema)' }}
              >
                <I.x className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="relative px-8 py-6 space-y-5">

              {/* Name + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: 'name', label: 'Nombre o Empresa', type: 'text', placeholder: 'Tu nombre...', required: true },
                  { id: 'phone', label: 'Teléfono / Celular', type: 'tel', placeholder: '+54 9 261 000 000', required: true },
                ].map(f => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="block mono text-[10px] uppercase tracking-[0.16em] mb-2" style={{ color: 'rgba(241,234,212,0.55)' }}>
                      {f.label}
                    </label>
                    <input
                      type={f.type}
                      id={f.id}
                      name={f.id}
                      required={f.required}
                      value={formData[f.id]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      className="w-full px-4 py-2.5 rounded-xl text-[13px] outline-none transition-all"
                      style={{
                        background: 'rgba(241,234,212,0.06)',
                        border: '1px solid var(--tierra-line)',
                        color: 'var(--crema)',
                      }}
                      onFocus={e => { e.target.style.borderColor = 'var(--lima)'; }}
                      onBlur={e => { e.target.style.borderColor = 'var(--tierra-line)'; }}
                    />
                  </div>
                ))}
              </div>

              {/* Service */}
              <div>
                <p className="mono text-[10px] uppercase tracking-[0.16em] mb-3" style={{ color: 'rgba(241,234,212,0.55)' }}>
                  ¿Qué estás buscando?
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {SERVICES.map(svc => {
                    const selected = formData.service === svc;
                    return (
                      <label
                        key={svc}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer transition-all"
                        style={{
                          background: selected ? 'rgba(201,162,74,0.12)' : 'rgba(241,234,212,0.04)',
                          border: `1px solid ${selected ? 'var(--lima)' : 'var(--tierra-line)'}`,
                        }}
                      >
                        <input
                          type="radio"
                          name="service"
                          value={svc}
                          required
                          checked={selected}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full shrink-0 flex items-center justify-center"
                          style={{
                            border: `1.5px solid ${selected ? 'var(--lima)' : 'rgba(241,234,212,0.3)'}`,
                            background: selected ? 'var(--lima)' : 'transparent',
                          }}
                        >
                          {selected && <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--ink)' }} />}
                        </span>
                        <span className="mono text-[11px] uppercase tracking-widest" style={{ color: selected ? 'var(--lima)' : 'rgba(241,234,212,0.65)' }}>
                          {svc}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Details */}
              <div>
                <label htmlFor="details" className="block mono text-[10px] uppercase tracking-[0.16em] mb-2" style={{ color: 'rgba(241,234,212,0.55)' }}>
                  Descripción detallada
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={3}
                  required
                  value={formData.details}
                  onChange={handleChange}
                  placeholder="Contanos sobre el proyecto, tus objetivos o cualquier idea en mente..."
                  className="w-full px-4 py-3 rounded-xl text-[13px] outline-none transition-all resize-none"
                  style={{
                    background: 'rgba(241,234,212,0.06)',
                    border: '1px solid var(--tierra-line)',
                    color: 'var(--crema)',
                  }}
                  onFocus={e => { e.target.style.borderColor = 'var(--lima)'; }}
                  onBlur={e => { e.target.style.borderColor = 'var(--tierra-line)'; }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl display-tight text-[13px] uppercase tracking-widest transition-opacity hover:opacity-85 active:opacity-70"
                style={{ background: 'var(--lima)', color: 'var(--ink)' }}
              >
                Enviar y hablar por WhatsApp

                <span className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: 'var(--ink)', color: 'var(--lima)' }}>
                  <I.whatsapp className="w-3.5 h-3.5" />
                </span>
              </button>

            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
