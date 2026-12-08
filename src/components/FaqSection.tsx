import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ACADEMY_BRAND, FAQ_CATEGORIES, FAQ_ITEMS } from '../utils/academyData';
import { filterFaqItems, toggleFaqItem } from '../utils/registrationValidation';

export function FaqSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleItems = filterFaqItems(FAQ_ITEMS, selectedCategory);
  const filterOptions = ['All', ...FAQ_CATEGORIES];

  function handleSelectCategory(category: string) {
    setSelectedCategory(category);
    const matching = filterFaqItems(FAQ_ITEMS, category);
    if (matching.length > 0 && !matching.some((item) => item.id === openId)) {
      setOpenId(matching[0].id);
    }
  }

  return (
    <section
      id="faq"
      className="bg-[#FFFFFF] text-[#15131C] py-20 sm:py-28 lg:py-32 scroll-mt-4 border-t border-[#15131C]/8"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#5B2FA6] mb-3">
              Frequently Asked Questions
            </p>
            <h2 className="font-display font-extrabold uppercase tracking-[-0.015em] leading-[0.94] text-[clamp(2.4rem,4.5vw,3.9rem)] text-[#15131C] text-balance mb-5">
              Everything parents ask before stepping on court.
            </h2>
            <p className="text-base text-[#15131C]/75 leading-relaxed max-w-md mb-6">
              From coaching ratios and bleacher viewing at Jungle Courts to our $125 registration, sibling discounts, and Play It Forward-Durham Outlook impact—here are clear answers for Durham families.
            </p>

            {/* Category Filter Selector */}
            <div
              role="tablist"
              aria-label="FAQ topic categories"
              className="flex flex-wrap gap-2"
            >
              {filterOptions.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectCategory(category)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold tracking-tight transition-colors duration-150 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#5B2FA6] ${
                      active
                        ? 'bg-[#5B2FA6] text-[#FFFFFF] shadow-xs'
                        : 'bg-[#F7F5F0] text-[#15131C]/75 border border-[#15131C]/12 hover:border-[#5B2FA6]/35 hover:text-[#15131C]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 pt-5 border-t border-[#15131C]/12 text-xs text-[#15131C]/68 space-y-1">
              <p>
                Questions or e-Transfers:{' '}
                <a
                  href={`mailto:${ACADEMY_BRAND.email}`}
                  className="font-semibold text-[#5B2FA6] hover:underline"
                >
                  {ACADEMY_BRAND.email}
                </a>
              </p>
              <p>
                Phone:{' '}
                <a
                  href={`tel:${ACADEMY_BRAND.phone.replace(/[^+\d]/g, '')}`}
                  className="font-semibold text-[#15131C] hover:text-[#5B2FA6]"
                >
                  {ACADEMY_BRAND.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Right Animated Accordion */}
          <div className="lg:col-span-7 border-t border-[#15131C]/14">
            {visibleItems.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div key={item.id} className="border-b border-[#15131C]/14">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId((curr) => toggleFaqItem(curr, item.id))}
                    className="w-full py-5 sm:py-6 flex items-start justify-between gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#5B2FA6]"
                  >
                    <div>
                      <span className="block text-xs font-semibold text-[#5B2FA6] mb-1.5">
                        {item.category}
                      </span>
                      <span className="font-display text-2xl sm:text-[1.65rem] font-bold uppercase tracking-tight leading-snug text-[#15131C] group-hover:text-[#5B2FA6] transition-colors">
                        {item.question}
                      </span>
                    </div>

                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 mt-2 shrink-0 text-[#15131C]/70 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#5B2FA6]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pr-6 space-y-3 text-base text-[#15131C]/82 leading-relaxed max-w-[64ch]">
                          <p>{item.answer}</p>

                          {item.bullets && item.bullets.length > 0 && (
                            <ul className="space-y-2 pt-1">
                              {item.bullets.map((bullet) => (
                                <li key={bullet} className="flex items-start gap-2.5 text-sm sm:text-base">
                                  <span
                                    aria-hidden="true"
                                    className="w-2 h-2 rounded-xs bg-[#E5B240] mt-2 shrink-0"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {item.note && (
                            <p className="text-sm text-[#15131C]/65 italic pt-1">
                              {item.note}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
