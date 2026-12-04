import { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { ReactLenis } from 'lenis/react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Numbers from './components/Numbers';
import Staff from './components/Staff';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Process from './components/Process';
import AutomationSection from './components/AutomationSection';
import FAQ from './components/FAQ';
import Blog from './components/Blog';
import Testimonials from './components/Testimonials';
import CTABanner from './components/CTABanner';
import NosotrosPage from './components/NosotrosPage';
import BlogPostPage from './components/BlogPostPage';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import WhatsAppButton from './components/WhatsAppButton';
import DiaDelTrabajadorModal from './components/DiaDelTrabajadorModal';
import { trackScrollDepth } from './lib/analytics';

function getInitialSlug() {
  const hash = window.location.hash;
  const match = hash.match(/^#\/blog\/(.+)$/);
  return match ? match[1] : null;
}

function getInitialPage() {
  return window.location.hash === '#/nosotros' ? 'nosotros' : null;
}

export default function App() {
  // contact: null (cerrado) | { from, preset }
  const [contact, setContact]         = useState(null);
  const [blogSlug, setBlogSlug]       = useState(getInitialSlug);
  const [currentPage, setCurrentPage] = useState(getInitialPage);

  const openContact = useCallback((from = 'cta', preset) => setContact({ from, preset }), []);

  useEffect(() => {
    const onPop = () => {
      setBlogSlug(getInitialSlug());
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const openPost = (slug) => {
    window.history.pushState({}, '', `#/blog/${slug}`);
    setBlogSlug(slug);
    window.scrollTo({ top: 0 });
  };

  const goHome = useCallback(() => {
    window.history.pushState({}, '', window.location.pathname);
    setBlogSlug(null);
    setCurrentPage(null);
  }, []);

  const openNosotros = () => {
    window.history.pushState({}, '', '#/nosotros');
    setBlogSlug(null);
    setCurrentPage('nosotros');
    window.scrollTo({ top: 0 });
  };

  // links externos tipo /#precios (desde páginas legales o la 404): bajar a la sección al cargar
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id || id.startsWith('/')) return;
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView(), 150);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const MILESTONES = [25, 50, 75, 90];
    const onScroll = () => {
      const scrolled = window.scrollY + window.innerHeight;
      const total = document.documentElement.scrollHeight;
      const pct = Math.round((scrolled / total) * 100);
      MILESTONES.forEach(m => { if (pct >= m) trackScrollDepth(m); });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHome = !blogSlug && !currentPage;

  return (
    <ReactLenis
      root
      options={{
        duration: 1.2,
        easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      }}
    >
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen antialiased overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:text-sm focus:font-semibold"
          style={{ background: 'var(--lime-400)', color: 'var(--on-lime)' }}
        >
          Saltar al contenido principal
        </a>

        <Navbar
          onContactClick={() => openContact('navbar')}
          isHome={isHome}
          onGoHome={goHome}
        />

        <main id="main-content">
          {blogSlug ? (
            <BlogPostPage slug={blogSlug} onBack={goHome} />
          ) : currentPage === 'nosotros' ? (
            <NosotrosPage onBack={goHome} onContactClick={() => openContact('nosotros')} />
          ) : (
            <>
              <Hero onContactClick={() => openContact('hero')} />
              <Numbers />
              <Staff onNosotrosClick={openNosotros} />
              <Services />
              <Portfolio />
              <Pricing onContactClick={() => openContact('pricing')} />
              <Process />
              <AutomationSection onContactClick={() => openContact('automatizacion', { service: 'Automatizaciones' })} />
              <FAQ />
              <Blog onPostClick={openPost} />
              <Testimonials />
              <CTABanner onAuditClick={() => openContact('auditoria', { service: 'Auditoría web', details: 'Mi web es: ' })} />
            </>
          )}
        </main>

        <Footer isHome={isHome} onGoHome={goHome} onNosotrosClick={openNosotros} />
        <ContactModal
          isOpen={!!contact}
          openedFrom={contact?.from}
          preset={contact?.preset}
          onClose={() => setContact(null)}
        />
      </div>
      <WhatsAppButton />
      <DiaDelTrabajadorModal />
    </MotionConfig>
    </ReactLenis>
  );
}
