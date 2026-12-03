import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpLeft, Check } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { SERVICES } from '@/lib/data/services';
import { MEDIA_ASSETS } from '@/lib/media';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/data/site';
import { getServiceAccent } from '@/lib/theme-accents';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildPageMetadata,
  getBaseUrl,
} from '@/lib/seo';
import SafeImage from '@/components/SafeImage';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildPageMetadata({
  title: 'خدمات تنظيم الحفلات والمؤتمرات والافتتاحات',
  description:
    'استعرض خدمات شركة العتيبي للحفلات والمناسبات والافتتاحات: تنظيم الحفلات، افتتاح المحلات والشركات، المؤتمرات والمعارض، المسارح، الصوت والإضاءة، شاشات LED، والديكور والضيافة.',
  path: '/services',
  mediaKey: 'stageMarqueeHall',
  keywords: [
    'خدمات تنظيم فعاليات السعودية',
    'تجهيز افتتاحات المحلات الرياض',
    'تأجير شاشات LED وصوتيات وإضاءة',
    'تجهيز خيام أوروبية ومجالس سدو',
  ],
});

export default function ServicesIndexPage() {
  const baseUrl = getBaseUrl();
  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    url: absoluteUrl('/services'),
    name: `خدمات ${SITE_CONFIG.companyName}`,
    inLanguage: 'ar-SA',
    mainEntity: {
      '@type': 'OfferCatalog',
      name: 'منظومة خدمات تنظيم وتجهيز الفعاليات في السعودية',
      itemListElement: SERVICES.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          name: service.title,
          description: service.seoDescription,
          url: absoluteUrl(`/services/${service.slug}`),
          image: absoluteUrl(MEDIA_ASSETS[service.mediaKey].src),
          provider: { '@id': `${baseUrl}/#organization` },
        },
      })),
    },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'خدماتنا', path: '/services' },
  ]);

  return (
    <>
      <JsonLd data={servicesSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F1021] via-[#1B1438] to-[#0F172A] py-16 text-white sm:py-20">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#FBBF24]">خدماتنا</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-snug sm:text-4xl lg:text-5xl">
            منظومة خدمات متكاملة لإنتاج وتجهيز الفعاليات في السعودية
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            سواء كنتم بحاجة إلى إدارة كاملة لفعالية كبرى أو تجهيز تقني محدد من مسارح
            وخيام وشاشات LED وأنظمة صوت وإضاءة، نخصص لكل خدمة فريقاً فنياً وميدانياً
            متكاملاً.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F7FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, index) => {
            const media = MEDIA_ASSETS[service.mediaKey];
            const accent = getServiceAccent(service.slug);
            const isEven = index % 2 === 0;
            return (
              <article
                key={service.slug}
                className="overflow-hidden rounded-3xl border border-slate-200/75 bg-white shadow-[0_12px_34px_-18px_rgba(15,16,33,0.12)]"
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full bg-gradient-to-l ${accent.topBar}`}
                />
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  <div
                    className={
                      isEven
                        ? 'relative aspect-[4/3] bg-[#0F1021] lg:col-span-5 lg:aspect-auto lg:min-h-[340px]'
                        : 'relative aspect-[4/3] bg-[#0F1021] lg:order-2 lg:col-span-5 lg:aspect-auto lg:min-h-[340px]'
                    }
                  >
                    <SafeImage
                      src={media.src}
                      alt={media.alt}
                      fallbackTitle={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className={`object-cover ${media.objectPosition ?? 'object-center'}`}
                    />
                  </div>

                  <div
                    className={
                      isEven
                        ? 'flex flex-col justify-between p-6 sm:p-10 lg:col-span-7'
                        : 'flex flex-col justify-between p-6 sm:p-10 lg:order-1 lg:col-span-7'
                    }
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <span className={`tabular-nums ${accent.labelText}`}>
                          {service.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={accent.labelText}>
                          {service.categoryLabel}
                        </span>
                      </div>

                      <h2 className="mt-3 text-2xl font-extrabold text-[#0F1021] sm:text-3xl">
                        <Link
                          href={`/services/${service.slug}`}
                          className={`transition-colors ${accent.linkHover}`}
                        >
                          {service.title}
                        </Link>
                      </h2>

                      <p className="mt-3 text-base leading-relaxed text-slate-600">
                        {service.heroDescription}
                      </p>

                      <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-5 sm:grid-cols-2">
                        {service.deliverables.slice(0, 4).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-slate-700"
                          >
                            <span
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${accent.iconBg} ${accent.iconText}`}
                            >
                              <Check className="h-3.5 w-3.5" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-l from-[#6D28D9] to-[#4F46E5] px-6 py-2.5 text-sm font-bold text-white transition-transform duration-150 hover:-translate-y-0.5"
                      >
                        <span>عرض صفحة الخدمة والمواصفات</span>
                        <ArrowUpLeft className="h-4 w-4" />
                      </Link>

                      <a
                        href={getWhatsAppUrl(`السلام عليكم، أرغب في طلب عرض سعر لخدمة: ${service.title}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-2.5 text-sm font-bold text-[#059669] hover:bg-[#25D366] hover:text-white"
                      >
                        <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                        <span>اطلب عرض سعر</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
