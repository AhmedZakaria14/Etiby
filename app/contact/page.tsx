import type { Metadata } from 'next';
import { Phone, MapPin, Clock } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import QuoteForm from '@/components/QuoteForm';
import JsonLd from '@/components/JsonLd';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/data/site';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildPageMetadata,
  getBaseUrl,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'تواصل معنا | طلب عرض سعر لتنظيم فعالية أو افتتاح',
  description:
    'اطلب عرض سعر لتنظيم حفلك أو افتتاحك أو مؤتمرك في المملكة العربية السعودية، أو تواصل مباشرة عبر الهاتف 0557399443 والواتساب.',
  path: '/contact',
  mediaKey: 'grandOpeningStorefront',
  keywords: [
    'رقم شركة تنظيم حفلات الرياض',
    'طلب عرض سعر تنظيم فعالية',
    'واتساب العتيبي للحفلات والمناسبات 0557399443',
  ],
});

export default function ContactPage() {
  const baseUrl = getBaseUrl();
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    url: absoluteUrl('/contact'),
    name: `تواصل معنا - ${SITE_CONFIG.companyName}`,
    description:
      'طلب عرض سعر أو معاينة ميدانية لتنظيم الحفلات والمناسبات والافتتاحات والمؤتمرات في السعودية.',
    inLanguage: 'ar-SA',
    mainEntity: { '@id': `${baseUrl}/#organization` },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'تواصل معنا', path: '/contact' },
  ]);

  return (
    <>
      <JsonLd data={contactSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F1021] via-[#1B1438] to-[#0F172A] py-16 text-white sm:py-20">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#FB7185]">تواصل معنا</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-snug sm:text-4xl lg:text-5xl">
            اطلب عرض سعر أو نسق معاينة لموقع فعاليتك
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            فريقنا جاهز لاستقبال استفساراتكم على مدار الأسبوع وتقديم مقترحات
            التجهيز والتسعير التفصيلي وفق احتياجات مناسبتكم.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F7FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Direct Channels */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-slate-200/75 bg-white shadow-sm">
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full bg-gradient-to-l from-[#6D28D9] via-[#E11D48] to-[#F59E0B]"
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-xl font-extrabold text-[#0F1021]">
                    قنوات التواصل المباشر
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    للحجوزات العاجلة أو ترتيب زيارة معاينة ميدانية، يمكنك الاتصال
                    مباشرة أو مراسلتنا عبر واتساب.
                  </p>

                  <div className="mt-6 space-y-4 border-t border-slate-100 pt-6">
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="flex min-h-[60px] items-center justify-between rounded-2xl border border-slate-200 bg-[#F6F7FB] px-4 py-3 transition-colors hover:border-[#6D28D9]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5F3FF] text-[#6D28D9]">
                          <Phone className="h-5 w-5" />
                        </span>
                        <div>
                          <span className="block text-xs text-slate-500">
                            اتصال مباشر
                          </span>
                          <span
                            className="text-base font-extrabold tabular-nums text-[#0F1021]"
                            dir="ltr"
                          >
                            {SITE_CONFIG.phoneDisplay}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#6D28D9]">
                        اتصل الآن
                      </span>
                    </a>

                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[60px] items-center justify-between rounded-2xl bg-[#25D366] px-4 py-3 text-white transition-colors hover:bg-[#1EBE5D]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
                          <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="block text-xs text-white/90">
                            واتساب الرسمي
                          </span>
                          <span className="text-base font-extrabold tabular-nums" dir="ltr">
                            +966 55 739 9443
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-white">
                        ابدأ المحادثة
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200/75 bg-white p-6 shadow-sm sm:p-8">
                <h3 className="text-lg font-extrabold text-[#0F1021]">
                  نطاق التغطية وساعات العمل
                </h3>
                <ul className="mt-4 space-y-4 text-sm text-[#0F1021]">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFFBEB] text-[#D97706]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block font-bold">المناطق المخدومة</span>
                      <span className="text-slate-600">
                        {SITE_CONFIG.coverageAreas.join(' · ')}
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block font-bold">ساعات العمل</span>
                      <span className="text-slate-600">
                        {SITE_CONFIG.workingHours}
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            </aside>

            {/* Quote Request Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200/75 bg-white p-6 shadow-sm sm:p-10">
                <h2 className="text-2xl font-extrabold text-[#0F1021]">
                  نموذج طلب عرض سعر
                </h2>
                <p className="mt-2 mb-6 text-sm text-slate-600">
                  أكمل الحقول التالية لتوثيق طلبك وإرسال نسخة سريعة عبر الواتساب عند
                  الرغبة.
                </p>
                <QuoteForm variant="light" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
