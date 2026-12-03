'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS, type FAQItem } from '@/lib/data/faq';
import { cn } from '@/lib/utils';

interface FaqAccordionProps {
  limit?: number;
  showCategories?: boolean;
}

export default function FaqAccordion({
  limit,
  showCategories = true,
}: FaqAccordionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'الكل' | FAQItem['category']
  >('الكل');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const filtered = FAQ_ITEMS.filter((item) =>
    selectedCategory === 'الكل' ? true : item.category === selectedCategory
  );

  const visibleItems = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {showCategories && (
        <div
          role="tablist"
          aria-label="تصنيف الأسئلة الشائعة"
          className="mb-8 flex flex-wrap gap-2 rounded-2xl bg-[#F6F7FB] p-2"
        >
          {FAQ_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150',
                  active
                    ? 'bg-gradient-to-l from-[#6D28D9] to-[#4F46E5] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white hover:text-[#0F1021]'
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-3">
        {visibleItems.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={cn(
                'overflow-hidden rounded-2xl border bg-white transition-colors',
                isOpen
                  ? 'border-[#6D28D9]/35 shadow-sm'
                  : 'border-slate-200/80 hover:border-slate-300'
              )}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-right transition-colors hover:text-[#6D28D9] sm:px-6"
              >
                <span className="text-base font-bold text-[#0F1021] sm:text-lg">
                  {item.question}
                </span>
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors',
                    isOpen
                      ? 'bg-[#6D28D9] text-white'
                      : 'bg-[#F5F3FF] text-[#6D28D9]'
                  )}
                >
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 transition-transform duration-200',
                      isOpen && 'rotate-180'
                    )}
                  />
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-slate-100 px-5 pt-3 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-base">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
