'use client';

import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/data/site';

export default function FloatingContact() {
  return (
    <div
      aria-label="أزرار التواصل السريع"
      className="fixed bottom-4 left-4 z-30 flex flex-col items-center gap-3 sm:bottom-6 sm:left-6"
    >
      <a
        href={SITE_CONFIG.phoneHref}
        aria-label={`اتصال مباشر على ${SITE_CONFIG.phoneDisplay}`}
        title={`اتصال مباشر: ${SITE_CONFIG.phoneDisplay}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-white shadow-lg ring-2 ring-white/90 transition-transform duration-150 hover:scale-105 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:h-14 sm:w-14"
      >
        <FaPhoneAlt className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </a>

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل مباشر عبر واتساب"
        title="تواصل معنا عبر واتساب"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white/90 transition-transform duration-150 hover:scale-105 hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:h-14 sm:w-14"
      >
        <FaWhatsapp className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      </a>
    </div>
  );
}
