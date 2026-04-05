import { WHATSAPP_URL } from '../lib/constants';

const NAV = {
  Servicios: [
    { label: 'Landing Pages', href: '#servicios' },
    { label: 'E-commerce', href: '#servicios' },
    { label: 'Precios', href: '#precios' },
    { label: 'Automatizaciones', href: '#automatizacion' },
  ],
  Empresa: [
    { label: 'Portafolio', href: '#proyectos' },
    { label: 'Testimonios', href: '#testimonios' },
    { label: 'Blog', href: '#blog' },
    { label: 'FAQ', href: '#faq' },
    { label: 'WhatsApp', href: WHATSAPP_URL, external: true },
  ],
};

const WA_ICON = (
  <svg aria-hidden="true" className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#09090F]" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-1.5 mb-4 w-fit rounded-lg">
              <img
                src="/images/logo_bit_med_estudio.png"
                alt=""
                aria-hidden="true"
                className="h-11 w-auto flex-shrink-0"
                style={{ mixBlendMode: 'screen' }}
                draggable="false"
              />
              <span className="font-bold text-[15px] text-white leading-none">
                Bit<span className="text-violet-400">.</span>Med
                <span className="text-slate-500 font-medium"> Estudio</span>
              </span>
            </a>

            <p className="text-slate-500 text-sm leading-relaxed max-w-xs mb-6">
              Estudio digital boutique especializado en diseño web, desarrollo y automatización
              para negocios en Argentina.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] text-sm font-semibold hover:bg-[#25D366]/15 transition-colors duration-150 min-h-[44px]"
            >
              {WA_ICON}
              +54 9 261 559-0979
            </a>
          </div>

          {/* Nav groups */}
          {Object.entries(NAV).map(([group, links]) => (
            <div key={group}>
              <h2 className="text-white text-sm font-semibold mb-4">{group}</h2>
              <ul className="space-y-2.5" role="list">
                {links.map(({ label, href, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-slate-500 hover:text-slate-300 text-sm transition-colors duration-150"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-xs">
            © {year} Bit.Med Estudio. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <a href="/aviso-legal" className="text-slate-700 hover:text-slate-400 text-xs transition-colors duration-150">
              Aviso legal
            </a>
            <a href="/privacidad" className="text-slate-700 hover:text-slate-400 text-xs transition-colors duration-150">
              Política de privacidad
            </a>
            <a href="/cookies" className="text-slate-700 hover:text-slate-400 text-xs transition-colors duration-150">
              Política de cookies
            </a>
            <span className="text-slate-700 text-xs">Mendoza, Argentina</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
