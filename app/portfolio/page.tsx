import type { Metadata } from 'next';
import { ArrowUpLeft } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import PortfolioGrid from '@/components/PortfolioGrid';
import JsonLd from '@/components/JsonLd';
import { PORTFOLIO_PROJECTS } from '@/lib/data/portfolio';
import { MEDIA_ASSETS } from '@/lib/media';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/data/site';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildPageMetadata,
  getBaseUrl,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'معرض الأعمال والمشاريع الميدانية',
  description:
    'استعرض نماذج التجهيز والتنفيذ الميداني لدى شركة العتيبي للحفلات والمناسبات والافتتاحات: قاعات الاحتفال، مراسم الافتتاح، المؤتمرات، شاشات LED، والخيام والضيافة السعودية.',
  path: '/portfolio',
  mediaKey: 'banquetRoyalIndoor',
  keywords: [
    'صور تجهيز حفلات الرياض',
    'معرض أعمال تنظيم فعاليات السعودية',
    'تجهيز خيام أوروبية وجلسات سدو صور',
    'صور افتتاح محلات وشركات',
  ],
});

export default function PortfolioPage() {
  const baseUrl = getBaseUrl();
  const portfolioSchema = {
    '@context': 'https://schema.org',
    '@type': ['CollectionPage', 'ImageGallery'],
    url: absoluteUrl('/portfolio'),
    name: `معرض أعمال ${SITE_CONFIG.companyName}`,
    description:
      'نماذج حقيقية من تجهيز وتنفيذ الحفلات والمناسبات والافتتاحات والمؤتمرات والخيام وجلسات السدو في السعودية.',
    inLanguage: 'ar-SA',
    publisher: { '@id': `${baseUrl}/#organization` },
    associatedMedia: PORTFOLIO_PROJECTS.map((project) => {
      const asset = MEDIA_ASSETS[project.mediaKey];
      return {
        '@type': 'ImageObject',
        name: project.title,
        caption: asset.caption,
        description: project.summary,
        contentUrl: absoluteUrl(asset.src),
        representativeOfPage: project.id === 'royal-formal-reception',
      };
    }),
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'معرض الأعمال', path: '/portfolio' },
  ]);

  return (
    <>
      <JsonLd data={portfolioSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F1021] via-[#1B1438] to-[#0F172A] py-16 text-white sm:py-20">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#34D399]">معرض الأعمال</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-snug sm:text-4xl lg:text-5xl">
            نماذج مختارة من تجهيز القاعات والافتتاحات والمؤتمرات
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            تستعرض هذه المجموعة مستوى التشطيب البصري والتقني في تجهيز المسارح،
            المداخل التجارية، الخيام الأوروبية، جلسات السدو، والفعاليات المسائية
            المفتوحة.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioGrid showFilters />
        </div>
      </section>

      <section className="bg-[#F6F7FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-l from-[#0F1021] via-[#312E81] to-[#6D28D9] p-8 text-white shadow-xl md:flex-row md:items-center sm:p-12">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                تريد تجهيزاً مماثلاً لفعاليتك القادمة؟
              </h2>
              <p className="mt-2 text-sm text-white/85 sm:text-base">
                شاركنا تفاصيل الموقع والمدينة لنقدم لك مقترح التجهيز وعرض السعر
                المناسب.
              </p>
            </div>
            <a
              href={getWhatsAppUrl('السلام عليكم، شاهدت معرض أعمالكم وأرغب في طلب عرض سعر لتجهيز فعالية مماثلة.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#0F1021] hover:bg-[#FEF3C7]"
            >
              <FaWhatsapp className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
              <span>اطلب عرض سعر</span>
              <ArrowUpLeft className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
