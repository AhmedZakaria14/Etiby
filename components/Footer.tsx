import Link from 'next/link';
import Image from 'next/image';
import { Phone, MapPin, Clock, ArrowUpLeft } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { ALL_NAV_ITEMS, SITE_CONFIG, getWhatsAppUrl } from '@/lib/data/site';
import { SERVICES } from '@/lib/data/services';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0B0C1A] text-white">
      {/* Multi-color Top Accent Bar */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-l from-[#6D28D9] via-[#E11D48] via-60% to-[#F59E0B]"
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 font-[family-name:var(--font-cairo)] text-xl font-extrabold tracking-tight text-white sm:text-2xl"
            >
              <Image
                src={SITE_CONFIG.logoPath}
                alt={SITE_CONFIG.logoAlt}
                width={52}
                height={52}
                referrerPolicy="no-referrer"
                className="h-12 w-12 shrink-0 rounded-2xl object-cover shadow-md ring-1 ring-[#FBBF24]/50"
              />
              <span>{SITE_CONFIG.companyName}</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-l from-[#D97706] to-[#F59E0B] px-5 py-2.5 text-sm font-bold text-[#0F1021] transition-transform duration-150 hover:-translate-y-0.5"
              >
                <span>اطلب عرض سعر</span>
                <ArrowUpLeft className="h-4 w-4" />
              </a>
              <a
                href={getWhatsAppUrl('السلام عليكم، أرغب في التواصل معكم للاستفسار عن خدماتكم.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>تواصل عبر واتساب</span>
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold text-[#F59E0B]">صفحات الموقع</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {ALL_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  {item.href === '/contact' ? (
                    <a
                      href={getWhatsAppUrl('السلام عليكم، أرغب في التواصل مع شركة العتيبي للحفلات والمناسبات والافتتاحات.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#25D366]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Dedicated Service Pages */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold text-[#F43F5E]">الخدمات المتخصصة</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Details */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold text-[#34D399]">بيانات التواصل</h2>
            <ul className="mt-4 space-y-4 text-sm text-slate-200">
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#6D28D9]/20 text-[#A78BFA]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-xs text-slate-400">الهاتف المباشر</span>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    dir="ltr"
                    className="font-bold tabular-nums text-white hover:text-[#A78BFA]"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#25D366]/20 text-[#25D366]">
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs text-slate-400">واتساب المبيعات والتنسيق</span>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="font-semibold tabular-nums text-white hover:text-[#25D366]"
                  >
                    +966 55 739 9443
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D97706]/20 text-[#FBBF24]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-xs text-slate-400">نطاق الخدمة</span>
                  <span>{SITE_CONFIG.location} — وكافة مناطق المملكة</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/20 text-[#60A5FA]">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-xs text-slate-400">ساعات العمل</span>
                  <span>{SITE_CONFIG.workingHours}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SITE_CONFIG.companyName}. جميع الحقوق محفوظة.
          </p>
          <p>
            تم تصميم الموقع بواسطة{' '}
            <a
              href="https://nasharhub.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#FBBF24] underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              NasharHub
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
