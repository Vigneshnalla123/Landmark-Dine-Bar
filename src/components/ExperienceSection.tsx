import React from 'react';
import { motion } from 'motion/react';

interface ExperienceSectionProps {
  onNavigate: (sectionId: string) => void;
}

const EXPERIENCES = [
  {
    index: '01',
    title: 'Multi-Cuisine Dining Experience',
    subtitle: 'North Indian · Chinese · Continental',
    description:
      'Thoughtfully prepared lunch and dinner plates spanning aromatic Indian gravies, handmade baos, wok-tossed noodles, baked Continental comfort dishes, and traditional desserts.',
    image: '/src/assets/images/dish_indian_curry_1797347809645.jpg',
    alt: 'North Indian Paneer Mazedar curry and kulcha served at Landmark Dine & Bar',
  },
  {
    index: '02',
    title: 'Contemporary Ambience',
    subtitle: 'Kohinoor Square, Dadar West',
    description:
      'Step into an inviting room anchored by plush velvet booths, sculpted ceilings, and soft golden lighting designed for relaxed conversation.',
    image: '/src/assets/images/about_dining_lounge_1797347808277.jpg',
    alt: 'Upscale plush booth seating and warm lighting at Landmark Dine & Bar',
  },
  {
    index: '03',
    title: 'Bar & Craft Beverages',
    subtitle: 'Mocktails · Cocktails · Spirits',
    description:
      'From crisp Watermelon Blossom coolers and spiced Jaljeera sodas to classic cocktails, wines, beers, and curated spirits poured at the bar.',
    image: '/src/assets/images/bar_cocktails_lounge_1797347809460.jpg',
    alt: 'Marble bar counter with Watermelon Blossom coolers and cocktails at Landmark Dine & Bar',
  },
  {
    index: '04',
    title: 'Group Dining & Celebrations',
    subtitle: 'Family Gatherings · Special Occasions',
    description:
      'Generous booth and long-table layouts suited for milestone family dinners, festive get-togethers, and corporate hospitality right in Dadar West.',
    image: '/src/assets/images/gallery_private_dining_1797347809141.jpg',
    alt: 'Long table set for group dining and celebrations at Landmark Dine & Bar',
  },
];

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="experience"
      className="py-24 md:py-32 bg-[#171314] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#C6A66A]/20"
        >
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C6A66A] mb-3">
              The Landmark Experience
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-medium text-[#F5F0E7] text-balance">
              Hospitality Shaped Around Every Gathering
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('reservations')}
            className="min-h-[44px] px-6 py-3 bg-[#C6A66A] text-[#101010] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#d8bb83] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Group Seating
          </button>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          {EXPERIENCES.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: idx * 0.08 }}
              className="group bg-[#101010] border border-white/10 hover:border-[#C6A66A]/40 transition-colors flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#181716]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/20 to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="p-7 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs tracking-[0.16em] uppercase text-[#C6A66A]">
                    <span className="tabular-nums">{item.index}.</span>
                    <span aria-hidden="true">&middot;</span>
                    <span className="text-[#A5A5A5]">{item.subtitle}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl md:text-3xl font-medium text-[#F5F0E7]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm md:text-base leading-relaxed text-[#A5A5A5]">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
