import type { Metadata } from 'next';
import { ArrowUpLeft, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import FaqAccordion from '@/components/FaqAccordion';
import JsonLd from '@/components/JsonLd';
import { FAQ_ITEMS } from '@/lib/data/faq';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/data/site';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'الأسئلة الشائعة حول تنظيم الحفلات والفعاليات',
  description:
    'إجابات شاملة حول تنظيم الحفلات والمناسبات، حجز الافتتاحات التجارية، مواصفات شاشات LED وأنظمة الصوت، الضيافة السعودية، ونطاق التغطية في المملكة.',
  path: '/faq',
  mediaKey: 'conferenceVipAuditorium',
  keywords: [
    'أسئلة شائعة تنظيم حفلات الرياض',
    'أسعار تأجير شاشات LED وصوتيات',
    'حجز تجهيزات افتتاح محل الرياض',
  ],
});

export default function FaqPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: absoluteUrl('/faq'),
    inLanguage: 'ar-SA',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'الأسئلة الشائعة', path: '/faq' },
  ]);

  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F1021] via-[#1B1438] to-[#0F172A] py-16 text-white sm:py-20">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#FBBF24]">الأسئلة الشائعة</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-snug sm:text-4xl lg:text-5xl">
            كل ما تحتاج معرفته قبل حجز وتجهيز فعاليتك
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            جمعنا أبرز الأسئلة المتعلقة بآلية العمل، مدة الحجز، التجهيزات التقنية،
            وتغطية مدن المملكة العربية السعودية.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion showCategories />

          <div className="mt-14 rounded-3xl bg-gradient-to-l from-[#0F1021] via-[#312E81] to-[#6D28D9] p-6 text-white shadow-xl sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="text-xl font-extrabold sm:text-2xl">
                  لم تجد إجابة لاستفسارك؟
                </h2>
                <p className="mt-2 text-sm text-white/85 sm:text-base">
                  فريق التنسيق متاح للرد على تفاصيل موقعك وتقديم الاستشارة الفنية
                  مباشرة.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-bold text-white ring-1 ring-white/25 hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-[#FBBF24]" />
                  <span className="tabular-nums" dir="ltr">
                    {SITE_CONFIG.phoneDisplay}
                  </span>
                </a>
                <a
                  href={getWhatsAppUrl('السلام عليكم، لدي استفسار حول خدمات تنظيم الفعاليات والمناسبات.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1EBE5D]"
                >
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                  <span>واتساب مباشر</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#0F1021] hover:bg-[#FEF3C7]"
                >
                  <span>طلب عرض سعر</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
