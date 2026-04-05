import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithCustomToken,
  signInAnonymously,
  onAuthStateChanged,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  onSnapshot,
  updateDoc,
  arrayUnion,
  arrayRemove,
  query,
  limit,
} from 'firebase/firestore';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import AutomationSection from './components/AutomationSection';
import CTABanner from './components/CTABanner';
import FAQ from './components/FAQ';
import Pricing from './components/Pricing';
import Blog from './components/Blog';
import BlogPostPage from './components/BlogPostPage';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import BackgroundEffect from './components/BackgroundEffect';
import WhatsAppButton from './components/WhatsAppButton';
import TrustStrip from './components/TrustStrip';
import CursorTrail from './components/CursorTrail';
import { trackScrollDepth } from './lib/analytics';

// ── Firebase init ──────────────────────────────────────────────────────────
let app, auth, db;
try {
  const firebaseConfig =
    typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : null;
  if (firebaseConfig) {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  }
} catch (err) {
  console.warn('Firebase no configurado localmente.', err);
}
const appId = typeof __app_id !== 'undefined' ? __app_id : 'bit-med-estudio';

// ── Fallback projects (when Firestore not available) ───────────────────────
const FALLBACK_PROJECTS = [
  { id: '1', title: 'Gym Godoy Cruz Reservas', thumbnail: '/images/gym_godoy_cruz_reservas.png', url: 'https://gymgodoycruzreservas.netlify.app/', tags: ['React', 'Tailwind'], likes: [] },
  { id: '2', title: 'Mendoza Al Mundo', thumbnail: '/images/mendoza_al_mundo.png', url: 'https://mendozaalmundo.netlify.app/', tags: ['React', 'Tailwind'], likes: [] },
  { id: '3', title: 'Mendoza City Tours', thumbnail: '/images/mendoza-city-tours.png', url: 'https://mendoza-city-tours.netlify.app/', tags: ['React', 'Framer'], likes: [] },
  { id: '4', title: 'Zippy Lokum', thumbnail: '/images/zippy-lokum.png', url: 'https://zippy-lokum-ae3d75.netlify.app/#', tags: ['HTML', 'CSS'], likes: [] },
  { id: '5', title: 'Web Responsive Saboniss', thumbnail: '/images/web-responsive-saboniss.png', url: 'https://web-responsive-saboniss.netlify.app/', tags: ['React', 'CSS'], likes: [] },
  { id: '6', title: 'Los 18 de Ivan Heras', thumbnail: '/images/los-18-de-ivan-heras.png', url: 'https://los-18-de-ivan-heras.netlify.app/', tags: ['React', 'Evento'], likes: [] },
  { id: '7', title: 'Banco del Este', thumbnail: '/images/banco-del-este.png', url: 'https://banco-del-este.netlify.app/', tags: ['React', 'Finanzas'], likes: [] },
];

// ── App ────────────────────────────────────────────────────────────────────
// ── Simple client-side routing (no React Router needed) ───────────────────
function getInitialSlug() {
  const hash = window.location.hash; // e.g. #/blog/mi-articulo
  const match = hash.match(/^#\/blog\/(.+)$/);
  return match ? match[1] : null;
}

export default function App() {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [blogSlug, setBlogSlug] = useState(getInitialSlug);

  // Handle browser back/forward for blog posts
  useEffect(() => {
    const onPop = () => setBlogSlug(getInitialSlug());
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

  // Auth
  useEffect(() => {
    if (!auth) {
      setUser({ isAnonymous: false, photoURL: null, uid: 'local-admin' });
      return;
    }
    const init = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error('Auth error:', err);
      }
    };
    init();
    return onAuthStateChanged(auth, setUser);
  }, []);

  // Firestore projects
  useEffect(() => {
    if (!user) return;
    if (!db) {
      setProjects(FALLBACK_PROJECTS);
      setLoading(false);
      return;
    }
    const ref = collection(db, 'artifacts', appId, 'public', 'data', 'showcase');
    return onSnapshot(
      query(ref, limit(10)),
      (snap) => {
        setProjects(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setLoading(false);
      },
      () => {
        setProjects(FALLBACK_PROJECTS);
        setLoading(false);
      },
    );
  }, [user]);

  // ── Scroll depth tracking ──────────────────────────────────────────────────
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

  const loginWithGoogle = async () => {
    if (!auth) return;
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (err) {
      console.error('Google login error:', err);
    }
  };

  const handleLogout = () => {
    if (auth) signOut(auth);
    else setUser(null);
  };

  const handleLike = async (projectId, currentLikes = []) => {
    if (!user || user.isAnonymous) return;
    const hasLiked = currentLikes.includes(user.uid);

    if (!db) {
      setProjects((prev) =>
        prev.map((p) => {
          if (p.id !== projectId) return p;
          return {
            ...p,
            likes: hasLiked
              ? p.likes.filter((id) => id !== user.uid)
              : [...p.likes, user.uid],
          };
        }),
      );
      return;
    }
    const docRef = doc(db, 'artifacts', appId, 'public', 'data', 'showcase', projectId);
    await updateDoc(docRef, {
      likes: hasLiked ? arrayRemove(user.uid) : arrayUnion(user.uid),
    }).catch(console.error);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Global fixed background: aurora blobs + grain (via body::after in index.css) */}
      <CursorTrail />
      <BackgroundEffect />

      <div className="relative min-h-screen text-white antialiased overflow-x-hidden" style={{ zIndex: 0 }}>
        {/* Skip to content – accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-violet-600 focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
        >
          Saltar al contenido principal
        </a>

        <Navbar user={user} onLogin={loginWithGoogle} onLogout={handleLogout} />

        <main id="main-content">
          {blogSlug ? (
            <BlogPostPage slug={blogSlug} onBack={closePost} />
          ) : (
            <>
              <Hero onContactClick={() => setIsContactModalOpen(true)} />
              <TrustStrip />
              <Services />
              <Pricing onContactClick={() => setIsContactModalOpen(true)} />
              <Process />
              <Portfolio
                projects={projects}
                user={user}
                onLike={handleLike}
                loading={loading}
                onLogin={loginWithGoogle}
              />
              <Testimonials />
              <FAQ />
              <AutomationSection />
              <Blog onPostClick={openPost} />
              <CTABanner />
            </>
          )}
        </main>

        <WhatsAppButton />
        <Footer />
        <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
