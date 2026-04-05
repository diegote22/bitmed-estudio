import ReactGA from 'react-ga4';

const GA_ID = 'G-WW0PS1FZ3T';

/* ── Init ─────────────────────────────────────────────────────────────────── */
export function initGA() {
  ReactGA.initialize(GA_ID, {
    gaOptions: { anonymize_ip: true },
  });
  ReactGA.send({ hitType: 'pageview', page: window.location.pathname });
}

/* ── Pageview ─────────────────────────────────────────────────────────────── */
export function trackPageView(path, title) {
  ReactGA.send({ hitType: 'pageview', page: path, title });
}

/* ── WhatsApp ─────────────────────────────────────────────────────────────── */
// source: 'fab' | 'navbar' | 'cta_banner' | 'hero' | 'pricing' | 'faq' | 'footer'
export function trackWhatsApp(source) {
  ReactGA.event({
    category: 'Lead',
    action: 'whatsapp_click',
    label: source,
  });
}

/* ── Contacto modal ───────────────────────────────────────────────────────── */
// trigger: el texto del botón que abrió el modal
export function trackModalOpen(trigger) {
  ReactGA.event({
    category: 'Lead',
    action: 'contact_modal_open',
    label: trigger,
  });
}

export function trackModalSubmit(service) {
  ReactGA.event({
    category: 'Lead',
    action: 'contact_modal_submit',
    label: service || 'sin_servicio',
  });
}

/* ── Pricing ──────────────────────────────────────────────────────────────── */
// plan: 'landing' | 'ecommerce' | 'automatizacion_addon' | 'automatizacion_standalone'
export function trackPricingCTA(plan) {
  ReactGA.event({
    category: 'Lead',
    action: 'pricing_cta_click',
    label: plan,
  });
}

/* ── Blog ─────────────────────────────────────────────────────────────────── */
export function trackBlogOpen(slug) {
  ReactGA.event({
    category: 'Engagement',
    action: 'blog_post_open',
    label: slug,
  });
}

/* ── Scroll depth (llamalo desde App o un hook) ───────────────────────────── */
const DEPTHS_TRACKED = new Set();
export function trackScrollDepth(percent) {
  if (DEPTHS_TRACKED.has(percent)) return;
  DEPTHS_TRACKED.add(percent);
  ReactGA.event({
    category: 'Engagement',
    action: 'scroll_depth',
    label: `${percent}%`,
  });
}
