import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { GalleryPhoto } from '../types.ts';

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-main-hall',
    src: '/src/assets/images/hero_landmark_interior_1797347807246.jpg',
    alt: 'Main dining room and bar lounge with warm pendant chandeliers at Landmark Dine & Bar',
    caption: 'Main Dining Room & Evening Lounge',
    category: 'Interior & Seating',
    aspectClass: 'aspect-[16/10] md:col-span-7',
  },
  {
    id: 'gal-velvet-booths',
    src: '/src/assets/images/about_dining_lounge_1797347808277.jpg',
    alt: 'Velvet banquette seating and architectural ceiling design inside Landmark Dine & Bar',
    caption: 'Velvet Banquette Seating & Ceiling Artistry',
    category: 'Interior & Seating',
    aspectClass: 'aspect-[4/5] md:col-span-5',
  },
  {
    id: 'gal-tandoori-bao',
    src: '/src/assets/images/dish_tandoori_bao_1797347809407.jpg',
    alt: 'Tandoori Paneer Bao and crispy wonton appetizer plated at Landmark Dine & Bar',
    caption: 'Tandoori Paneer Bao & Artisan Small Plates',
    category: 'Culinary',
    aspectClass: 'aspect-[4/3] md:col-span-4',
  },
  {
    id: 'gal-bar-counter',
    src: '/src/assets/images/bar_cocktails_lounge_1797347809460.jpg',
    alt: 'Marble bar counter serving Watermelon Blossom and classic cocktails at Landmark Dine & Bar',
    caption: 'Watermelon Blossom & Signature Bar Counter',
    category: 'Bar & Beverages',
    aspectClass: 'aspect-[4/3] md:col-span-4',
  },
  {
    id: 'gal-indian-curry',
    src: '/src/assets/images/dish_indian_curry_1797347809645.jpg',
    alt: 'Paneer Mazedar curry in hammered brass vessel with butter kulcha and saffron rice',
    caption: 'Paneer Mazedar & Blistered Butter Kulcha',
    category: 'Culinary',
    aspectClass: 'aspect-[4/3] md:col-span-4',
  },
  {
    id: 'gal-private-dining',
    src: '/src/assets/images/gallery_private_dining_1797347809141.jpg',
    alt: 'Group celebration and private dining table setting at Landmark Dine & Bar',
    caption: 'Group Dining & Evening Celebrations',
    category: 'Dining Experience',
    aspectClass: 'aspect-[16/9] md:col-span-12',
  },
];

const GALLERY_FILTERS: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Interior & Seating',
  'Culinary',
  'Bar & Beverages',
  'Dining Experience',
];

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<'All' | GalleryPhoto['category']>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (filter === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === filter);
  }, [filter]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visiblePhotos.length === 0) return prev;
      return (prev - 1 + visiblePhotos.length) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || visiblePhotos.length === 0) return prev;
      return (prev + 1) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, handlePrev, handleNext]);

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="py-24 md:py-32 bg-[#101010] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#C6A66A]/20"
        >
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C6A66A] mb-3">
              Restaurant Gallery
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-medium text-[#F5F0E7] text-balance">
              Inside Landmark at Kohinoor Square
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
            {GALLERY_FILTERS.map((tab) => {
              const selected = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setFilter(tab);
                    setActiveIndex(null);
                  }}
                  className={`min-h-[40px] px-4 py-2 text-xs uppercase tracking-[0.12em] whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#C6A66A] text-[#101010] border-[#C6A66A] font-semibold'
                      : 'bg-[#181716] text-[#F5F0E7]/80 border-white/10 hover:border-[#C6A66A]/45'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Editorial Asymmetric Masonry Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5">
          {visiblePhotos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: Math.min(index * 0.06, 0.3) }}
              className={`group relative overflow-hidden border border-white/10 hover:border-[#C6A66A]/50 bg-[#181716] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A66A] ${
                filter === 'All' ? photo.aspectClass : 'aspect-[4/3] md:col-span-6'
              }`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#101010]/85 via-[#101010]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#C6A66A]">
                    {photo.category}
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#F5F0E7]">
                    {photo.caption}
                  </p>
                </div>
                <span className="w-9 h-9 inline-flex items-center justify-center border border-white/25 text-[#F5F0E7] group-hover:border-[#C6A66A] group-hover:text-[#C6A66A] transition-colors shrink-0">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer with Swipe Support */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="fixed inset-0 z-50 bg-[#101010]/96 backdrop-blur-md flex flex-col justify-between p-4 md:p-8"
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
            const diff = touchStartXRef.current - endX;
            if (Math.abs(diff) > 45) {
              if (diff > 0) handleNext();
              else handlePrev();
            }
            touchStartXRef.current = null;
          }}
        >
          <div className="flex items-center justify-between max-w-6xl w-full mx-auto">
            <div className="text-xs tracking-[0.16em] uppercase text-[#C6A66A] tabular-nums">
              {activeIndex + 1} / {visiblePhotos.length} <span className="mx-2 text-[#A5A5A5]">&middot;</span> {activePhoto.category}
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image viewer"
              className="w-11 h-11 inline-flex items-center justify-center border border-white/20 text-[#F5F0E7] hover:border-[#C6A66A] hover:text-[#C6A66A] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4 min-h-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photograph"
              className="hidden md:inline-flex items-center justify-center w-12 h-12 border border-white/20 bg-[#101010]/70 text-[#F5F0E7] hover:border-[#C6A66A] hover:text-[#C6A66A] mr-4 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="relative max-h-full max-w-full flex items-center justify-center overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto object-contain border border-white/10"
              />
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photograph"
              className="hidden md:inline-flex items-center justify-center w-12 h-12 border border-white/20 bg-[#101010]/70 text-[#F5F0E7] hover:border-[#C6A66A] hover:text-[#C6A66A] ml-4 shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-4">
            <p className="font-serif text-xl md:text-2xl text-[#F5F0E7]">
              {activePhoto.caption}
            </p>
            <div className="flex items-center gap-3 md:hidden">
              <button
                type="button"
                onClick={handlePrev}
                className="min-h-[44px] flex-1 px-4 py-2 border border-white/20 text-xs uppercase tracking-[0.14em] text-[#F5F0E7]"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[44px] flex-1 px-4 py-2 border border-[#C6A66A] text-xs uppercase tracking-[0.14em] text-[#C6A66A]"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
