import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, Utensils } from 'lucide-react';
import type { MenuDish, MenuFilterCategory } from '../types.ts';

interface MenuSectionProps {
  dishes: MenuDish[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onOpenManager: () => void;
}

const FILTER_CATEGORIES: MenuFilterCategory[] = [
  'All',
  'Starters',
  'Main Course',
  'Indian Cuisine',
  'Chinese Cuisine',
  'Vegetarian',
  'Non-Vegetarian',
  'Desserts',
  'Beverages',
];

const DishImage: React.FC<{ dish: MenuDish }> = ({ dish }) => {
  const [failed, setFailed] = useState(false);

  if (!dish.imageUrl || failed) {
    return null;
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141312] border-b border-white/10">
      <img
        src={dish.imageUrl}
        alt={`${dish.name} — ${dish.cuisine} at Landmark Dine & Bar`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#101010]/55 via-transparent to-transparent"
        aria-hidden="true"
      />
    </div>
  );
};

export const MenuSection: React.FC<MenuSectionProps> = ({
  dishes,
  isLoading,
  error,
  onRetry,
  onOpenManager,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuFilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const availableDishes = useMemo(
    () => dishes.filter((d) => d.available),
    [dishes]
  );

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return availableDishes.filter((dish) => {
      let matchesCategory = true;
      if (activeCategory === 'Starters' || activeCategory === 'Main Course' || activeCategory === 'Desserts' || activeCategory === 'Beverages') {
        matchesCategory = dish.course === activeCategory;
      } else if (activeCategory === 'Indian Cuisine' || activeCategory === 'Chinese Cuisine') {
        matchesCategory = dish.cuisine === activeCategory;
      } else if (activeCategory === 'Vegetarian' || activeCategory === 'Non-Vegetarian') {
        matchesCategory = dish.dietary === activeCategory;
      }

      const matchesSearch =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        dish.cuisine.toLowerCase().includes(q) ||
        dish.course.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [availableDishes, activeCategory, searchQuery]);

  const photographedDishes = useMemo(
    () => filteredDishes.filter((d) => Boolean(d.imageUrl)).slice(0, 6),
    [filteredDishes]
  );

  const ledgerDishes = useMemo(() => {
    const shownIds = new Set(photographedDishes.map((d) => d.id));
    return filteredDishes.filter((d) => !shownIds.has(d.id));
  }, [filteredDishes, photographedDishes]);

  return (
    <section
      id="menu"
      className="py-24 md:py-32 bg-[#141312] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#C6A66A]/20"
        >
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C6A66A] mb-3">
              Signature Menu
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-medium text-[#F5F0E7] text-balance">
              Curated Kitchen &amp; Bar Selections
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#A5A5A5] max-w-2xl">
              Explore verified dishes from our Indian, Oriental, Continental, and Bar kitchens at Kohinoor Square. Verified prices are listed alongside each item; seasonal &amp; in-house selections are confirmed at your table.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenManager}
              className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 border border-[#C6A66A]/35 text-xs uppercase tracking-[0.14em] text-[#F5F0E7] hover:border-[#C6A66A] hover:text-[#C6A66A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C6A66A]" />
              <span>Manage Menu</span>
            </button>
          </div>
        </motion.div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div
            role="tablist"
            aria-label="Menu category filters"
            className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] px-4 py-2 text-xs uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    isActive
                      ? 'bg-[#C6A66A] text-[#101010] border-[#C6A66A] font-semibold'
                      : 'bg-[#181716] text-[#F5F0E7]/80 border-white/10 hover:border-[#C6A66A]/45 hover:text-[#F5F0E7]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#A5A5A5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes or cuisines..."
              aria-label="Search menu dishes"
              className="w-full min-h-[44px] bg-[#181716] border border-white/12 focus:border-[#C6A66A] focus:outline-none pl-10 pr-4 py-2.5 text-sm text-[#F5F0E7] placeholder:text-[#A5A5A5]/70"
            />
          </div>
        </div>

        {/* Loading / Error States */}
        {isLoading ? (
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 bg-[#181716] border border-white/10 animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="mt-12 p-8 border border-[#4A101C] bg-[#181716] text-center">
            <p className="text-sm text-[#F5F0E7]">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 min-h-[44px] px-5 py-2.5 bg-[#C6A66A] text-[#101010] text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
            >
              Retry Loading Menu
            </button>
          </div>
        ) : filteredDishes.length === 0 ? (
          <div className="mt-14 py-16 px-6 border border-white/10 bg-[#181716] text-center">
            <Utensils className="w-8 h-8 text-[#C6A66A]/70 mx-auto mb-4" />
            <p className="font-serif text-2xl text-[#F5F0E7]">
              No dishes match your current filter
            </p>
            <p className="mt-2 text-sm text-[#A5A5A5]">
              Clear your search term or select &ldquo;All&rdquo; to browse our full curated menu.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-6 min-h-[44px] px-5 py-2.5 border border-[#C6A66A] text-xs uppercase tracking-[0.14em] text-[#C6A66A] hover:bg-[#C6A66A] hover:text-[#101010] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-14">
            {/* Photographed Highlights Grid */}
            {photographedDishes.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {photographedDishes.map((dish) => (
                  <article
                    key={dish.id}
                    className="group bg-[#181716] border border-white/10 hover:border-[#C6A66A]/45 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <DishImage dish={dish} />
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-xs text-[#A5A5A5] mb-2">
                          <span>{dish.course}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{dish.cuisine}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span
                            className={
                              dish.dietary === 'Vegetarian'
                                ? 'text-[#C6A66A]'
                                : 'text-[#e5989b]'
                            }
                          >
                            {dish.dietary}
                          </span>
                        </div>

                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-serif text-2xl font-medium text-[#F5F0E7]">
                            {dish.name}
                          </h3>
                          <span className="font-sans text-base font-semibold text-[#C6A66A] tabular-nums whitespace-nowrap shrink-0">
                            {dish.price !== null ? `₹${dish.price}` : 'At Venue'}
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-[#A5A5A5]">
                          {dish.description}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Editorial Ledger List for Remaining Dishes */}
            {ledgerDishes.length > 0 && (
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-6">
                  <h3 className="font-serif text-2xl text-[#F5F0E7]">
                    Additional Kitchen &amp; Bar Selections
                  </h3>
                  <span className="text-xs text-[#A5A5A5] tabular-nums">
                    {ledgerDishes.length} {ledgerDishes.length === 1 ? 'selection' : 'selections'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
                  {ledgerDishes.map((dish) => (
                    <div
                      key={dish.id}
                      className="py-5 border-b border-white/10 flex flex-col justify-between gap-2"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-serif text-xl font-medium text-[#F5F0E7]">
                          {dish.name}
                        </h4>
                        <span className="text-sm font-semibold text-[#C6A66A] tabular-nums whitespace-nowrap shrink-0">
                          {dish.price !== null ? `₹${dish.price}` : 'Price at venue'}
                        </span>
                      </div>
                      <p className="text-sm text-[#A5A5A5] leading-relaxed">
                        {dish.description}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-[#A5A5A5]/80 pt-1">
                        <span>{dish.course}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{dish.cuisine}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span
                          className={
                            dish.dietary === 'Vegetarian'
                              ? 'text-[#C6A66A]'
                              : 'text-[#e5989b]'
                          }
                        >
                          {dish.dietary}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
