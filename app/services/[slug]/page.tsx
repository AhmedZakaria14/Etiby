import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpLeft, Check, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { SERVICES, getServiceBySlug } from '@/lib/data/services';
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
import QuoteForm from '@/components/QuoteForm';
import JsonLd from '@/components/JsonLd';

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: 'الخدمة غير موجودة' };
  }

  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    mediaKey: service.mediaKey,
    noTitleTemplate: true,
    keywords: [
      service.title,
      service.shortTitle,
      `${service.shortTitle} الرياض`,
      `${service.shortTitle} السعودية`,
      ...service.idealFor.slice(0, 2),
    ],
  });
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const baseUrl = getBaseUrl();
  const media = MEDIA_ASSETS[service.mediaKey];
  const accent = getServiceAccent(service.slug);
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  const serviceUrl = absoluteUrl(`/services/${service.slug}`);
  const serviceImages = Array.from(
    new Set([
      absoluteUrl(media.src),
      ...service.galleryKeys.map((key) => absoluteUrl(MEDIA_ASSETS[key].src)),
    ])
  );

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${serviceUrl}#service`,
    url: serviceUrl,
    name: service.title,
    description: service.seoDescription,
    serviceType: service.categoryLabel,
    image: serviceImages,
    provider: {
      '@id': `${baseUrl}/#organization`,
    },
    areaServed: [
      { '@type': 'City', name: 'الرياض' },
      { '@type': 'City', name: 'جدة' },
      { '@type': 'City', name: 'الدمام' },
      { '@type': 'Country', name: 'المملكة العربية السعودية' },
    ],
    offers: {
      '@type': 'Offer',
      url: serviceUrl,
      priceCurrency: 'SAR',
      availability: 'https://schema.org/InStock',
      areaServed: 'SA',
    },
  };

  const serviceFaqSchema =
    service.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: service.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'خدماتنا', path: '/services' },
    { name: service.title, path: `/services/${service.slug}` },
  ]);

  return (
    <>
      <JsonLd data={serviceSchema} />
      {serviceFaqSchema && <JsonLd data={serviceFaqSchema} />}
      <JsonLd data={breadcrumbSchema} />

      {/* Service Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F1021] via-[#1B1438] to-[#0F172A] py-14 text-white sm:py-20">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="مسار التنقل"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-300"
          >
            <Link href="/" className="hover:text-[#FBBF24]">
              الرئيسية
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-[#FBBF24]">
              خدماتنا
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#FBBF24]">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#FBBF24]">
                  <span className="tabular-nums">{service.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{service.categoryLabel}</span>
                </div>
                <h1 className="mt-3 text-3xl font-extrabold leading-snug sm:text-4xl lg:text-5xl">
                  {service.title}
                </h1>
                <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                  {service.heroDescription}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppUrl(`السلام عليكم، أرغب في طلب عرض سعر لخدمة: ${service.title}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-gradient-to-l from-[#D97706] via-[#E11D48] to-[#6D28D9] px-7 py-3 text-sm font-bold text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                  <span>اطلب عرض سعر لهذه الخدمة</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:border-[#FBBF24]"
                >
                  <Phone className="h-4 w-4 text-[#FBBF24]" />
                  <span className="tabular-nums" dir="ltr">
                    {SITE_CONFIG.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/15 bg-[#191B33] shadow-2xl lg:h-full lg:min-h-[380px]">
                <SafeImage
                  src={media.src}
                  alt={media.alt}
                  fallbackTitle={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={`object-cover ${media.objectPosition ?? 'object-center'}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Field Photography Strip for this Service */}
      <section className="border-b border-slate-200/75 bg-[#F6F7FB] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="text-lg font-extrabold text-[#0F1021] sm:text-xl">
              نماذج حقيقية من تنفيذنا الميداني
            </h2>
            <Link
              href="/portfolio"
              className={`text-xs font-bold ${accent.labelText} hover:text-[#0F1021]`}
            >
              عرض المعرض الكامل
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {service.galleryKeys.map((key) => {
              const asset = MEDIA_ASSETS[key];
              return (
                <figure
                  key={key}
                  className="overflow-hidden rounded-2xl border border-slate-200/75 bg-white shadow-sm"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#0F1021]">
                    <SafeImage
                      src={asset.src}
                      alt={asset.alt}
                      fallbackTitle={asset.caption}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={`object-cover ${asset.objectPosition ?? 'object-center'}`}
                    />
                  </div>
                  <figcaption className="p-4 text-xs font-medium leading-relaxed text-slate-600">
                    {asset.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deliverables & Specifications */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Scope of Work */}
            <div className="lg:col-span-7">
              <p className={`text-sm font-bold ${accent.labelText}`}>
                نطاق العمل والتجهيز
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0F1021] sm:text-3xl">
                ماذا تشمل خدمة {service.shortTitle}؟
              </h2>

              <ul className="mt-6 space-y-4 border-t border-slate-100 pt-6">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-b border-slate-100 pb-4 text-base text-slate-800"
                  >
                    <span
                      className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${accent.iconBg} ${accent.iconText}`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Execution Steps */}
              <h3 className="mt-12 text-xl font-extrabold text-[#0F1021]">
                خطوات التنفيذ الميداني
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {service.processSteps.map((step, i) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-slate-200/75 bg-[#F6F7FB] p-5"
                  >
                    <span
                      className={`text-xs font-extrabold tabular-nums ${accent.labelText}`}
                    >
                      0{i + 1}
                    </span>
                    <h4 className="mt-2 text-base font-bold text-[#0F1021]">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Specs & Ideal Use Cases */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200/75 bg-[#F6F7FB]">
                <div
                  aria-hidden="true"
                  className={`h-1 w-full bg-gradient-to-l ${accent.topBar}`}
                />
                <div className="p-6 sm:p-8">
                  <h3 className="text-lg font-extrabold text-[#0F1021]">
                    المواصفات والضوابط الفنية
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {service.technicalSpecs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${accent.iconText}`}
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/75 bg-white p-6 shadow-sm sm:p-8">
                <h3 className="text-lg font-extrabold text-[#0F1021]">مناسبة لـ:</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  {service.idealFor.map((useCase) => (
                    <li
                      key={useCase}
                      className="border-b border-slate-100 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      {useCase}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200/75 bg-white p-6 shadow-sm sm:p-8">
                <h3 className="text-lg font-extrabold text-[#0F1021]">
                  أسئلة شائعة حول الخدمة
                </h3>
                <div className="mt-4 space-y-4">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0"
                    >
                      <h4 className="text-sm font-bold text-[#0F1021]">
                        {faq.question}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Pre-selected Service Quote Form */}
      <section
        id="service-quote"
        className="bg-[#0F1021] py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-bold text-[#FBBF24]">عرض سعر مخصص</p>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                احصل على عرض سعر لخدمة {service.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                زودنا بموعد الفعالية والمدينة والمساحة التقريبية، وسيتواصل معكم
                فريقنا مباشرة أو عبر الواتساب لتأكيد التفاصيل.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={getWhatsAppUrl(`السلام عليكم، أرغب في الاستفسار وطلب عرض سعر لخدمة: ${service.title}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-white hover:bg-[#1EBE5D]"
                >
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                  <span>استفسار فوري عبر واتساب</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/10 bg-[#171830] p-6 shadow-2xl sm:p-8">
                <QuoteForm defaultService={service.title} variant="dark" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-[#F6F7FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold text-[#0F1021] sm:text-2xl">
              خدمات أخرى ذات صلة
            </h2>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6D28D9] hover:text-[#0F1021]"
            >
              <ArrowRight className="h-4 w-4" />
              <span>كافة الخدمات</span>
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherServices.map((other) => {
              const otherAccent = getServiceAccent(other.slug);
              return (
                <article
                  key={other.slug}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/75 bg-white shadow-sm"
                >
                  <div
                    aria-hidden="true"
                    className={`h-1 w-full bg-gradient-to-l ${otherAccent.topBar}`}
                  />
                  <div className="p-6">
                    <span
                      className={`text-xs font-bold tabular-nums ${otherAccent.labelText}`}
                    >
                      {other.index}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#0F1021]">
                      <Link
                        href={`/services/${other.slug}`}
                        className={otherAccent.linkHover}
                      >
                        {other.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {other.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
