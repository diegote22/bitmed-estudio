/* ── Bit.Med — componentes base del sistema 2026 ─────────────────── */

export function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/**
 * Button — pill de 44px.
 * variant: primary (lima + flecha) · dark · ghost
 * onForest: ghost sobre fondo forest
 * href → <a>, si no → <button>
 */
export function Button({ variant = 'primary', onForest = false, block = false, href, children, className = '', ...rest }) {
  const cls = [
    'bm-btn',
    `bm-btn--${variant}`,
    onForest && 'on-forest',
    block && 'bm-btn--block',
    className,
  ].filter(Boolean).join(' ');

  const content = (
    <>
      <span>{children}</span>
      {variant === 'primary' && <span className="bm-arrow"><Arrow /></span>}
    </>
  );

  if (href) return <a href={href} className={cls} {...rest}>{content}</a>;
  return <button type="button" className={cls} {...rest}>{content}</button>;
}

export function Eyebrow({ children, light = false, className = '' }) {
  return <span className={`bm-eyebrow${light ? ' bm-eyebrow--light' : ''} ${className}`}>{children}</span>;
}

/** Palabra de acento en serif cursiva dentro de un título */
export function Em({ children }) {
  return <span className="bm-serif">{children}</span>;
}

/** Encabezado de sección: eyebrow + H2 (+ bajada opcional a la derecha) */
export function SectionHeader({ eyebrow, title, aside, center = false, className = '' }) {
  if (center) {
    return (
      <div className={`text-center ${className}`}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="bm-h2 mt-4">{title}</h2>
        {aside && <p className="bm-body mt-3 mx-auto max-w-[520px]">{aside}</p>}
      </div>
    );
  }
  return (
    <div className={`flex flex-col md:flex-row md:justify-between md:items-end gap-6 md:gap-10 ${className}`}>
      <div className="max-w-[720px]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="bm-h2 mt-4">{title}</h2>
      </div>
      {aside && <div className="md:max-w-[340px] shrink-0">{aside}</div>}
    </div>
  );
}

export function StatCard({ value, label, checks = [] }) {
  return (
    <div className="bm-stat bm-glow">
      <div className="bm-stat__num">{value}</div>
      <div className="bm-stat__label">{label}</div>
      {checks.map(c => <div key={c} className="bm-check">{c}</div>)}
    </div>
  );
}

export function Chip({ children }) {
  return <span className="bm-chip">{children}</span>;
}

export function ProjectCard({ title, desc, img, tags = [], onClick }) {
  return (
    <article>
      <button type="button" className="bm-project" onClick={onClick}>
        <div className="bm-project__media">
          <img src={img} alt="" loading="lazy" decoding="async" />
        </div>
        <h3 className="bm-project__title">{title}</h3>
        {desc && <p className="bm-body">{desc}</p>}
      </button>
      {tags.length > 0 && (
        <div className="bm-project__chips">
          {tags.map(t => <Chip key={t}>{t}</Chip>)}
        </div>
      )}
    </article>
  );
}

export function PricingCard({ amount, currency = 'ARS', from = false, plan, desc, cta, onCta, items = [], featured = false }) {
  return (
    <article className={`bm-price bm-glow${featured ? ' bm-price--featured' : ''}`}>
      <div className="bm-price__top">
        <div className="bm-price__amount">
          {from && <span className="bm-price__from">desde</span>}
          {amount} {currency && <small>{currency}</small>}
        </div>
        <h3 className="bm-price__plan">{plan}</h3>
      </div>
      <p className="bm-small" style={{ margin: 0 }}>
        {featured && <><span className="bm-badge">Más elegido</span>&nbsp; </>}
        {desc}
      </p>
      <Button variant={featured ? 'primary' : 'dark'} block onClick={onCta}>{cta}</Button>
      <ul className="bm-price__list">
        {items.map(it => <li key={it}>{it}</li>)}
      </ul>
    </article>
  );
}

export function Testimonial({ name, role, quote, photo, initial }) {
  return (
    <figure className="bm-quote bm-glow" style={{ margin: 0 }}>
      <div className="bm-quote__body">
        <div className="flex justify-between">
          <div className="bm-quote__mark" aria-hidden="true">“</div>
          <div className="bm-stars" aria-label="5 de 5 estrellas">★★★★★</div>
        </div>
        <figcaption>
          <div className="bm-quote__name">{name}</div>
          <div className="bm-quote__role">{role}</div>
        </figcaption>
        <blockquote className="bm-quote__text" style={{ margin: '12px 0 0' }}>{quote}</blockquote>
      </div>
      <div className="bm-quote__photo" aria-hidden="true">
        {photo ? <img src={photo} alt="" loading="lazy" /> : initial}
      </div>
    </figure>
  );
}

export function CTABand({ title, text, cta, onCta }) {
  return (
    <div className="bm-cta">
      <span className="bm-cta__dot hidden md:block" style={{ left: 56, top: 40, width: 56, height: 56 }} aria-hidden="true" />
      <span className="bm-cta__dot bm-cta__dot--lime" style={{ left: 120, bottom: 44, width: 28, height: 28, borderRadius: 999 }} aria-hidden="true" />
      <span className="bm-cta__dot hidden md:block" style={{ right: 64, top: 56, width: 44, height: 44, borderRadius: 999 }} aria-hidden="true" />
      <span className="bm-cta__dot" style={{ right: 110, bottom: 36, width: 64, height: 40 }} aria-hidden="true" />
      <h2 className="bm-h2">{title}</h2>
      <p>{text}</p>
      <Button onClick={onCta} className="relative">{cta}</Button>
    </div>
  );
}
