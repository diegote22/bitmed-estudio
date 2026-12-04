import I from '../lib/icons';

const WHATSAPP_URL = 'https://wa.me/5492615590979';

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hablemos por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 pl-4 pr-3 py-3 rounded-full text-[13px] font-semibold transition-opacity hover:opacity-90 active:opacity-80"
      style={{
        background: 'var(--lime-400)',
        color: 'var(--ink)',
        border: '1px solid var(--lime-500)',
        boxShadow: '0 12px 32px -8px rgba(11,33,26,0.4)',
      }}
    >
      <I.whatsapp className="w-5 h-5" aria-hidden="true" />
      Hablemos
    </a>
  );
}
