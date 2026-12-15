import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UtensilsCrossed } from 'lucide-react';

interface AboutSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-[#101010] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#C6A66A] mb-4">
                About Landmark
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-medium text-[#F5F0E7] text-balance">
                MORE THAN A DESTINATION. AN EXPERIENCE.
              </h2>

              <div className="mt-8 space-y-5 text-[15px] md:text-base leading-relaxed text-[#F5F0E7]/80 max-w-xl">
                <p>
                  Positioned on the 2nd Floor of Kohinoor Square along N. C. Kelkar Marg in Dadar West, Landmark Dine &amp; Bar brings thoughtful multi-cuisine dining and refined bar hospitality to one of Mumbai&rsquo;s most recognizable addresses.
                </p>
                <p>
                  Designed around modern architectural lines, plush velvet booth seating, and warm ambient illumination, the dining room welcomes guests for relaxed family lunches, evening cocktails, and celebratory gatherings alike.
                </p>
                <p>
                  From fragrant North Indian curries and hand-folded baos to wok-tossed Oriental plates, Continental classics, and handcrafted beverages, every table is hosted with unhurried warmth and attentive care.
                </p>
              </div>
            </div>

            {/* Verified Editorial Highlights Band */}
            <div className="mt-12 pt-8 border-t border-[#C6A66A]/20 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#A5A5A5]">
                  Kitchens
                </p>
                <p className="mt-2 font-serif text-xl text-[#F5F0E7]">
                  Multi-Cuisine
                </p>
                <p className="mt-1 text-xs text-[#A5A5A5]">
                  Indian · Chinese · Continental
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#A5A5A5]">
                  Atmosphere
                </p>
                <p className="mt-2 font-serif text-xl text-[#F5F0E7]">
                  Dine &amp; Bar
                </p>
                <p className="mt-1 text-xs text-[#A5A5A5]">
                  Velvet booths &amp; lounge bar
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#A5A5A5]">
                  Location
                </p>
                <p className="mt-2 font-serif text-xl text-[#F5F0E7]">
                  Kohinoor Square
                </p>
                <p className="mt-1 text-xs text-[#A5A5A5]">
                  Dadar West, Mumbai
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('reservations')}
                className="min-h-[44px] px-6 py-3 bg-[#4A101C] text-[#F5F0E7] border border-[#C6A66A]/35 hover:border-[#C6A66A] text-xs font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                Enquire for a Table
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="min-h-[44px] text-xs uppercase tracking-[0.16em] text-[#C6A66A] hover:text-[#F5F0E7] transition-colors cursor-pointer"
              >
                View Interior Gallery &rarr;
              </button>
            </div>
          </motion.div>

          {/* Editorial Vertical Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full min-h-[420px] lg:h-full overflow-hidden border border-[#C6A66A]/20 bg-[#181716]">
              {!imgError ? (
                <img
                  src="/src/assets/images/about_dining_lounge_1797347808277.jpg"
                  alt="Plush velvet booth seating and warm ambient lighting inside Landmark Dine & Bar, Dadar West"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-[#181716] to-[#4A101C]/40">
                  <UtensilsCrossed className="w-10 h-10 text-[#C6A66A] mb-4" />
                  <p className="font-serif text-2xl text-[#F5F0E7]">Landmark Dining Room</p>
                  <p className="mt-2 text-sm text-[#A5A5A5]">Kohinoor Square, Dadar West</p>
                </div>
              )}
              <div
                className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-[#101010]/90 via-[#101010]/45 to-transparent"
                aria-hidden="true"
              >
                <p className="text-xs tracking-[0.16em] uppercase text-[#C6A66A]">
                  The Main Dining Room
                </p>
                <p className="mt-1 text-sm text-[#F5F0E7]/90">
                  Velvet banquette seating and architectural lighting at Kohinoor Square
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
