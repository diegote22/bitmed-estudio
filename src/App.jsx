import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { ReactLenis } from 'lenis/react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Staff from './components/Staff';
import NosotrosPage from './components/NosotrosPage';
import AutomationSection from './components/AutomationSection';
import CTABanner from './components/CTABanner';
import FAQ from './components/FAQ';
import Pricing from './components/Pricing';
import Blog from './components/Blog';
import BlogPostPage from './components/BlogPostPage';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import WhatsAppButton from './components/WhatsAppButton';
import TrustStrip from './components/TrustStrip';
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
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [blogSlug, setBlogSlug] = useState(getInitialSlug);
  const [currentPage, setCurrentPage] = useState(getInitialPage);
  const [mode, setMode] = useState('dark');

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
  };

  const closePost = () => {
    window.history.pushState({}, '', window.location.pathname);
    setBlogSlug(null);
  };

  const openNosotros = () => {
    window.history.pushState({}, '', '#/nosotros');
    setCurrentPage('nosotros');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeNosotros = () => {
    window.history.pushState({}, '', window.location.pathname);
    setCurrentPage(null);
  };

  useEffect(() => { document.body.dataset.mode = mode; }, [mode]);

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

  return (
    <ReactLenis root options={{ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true }}>
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen antialiased overflow-x-hidden" style={{ zIndex: 0 }}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-black focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
        >
          Saltar al contenido principal
        </a>

        <Navbar
          onContactClick={() => setIsContactModalOpen(true)}
          onNosotrosClick={openNosotros}
          mode={mode}
          onModeChange={setMode}
        />

        <main id="main-content">
          {blogSlug ? (
            <BlogPostPage slug={blogSlug} onBack={closePost} />
          ) : currentPage === 'nosotros' ? (
            <NosotrosPage onBack={closeNosotros} />
          ) : (
            <>
              <Hero onContactClick={() => setIsContactModalOpen(true)} mode={mode} onModeChange={setMode} />
              <TrustStrip mode={mode} />
              <Services />
              <Pricing onContactClick={() => setIsContactModalOpen(true)} />
              <Process />
              <Staff onNosotrosClick={openNosotros} />
              <Portfolio />
              <FAQ />
              <AutomationSection onContactClick={() => setIsContactModalOpen(true)} />
              <Blog onPostClick={openPost} />
              <CTABanner />
            </>
          )}
        </main>

        <Footer />
        <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
      </div>
      <WhatsAppButton />
      <DiaDelTrabajadorModal />
    </MotionConfig>
    </ReactLenis>
  );
}
