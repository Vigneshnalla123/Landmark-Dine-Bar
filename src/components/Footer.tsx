import React from 'react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenManager: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenManager }) => {
  return (
    <footer className="bg-[#0B0B0A] border-t border-white/10 pt-16 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl tracking-[0.22em] text-[#F5F0E7]">
              LANDMARK
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#C6A66A]">
              Dine &amp; Bar
            </p>
            <p className="mt-4 text-sm text-[#A5A5A5] leading-relaxed max-w-sm">
              Multi-cuisine dining and hospitality at Kohinoor Square, Dadar West, Mumbai.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.16em] text-[#C6A66A] mb-3">
              Address &amp; Contact
            </p>
            <address className="not-italic text-sm text-[#A5A5A5] leading-relaxed">
              2nd Floor, Kohinoor Square,<br />
              N. C. Kelkar Marg, Dadar West,<br />
              Mumbai, Maharashtra – 400028
            </address>
            <p className="mt-3 text-sm tabular-nums">
              <a
                href="tel:+919820717635"
                className="text-[#F5F0E7] hover:text-[#C6A66A] transition-colors"
              >
                +91 98207 17635
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#C6A66A] mb-3">
              Explore
            </p>
            <ul className="space-y-2 text-sm text-[#A5A5A5]">
              {[
                { label: 'About Landmark', id: 'about' },
                { label: 'Signature Menu', id: 'menu' },
                { label: 'Photo Gallery', id: 'gallery' },
                { label: 'Experiences', id: 'experience' },
                { label: 'Table Enquiries', id: 'reservations' },
                { label: 'Contact & Directions', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#C6A66A] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A5A5A5]">
          <p>
            &copy; {new Date().getFullYear()} Landmark Dine &amp; Bar, Dadar West, Mumbai.
          </p>
          <button
            type="button"
            onClick={onOpenManager}
            className="text-xs uppercase tracking-[0.14em] text-[#A5A5A5] hover:text-[#C6A66A] transition-colors cursor-pointer"
          >
            Menu &amp; Enquiry Portal
          </button>
        </div>
      </div>
    </footer>
  );
};
