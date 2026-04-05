import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { trackModalOpen, trackModalSubmit } from '../lib/analytics';

const SERVICES = [
  'Landing Page',
  'E-commerce',
  'Soluciones web',
  'Micro SaaS',
  'Automatizaciones',
  'Otro'
];

export default function ContactModal({ isOpen, onClose, openedFrom = 'unknown' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    details: ''
  });

  // Track modal open
  useEffect(() => {
    if (isOpen) trackModalOpen(openedFrom);
  }, [isOpen, openedFrom]);

  const handleSubmit = (e) => {
    e.preventDefault();
    trackModalSubmit(formData.service);

    // Format message for WhatsApp
    const message = `¡Hola! Quiero empezar un proyecto.%0A
*Nombre:* ${formData.name}%0A
*Teléfono:* ${formData.phone}%0A
*Servicio que busco:* ${formData.service || 'No especificado'}%0A
*Detalles:* ${formData.details}`;

    const whatsappUrl = `https://wa.me/5492615590979?text=${message}`;
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 border border-white/10"
            style={{ background: 'rgba(9, 9, 15, 0.8)', backdropFilter: 'blur(8px)' }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl border border-white/[0.08]"
            style={{ background: 'linear-gradient(to bottom right, #11111a, #09090f)' }}
          >
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-violet-500 to-cyan-500" />
            
            <div className="flex justify-between items-center p-6 pb-4 border-b border-white/[0.05]">
              <h2 id="modal-title" className="text-xl font-bold text-white">Contanos sobre tu proyecto</h2>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-white transition-colors bg-white/[0.02] hover:bg-white/[0.05] p-2 rounded-full"
                aria-label="Cerrar modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-[13px] font-medium text-slate-300">Nombre o Empresa</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-slate-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all text-sm"
                    placeholder="Tu nombre..."
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="block text-[13px] font-medium text-slate-300">Teléfono / Celular</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-slate-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all text-sm"
                    placeholder="+54 9 261 000 000"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[13px] font-medium text-slate-300">¿Qué estás buscando?</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {SERVICES.map(svc => (
                    <label key={svc} className="flex gap-2 items-center cursor-pointer p-2 rounded-lg hover:bg-white/[0.02] transition-colors border border-transparent has-[:checked]:border-violet-500/30 has-[:checked]:bg-violet-500/10">
                      <input
                        type="radio"
                        name="service"
                        value={svc}
                        required
                        checked={formData.service === svc}
                        onChange={handleChange}
                        className="text-violet-500 bg-white/[0.05] border-white/[0.1] focus:ring-violet-500/50"
                      />
                      <span className="text-[13px] text-slate-300">{svc}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="details" className="block text-[13px] font-medium text-slate-300">Descripción detallada</label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  required
                  value={formData.details}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-slate-500 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all text-sm resize-none"
                  placeholder="Contanos un poco más sobre el proyecto, tus objetivos, o cualquier idea que tengas en mente..."
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white text-sm transition-all duration-200 active:scale-[0.98] shadow-lg shadow-violet-500/20"
                  style={{ background: 'linear-gradient(135deg, #7C3AED, #6D28D9)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #8B5CF6, #7C3AED)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #7C3AED, #6D28D9)'; }}
                >
                  Enviar y hablar por WhatsApp
                  <Send size={15} />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
