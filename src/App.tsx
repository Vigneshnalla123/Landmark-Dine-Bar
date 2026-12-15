import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { MenuSection } from './components/MenuSection.tsx';
import { GallerySection } from './components/GallerySection.tsx';
import { ExperienceSection } from './components/ExperienceSection.tsx';
import { ReservationSection } from './components/ReservationSection.tsx';
import { ContactLocationSection } from './components/ContactLocationSection.tsx';
import { Footer } from './components/Footer.tsx';
import { FloatingContactBar } from './components/FloatingContactBar.tsx';
import { ManagementDrawer } from './components/ManagementDrawer.tsx';
import type { MenuDish } from './types.ts';

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);

  const [dishes, setDishes] = useState<MenuDish[]>([]);
  const [menuLoading, setMenuLoading] = useState(true);
  const [menuError, setMenuError] = useState<string | null>(null);
  const [managerOpen, setManagerOpen] = useState(false);

  // Google Maps Demo Key Quota Listener
  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  // Dynamic SEO canonical & og:url resolution
  useEffect(() => {
    const canonicalHref = window.location.origin + window.location.pathname;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonicalHref;
  }, []);

  // Brief editorial reveal curtain on initial load
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIntroVisible(false);
    }, 550);
    return () => window.clearTimeout(timer);
  }, []);

  const loadMenu = useCallback(async () => {
    setMenuLoading(true);
    setMenuError(null);
    try {
      const res = await fetch('/api/menu');
      if (!res.ok) {
        throw new Error('Failed to load menu');
      }
      const data = await res.json();
      setDishes(Array.isArray(data.items) ? data.items : []);
    } catch {
      setMenuError('Unable to load menu selections. Please retry.');
    } finally {
      setMenuLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMenu();
  }, [loadMenu]);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#101010] text-[#F5F0E7] relative">
      {/* Refined Editorial Loading Screen */}
      <AnimatePresence>
        {introVisible && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#101010] flex flex-col items-center justify-center pointer-events-none"
            aria-hidden="true"
          >
            <p className="font-serif text-3xl md:text-4xl tracking-[0.28em] text-[#F5F0E7]">
              LANDMARK
            </p>
            <p className="mt-2 text-xs tracking-[0.24em] uppercase text-[#C6A66A]">
              Dine &amp; Bar
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Required Case A Google Maps Quota Banner */}
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onNavigate={scrollToSection} />

      <main>
        <Hero onNavigate={scrollToSection} />
        <AboutSection onNavigate={scrollToSection} />
        <MenuSection
          dishes={dishes}
          isLoading={menuLoading}
          error={menuError}
          onRetry={loadMenu}
          onOpenManager={() => setManagerOpen(true)}
        />
        <GallerySection />
        <ExperienceSection onNavigate={scrollToSection} />
        <ReservationSection />
        <ContactLocationSection />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onOpenManager={() => setManagerOpen(true)}
      />

      <FloatingContactBar
        onReserveClick={() => scrollToSection('reservations')}
      />

      <ManagementDrawer
        open={managerOpen}
        onClose={() => setManagerOpen(false)}
        dishes={dishes}
        onMenuUpdated={loadMenu}
      />
    </div>
  );
}
