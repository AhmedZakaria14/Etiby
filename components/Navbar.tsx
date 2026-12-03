'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import {
  ALL_NAV_ITEMS,
  PRIMARY_NAV_ITEMS,
  SITE_CONFIG,
  getWhatsAppUrl,
} from '@/lib/data/site';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Signature ThemeForest Multi-Color Top Hairline */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-l from-[#6D28D9] via-[#E11D48] to-[#D97706]"
      />

      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[74px] lg:px-8">
        {/* Zone 1: Brand Logo + Single-line Wordmark */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap font-[family-name:var(--font-cairo)] text-lg font-extrabold tracking-tight text-[#0F1021] transition-colors hover:text-[#6D28D9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D28D9] sm:text-xl"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src={SITE_CONFIG.logoPath}
            alt={SITE_CONFIG.logoAlt}
            width={44}
            height={44}
            priority
            referrerPolicy="no-referrer"
            className="h-9 w-9 shrink-0 rounded-xl object-cover shadow-sm ring-1 ring-[#FBBF24]/50 sm:h-11 sm:w-11"
          />
          <span>{SITE_CONFIG.brandShort}</span>
        </Link>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-7 lg:flex"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative shrink-0 whitespace-nowrap py-1 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D28D9]',
                  isActive
                    ? 'text-[#6D28D9]'
                    : 'text-slate-700 hover:text-[#6D28D9]'
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-gradient-to-l from-[#6D28D9] to-[#E11D48] transition-transform duration-200 origin-right',
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-l from-[#6D28D9] to-[#4F46E5] px-5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] lg:inline-flex"
          >
            <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
            <span>اطلب عرض سعر</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-800 transition-colors hover:border-[#6D28D9] hover:text-[#6D28D9] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav
            aria-label="القائمة الجانبية للجوال"
            className="mx-auto flex max-w-7xl flex-col divide-y divide-slate-100 px-4 py-3 sm:px-6"
          >
            {ALL_NAV_ITEMS.map((item) => {
              if (item.href === '/contact') {
                return (
                  <a
                    key={item.href}
                    href={getWhatsAppUrl('السلام عليكم، أرغب في التواصل مع شركة العتيبي للحفلات والمناسبات والافتتاحات.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center justify-between py-2.5 text-base font-semibold text-[#059669] transition-colors"
                  >
                    <span>{item.label}</span>
                    <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                  </a>
                );
              }
              const isActive =
                pathname === item.href ||
                (item.href !== '/' && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex min-h-[44px] items-center justify-between py-2.5 text-base font-semibold transition-colors',
                    isActive ? 'text-[#6D28D9]' : 'text-slate-800'
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-medium text-[#6D28D9]">
                      الصفحة الحالية
                    </span>
                  )}
                </Link>
              );
            })}

            <div className="grid grid-cols-2 gap-3 pt-4 pb-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F6F7FB] px-3 text-sm font-semibold text-slate-900"
              >
                <Phone className="h-4 w-4 text-[#2563EB]" />
                <span className="tabular-nums" dir="ltr">
                  {SITE_CONFIG.phoneDisplay}
                </span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 text-sm font-semibold text-white"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>واتساب مباشر</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
