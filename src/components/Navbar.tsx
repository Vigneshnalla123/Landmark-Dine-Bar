import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#101010]/95 backdrop-blur-md border-b border-[#C6A66A]/15'
            : 'bg-gradient-to-b from-[#101010]/85 via-[#101010]/45 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="font-serif text-xl md:text-2xl font-semibold tracking-[0.22em] text-[#F5F0E7] hover:text-[#C6A66A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A]"
          >
            LANDMARK
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.12em] uppercase text-[#F5F0E7]/85"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative py-1 hover:text-[#C6A66A] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#C6A66A] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('reservations')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#C6A66A] text-[#101010] hover:bg-[#d6b981] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E7]"
            >
              Reserve a Table
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F5F0E7] hover:text-[#C6A66A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A]"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#101010] flex flex-col justify-between p-6 overflow-y-auto lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#C6A66A]/20 pb-5">
              <span className="font-serif text-xl font-semibold tracking-[0.22em] text-[#F5F0E7]">
                LANDMARK
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 inline-flex items-center justify-center text-[#F5F0E7] hover:text-[#C6A66A] cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile links">
              {[...NAV_LINKS, { label: 'Reservations', href: '#reservations' }].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="font-serif text-3xl text-[#F5F0E7] hover:text-[#C6A66A] py-3 border-b border-white/5 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-8 border-t border-[#C6A66A]/20 space-y-4">
            <p className="text-xs tracking-[0.12em] uppercase text-[#A5A5A5]">
              2nd Floor, Kohinoor Square, Dadar West, Mumbai
            </p>
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:+919820717635"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 border border-[#C6A66A]/40 text-[#F5F0E7] text-xs uppercase tracking-[0.12em] px-4 py-3"
              >
                <Phone className="w-4 h-4 text-[#C6A66A]" />
                <span>Call Now</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate('reservations');
                }}
                className="min-h-[44px] inline-flex items-center justify-center bg-[#C6A66A] text-[#101010] font-medium text-xs uppercase tracking-[0.12em] px-4 py-3 cursor-pointer"
              >
                Book Table
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
