import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[94svh] w-full flex items-end pb-16 pt-28 md:pb-24 md:pt-36 overflow-hidden bg-[#101010]"
    >
      {/* Cinematic Interior Backdrop */}
      <motion.div
        initial={{ scale: 1.07, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        <img
          src="/src/assets/images/hero_landmark_interior_1797347807246.jpg"
          alt="Landmark Dine & Bar luxury dining room and bar at Kohinoor Square, Dadar West, Mumbai"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        {/* Measured scrim ensuring 4.5:1+ contrast across viewport */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/62 to-[#101010]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#101010]/85 via-[#101010]/35 to-transparent"
          aria-hidden="true"
        />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-10">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs md:text-sm tracking-[0.2em] uppercase text-[#C6A66A] mb-5"
          >
            Kohinoor Square <span className="mx-2 text-[#A5A5A5]">·</span> Dadar West, Mumbai
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.6rem,5.4vw,4.75rem)] leading-[1.03] tracking-[0.02em] font-medium text-[#F5F0E7] text-balance"
          >
            AN EXPERIENCE BEYOND DINING.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base md:text-lg text-[#F5F0E7]/85 max-w-xl leading-relaxed font-normal"
          >
            Discover the art of exceptional dining at Landmark Dine &amp; Bar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="min-h-[44px] px-7 py-3.5 bg-[#C6A66A] text-[#101010] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#d8bb83] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E7]"
            >
              Explore Our Menu
            </button>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="min-h-[44px] px-7 py-3.5 border border-[#F5F0E7]/35 bg-[#101010]/45 backdrop-blur-sm text-[#F5F0E7] text-xs font-medium uppercase tracking-[0.16em] hover:border-[#C6A66A] hover:text-[#C6A66A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A]"
            >
              Discover Our Space
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[44px] px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E7]/80 hover:text-[#C6A66A] underline underline-offset-8 decoration-[#C6A66A]/45 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A]"
            >
              Contact Us
            </button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="mt-14 md:mt-20 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-[#A5A5A5]"
        >
          <span>2nd Floor, Kohinoor Square · N. C. Kelkar Marg</span>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-2 uppercase tracking-[0.18em] text-[#C6A66A] hover:text-[#F5F0E7] transition-colors cursor-pointer"
            aria-label="Scroll to About Landmark"
          >
            <span className="hidden sm:inline">Scroll</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
