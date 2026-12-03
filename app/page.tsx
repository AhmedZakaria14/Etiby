import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpLeft,
  Phone,
  Check,
  Sparkles,
  Store,
  Presentation,
  Tent,
  Volume2,
  MonitorPlay,
  Coffee,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { MEDIA_ASSETS } from '@/lib/media';
import { SERVICES } from '@/lib/data/services';
import { BLOG_POSTS } from '@/lib/data/blog';
import { FAQ_ITEMS } from '@/lib/data/faq';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/data/site';
import {
  absoluteUrl,
  buildPageMetadata,
  getBaseUrl,
} from '@/lib/seo';
import { getServiceAccent } from '@/lib/theme-accents';
import SafeImage from '@/components/SafeImage';
import JsonLd from '@/components/JsonLd';
import PortfolioGrid from '@/components/PortfolioGrid';
import FaqAccordion from '@/components/FaqAccordion';
import QuoteForm from '@/components/QuoteForm';
import { FadeReveal } from '@/components/MotionPrimitives';

export const metadata: Metadata = buildPageMetadata({
  title: `${SITE_CONFIG.companyName} | تنظيم حفلات ومؤتمرات وافتتاحات في السعودية`,
  description:
    'شركة العتيبي لتنظيم الحفلات والمناسبات، افتتاح المحلات والشركات، المؤتمرات، المسارح والخيام الأوروبية، الصوت والإضاءة، شاشات LED، وجلسات السدو والضيافة السعودية بالرياض والمملكة.',
  path: '/',
  noTitleTemplate: true,
  mediaKey: 'heroRoyalReception',
  keywords: [
    'شركة تنظيم حفلات في الرياض',
    'تنظيم مناسبات وافتتاحات السعودية',
    'تأجير خيام أوروبية وجلسات سدو',
    'شركة تجهيز مؤتمرات ومسارح',
    'تجهيز حفلات عشاء واستقبال رسمي',
  ],
});

const SERVICE_ICONS: Record<string, typeof Sparkles> = {
  'event-management': Sparkles,
  'grand-openings': Store,
  'conferences-exhibitions': Presentation,
  'stage-setup': Tent,
  'sound-lighting': Volume2,
  'led-screens': MonitorPlay,
  'decor-hospitality': Coffee,
};

const HERO_CAPABILITIES = [
  {
    index: '01',
    title: 'حفلات ومناسبات رسمية',
    desc: 'إدارة شاملة للقاعات والقصور والاستقبالات الكبرى.',
    accentText: 'text-[#A78BFA]',
    accentBar: 'bg-[#8B5CF6]',
  },
  {
    index: '02',
    title: 'افتتاح المحلات والشركات',
    desc: 'مراسم قص الشريط، السجاد الملكي، وطاولات الاستقبال.',
    accentText: 'text-[#FB7185]',
    accentBar: 'bg-[#F43F5E]',
  },
  {
    index: '03',
    title: 'المؤتمرات وشاشات LED',
    desc: 'مقاعد VIP، شاشات عالية الدقة، وهندسة صوتية.',
    accentText: 'text-[#60A5FA]',
    accentBar: 'bg-[#3B82F6]',
  },
  {
    index: '04',
    title: 'الديكور والضيافة السعودية',
    desc: 'جلسات السدو، الخيام الأوروبية، وتنسيق الزهور الفاخر.',
    accentText: 'text-[#34D399]',
    accentBar: 'bg-[#10B981]',
  },
];

const EXECUTION_PILLARS = [
  {
    index: '01',
    title: 'معاينة هندسية قبل التسعير',
    description:
      'نعاين موقع الفعالية ونرفع المقاسات الدقيقة للمسرح والخيام والشاشات ونقاط الكهرباء قبل اعتماد الخطة التشغيلية.',
    accentColor: 'text-[#A78BFA]',
    topGradient: 'from-[#8B5CF6] to-[#6366F1]',
  },
  {
    index: '02',
    title: 'تجهيزات متكاملة في موقع واحد',
    description:
      'نوحد المسارح والخيام والصوتيات والإضاءة وشاشات LED والديكور والضيافة تحت إدارة ميدانية واحدة.',
    accentColor: 'text-[#FB7185]',
    topGradient: 'from-[#F43F5E] to-[#EC4899]',
  },
  {
    index: '03',
    title: 'الالتزام بالجدول والبروفة المسبقة',
    description:
      'تكتمل أعمال التركيب والمعايرة الصوتية والضوئية قبل موعد استقبال أول ضيف بهامش زمني آمن.',
    accentColor: 'text-[#34D399]',
    topGradient: 'from-[#10B981] to-[#14B8A6]',
  },
  {
    index: '04',
    title: 'ضيافة سعودية وهوية معاصرة',
    description:
      'نمزج بين أصول الاستقبال السعودي الأصيل وبين خطوط التصميم المعاصر التي تلائم العلامات التجارية والمؤسسات.',
    accentColor: 'text-[#FBBF24]',
    topGradient: 'from-[#F59E0B] to-[#D97706]',
  },
];

const BLOG_ACCENTS = ['text-[#6D28D9]', 'text-[#2563EB]', 'text-[#059669]'];

export default function HomePage() {
  const baseUrl = getBaseUrl();
  const homePageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${baseUrl}/#webpage`,
        url: baseUrl,
        name: `${SITE_CONFIG.companyName} | تنظيم حفلات ومؤتمرات وافتتاحات في السعودية`,
        description: SITE_CONFIG.description,
        inLanguage: 'ar-SA',
        isPartOf: { '@id': `${baseUrl}/#website` },
        about: { '@id': `${baseUrl}/#organization` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: absoluteUrl(MEDIA_ASSETS.heroRoyalReception.src),
        },
      },
      {
        '@type': 'ItemList',
        name: 'خدمات العتيبي للحفلات والمناسبات والافتتاحات',
        itemListElement: SERVICES.map((service, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: service.title,
          url: absoluteUrl(`/services/${service.slug}`),
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.slice(0, 5).map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={homePageSchema} />
      {/* 1. Hero Section — Vibrant ThemeForest Midnight Indigo & Multi-Accent Ambient Glow */}
      <section className="relative overflow-hidden bg-[#0F1021] text-white">
        {/* Subtle Editorial Radial Color Washes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[440px] w-[440px] rounded-full bg-[#6D28D9]/25 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[380px] w-[380px] rounded-full bg-[#E11D48]/18 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/3 h-[280px] w-[280px] -translate-y-1/2 rounded-full bg-[#D97706]/12 blur-[110px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div className="flex flex-col justify-between lg:col-span-6 lg:py-3">
              <div>
                <p className="text-sm font-semibold text-[#FBBF24]">
                  المملكة العربية السعودية · الرياض وجدة والمنطقة الشرقية
                </p>

                <h1 className="mt-4 text-[clamp(2.25rem,4.2vw,3.65rem)] font-extrabold leading-[1.2] tracking-tight text-white">
                  العتيبي لتنظيم{' '}
                  <span className="bg-gradient-to-l from-[#FBBF24] via-[#FB7185] to-[#A78BFA] bg-clip-text text-transparent">
                    الحفلات والمناسبات
                  </span>{' '}
                  والافتتاحات
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  نخطط وننفذ الفعاليات الرسمية، افتتاحات المقار والمتاجر، المؤتمرات،
                  الخيام وجلسات السدو، وأنظمة الصوت والإضاءة وشاشات LED والضيافة
                  السعودية الفاخرة بإشراف ميداني متكامل.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-gradient-to-l from-[#D97706] via-[#E11D48] to-[#6D28D9] px-7 py-3 text-sm font-bold text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                  <span>اطلب عرض سعر</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </a>

                <Link
                  href="/services"
                  className="inline-flex min-h-[50px] items-center rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:border-[#FBBF24] hover:text-[#FBBF24]"
                >
                  استعرض خدماتنا
                </Link>
              </div>
            </div>

            {/* Hero Visual Column — Rounded Showcase Frame */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/15 bg-[#191B33] shadow-2xl lg:h-full lg:min-h-[460px]">
                <SafeImage
                  src={MEDIA_ASSETS.heroRoyalReception.src}
                  alt={MEDIA_ASSETS.heroRoyalReception.alt}
                  fallbackTitle={SITE_CONFIG.companyName}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1021]/85 via-[#0F1021]/15 to-transparent" />
                <div className="absolute right-5 bottom-4 left-5">
                  <p className="text-xs font-medium text-white/90 sm:text-sm">
                    {MEDIA_ASSETS.heroRoyalReception.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Vibrant Capability Strip Below Hero Split */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_CAPABILITIES.map((cap) => (
              <div key={cap.index} className="flex flex-col">
                <div className="flex items-center gap-3">
                  <span
                    className={`h-1.5 w-7 rounded-full ${cap.accentBar}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-xs font-bold tabular-nums ${cap.accentText}`}
                  >
                    {cap.index}
                  </span>
                </div>
                <h2 className="mt-2.5 text-sm font-bold text-white">
                  {cap.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-300/85">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. About & Saudi Execution Standard Split */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeReveal>
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#191B33] shadow-[0_20px_50px_-20px_rgba(109,40,217,0.22)] lg:h-full">
                  <SafeImage
                    src={MEDIA_ASSETS.aboutOutdoorMajlis.src}
                    alt={MEDIA_ASSETS.aboutOutdoorMajlis.alt}
                    fallbackTitle="تجهيز الجلسات والمناسبات الفاخرة"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="text-sm font-bold text-[#E11D48]">من نحن</p>
                <h2 className="mt-2.5 text-2xl font-extrabold leading-snug text-[#0F1021] sm:text-3xl lg:text-4xl">
                  تنفيذ متقن يجمع بين حيوية التصميم وانضباط الإدارة الميدانية
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-600">
                  تعمل شركة العتيبي للحفلات والمناسبات والافتتاحات على تحويل مواقع
                  الفعاليات — سواء كانت قاعات فنادق، مقار شركات، واجهات تجارية، أو
                  ساحات وحدائق خارجية — إلى مساحات استقبال وتنظيم متكاملة الأركان.
                </p>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  نؤمن بأن نجاح أي مناسبة أو افتتاح يقوم على وضوح التفاصيل الهندسية،
                  نقاء الصوت والإضاءة، دقة المواعيد، وحفاوة الاستقبال السعودي دون
                  تعقيد أو تشتيت بين عدة جهات منفذة.
                </p>

                <ul className="mt-7 grid grid-cols-1 gap-3.5 border-t border-slate-100 pt-6 sm:grid-cols-2">
                  {[
                    {
                      text: 'إشراف ميداني مباشر طوال ساعات المناسبة',
                      bg: 'bg-[#F5F3FF] text-[#6D28D9]',
                    },
                    {
                      text: 'معدات صوت وإضاءة وشاشات LED حديثة',
                      bg: 'bg-[#EFF6FF] text-[#2563EB]',
                    },
                    {
                      text: 'تنسيق ديكورات وجلسات مخصص لهوية الجهة',
                      bg: 'bg-[#FFF1F2] text-[#E11D48]',
                    },
                    {
                      text: 'تغطية الرياض ومختلف مناطق المملكة',
                      bg: 'bg-[#ECFDF5] text-[#059669]',
                    },
                  ].map((item) => (
                    <li
                      key={item.text}
                      className="flex items-start gap-2.5 text-sm font-semibold text-slate-800"
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${item.bg}`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Link
                    href="/about"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#0F1021] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#6D28D9]"
                  >
                    <span>تعرف على منهجيتنا</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </FadeReveal>
        </div>
      </section>

      {/* 3. Services Editorial Index — Vibrant ThemeForest Color-Coded Cards with Reveal on Scroll */}
      <section className="bg-[#F6F7FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-slate-200/80 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold text-[#6D28D9]">خدماتنا المتخصصة</p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0F1021] sm:text-3xl lg:text-4xl">
                حلول متكاملة لكل مرحلة من مراحل فعاليتكم
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-bold text-[#6D28D9] underline-offset-4 hover:text-[#E11D48] hover:underline"
            >
              <span>عرض جميع الخدمات</span>
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
          </div>

          {/* Featured Top Asymmetric Pair */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {SERVICES.slice(0, 2).map((service, idx) => {
              const accent = getServiceAccent(service.slug);
              return (
                <FadeReveal
                  key={service.slug}
                  delay={idx * 0.08}
                  className={idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
                >
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_-16px_rgba(15,16,33,0.12)] transition-transform duration-200 hover:-translate-y-1">
                    <div
                      aria-hidden="true"
                      className={`h-1.5 w-full bg-gradient-to-l ${accent.topBar}`}
                    />
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0F1021]">
                      <SafeImage
                        src={MEDIA_ASSETS[service.mediaKey].src}
                        alt={MEDIA_ASSETS[service.mediaKey].alt}
                        fallbackTitle={service.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <span className={`tabular-nums ${accent.labelText}`}>
                          {service.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className={accent.labelText}>
                          {service.categoryLabel}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-xl font-extrabold text-[#0F1021] sm:text-2xl">
                        <Link
                          href={`/services/${service.slug}`}
                          className={`transition-colors ${accent.linkHover}`}
                        >
                          {service.title}
                        </Link>
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {service.summary}
                      </p>
                      <div className="mt-auto pt-6">
                        <Link
                          href={`/services/${service.slug}`}
                          className={`inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold ${accent.labelText} hover:text-[#0F1021]`}
                        >
                          <span>تفاصيل الخدمة</span>
                          <ArrowUpLeft className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </FadeReveal>
              );
            })}
          </div>

          {/* Remaining 5 Services — Color-Coded Modern WordPress Grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(2).map((service, idx) => {
              const accent = getServiceAccent(service.slug);
              const Icon = SERVICE_ICONS[service.slug] ?? Sparkles;
              return (
                <FadeReveal
                  key={service.slug}
                  delay={(idx % 3) * 0.07}
                  className="h-full"
                >
                  <article
                    className={`flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_10px_28px_-18px_rgba(15,16,33,0.12)] transition-all duration-200 hover:-translate-y-1 ${accent.borderHover}`}
                  >
                    <div
                      aria-hidden="true"
                      className={`h-1 w-full bg-gradient-to-l ${accent.topBar}`}
                    />
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-4">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl ${accent.iconBg} ${accent.iconText}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-semibold text-slate-400 tabular-nums">
                          {service.index}
                        </span>
                      </div>

                      <div className="mt-5 text-xs font-semibold text-slate-500">
                        <span className={accent.labelText}>
                          {service.categoryLabel}
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-lg font-extrabold text-[#0F1021]">
                        <Link
                          href={`/services/${service.slug}`}
                          className={`transition-colors ${accent.linkHover}`}
                        >
                          {service.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {service.summary}
                      </p>
                      <div className="mt-auto pt-5">
                        <Link
                          href={`/services/${service.slug}`}
                          className={`inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold ${accent.labelText} hover:text-[#0F1021]`}
                        >
                          <span>استكشف المواصفات</span>
                          <ArrowUpLeft className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </FadeReveal>
              );
            })}

            {/* Vibrant Gradient Custom Package Card */}
            <FadeReveal delay={0.14} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl bg-gradient-to-br from-[#4C1D95] via-[#6D28D9] to-[#BE185D] p-6 text-white shadow-lg">
                <div>
                  <p className="text-xs font-bold text-[#FDE68A]">تجهيز مخصص</p>
                  <h3 className="mt-3 text-xl font-extrabold">
                    هل لديكم متطلبات خاصة لفعالية قادمة؟
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/85">
                    نصمم باقة تشغيلية مخصصة تجمع المسرح والشاشات والصوت والديكور
                    والخيام والضيافة وفق ميزانية وطبيعة موقعكم.
                  </p>
                </div>
                <div className="mt-6">
                  <a
                    href={getWhatsAppUrl('السلام عليكم، أرغب في استشارة وتنسيق باقة تجهيز مخصصة لفعالية قادمة.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#4C1D95] transition-colors hover:bg-[#FEF3C7]"
                  >
                    <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                    <span>طلب استشارة وتنسيق</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </FadeReveal>
          </div>
        </div>
      </section>

      {/* 4. Portfolio Preview Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold text-[#059669]">معرض الأعمال</p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0F1021] sm:text-3xl lg:text-4xl">
                نماذج حقيقية من التجهيز والتنفيذ الميداني
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-bold text-[#059669] underline-offset-4 hover:text-[#0F1021] hover:underline"
            >
              <span>تصفح المعرض الكامل</span>
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
          </div>

          <PortfolioGrid limit={6} showFilters />
        </div>
      </section>

      {/* 5. Execution Standards — Rich Gradient Midnight Showcase */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F1021] via-[#1B1438] to-[#0F172A] py-16 text-white sm:py-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#FBBF24]">معايير العمل</p>
            <h2 className="mt-2 text-2xl font-extrabold leading-snug sm:text-3xl lg:text-4xl">
              منهجية تنفيذ واضحة تمنحكم راحة البال يوم المناسبة
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {EXECUTION_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm"
              >
                <div
                  aria-hidden="true"
                  className={`h-1 w-full bg-gradient-to-l ${pillar.topGradient}`}
                />
                <div className="p-6">
                  <span
                    className={`text-sm font-extrabold tabular-nums ${pillar.accentColor}`}
                  >
                    {pillar.index}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Blog & FAQ Dual Section */}
      <section className="bg-[#F6F7FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Editorial Blog Preview */}
          <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold text-[#2563EB]">المدونة المعرفية</p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0F1021] sm:text-3xl">
                أدلة عملية للتخطيط والتجهيز الاحترافي
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:text-[#0F1021]"
            >
              <span>جميع المقالات</span>
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post, idx) => {
              const media = MEDIA_ASSETS[post.mediaKey];
              const accentClass = BLOG_ACCENTS[idx % BLOG_ACCENTS.length];
              return (
                <article
                  key={post.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_10px_28px_-16px_rgba(15,16,33,0.1)] transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F1021]">
                    <SafeImage
                      src={media.src}
                      alt={media.alt}
                      fallbackTitle={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <span className={accentClass}>{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-extrabold leading-snug text-[#0F1021]">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="transition-colors hover:text-[#6D28D9]"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {post.excerpt}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* FAQ Preview */}
          <div className="mt-20 grid grid-cols-1 gap-10 border-t border-slate-200 pt-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-bold text-[#D97706]">الأسئلة الشائعة</p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0F1021] sm:text-3xl">
                إجابات واضحة حول الحجز والتنفيذ
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                تجدون هنا أبرز الاستفسارات المتكررة حول التجهيزات، المواعيد، ونطاق
                التغطية داخل المملكة.
              </p>
              <div className="mt-6">
                <Link
                  href="/faq"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-[#0F1021] transition-colors hover:border-[#6D28D9] hover:text-[#6D28D9]"
                >
                  <span>عرض كافة الأسئلة</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion limit={5} showCategories={false} />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Lead Capture & Quote Request Section */}
      <section
        id="quote-section"
        className="relative overflow-hidden bg-[#0F1021] py-16 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-[360px] w-[360px] rounded-full bg-[#6D28D9]/20 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-[320px] w-[320px] rounded-full bg-[#059669]/15 blur-[120px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-bold text-[#FBBF24]">طلب عرض سعر</p>
              <h2 className="mt-3 text-2xl font-extrabold leading-snug sm:text-3xl lg:text-4xl">
                ابدأ التخطيط لفعاليتك أو افتتاحك القادم
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                أرسل تفاصيل المناسبة وسيقوم فريق التنسيق بمراجعة المتطلبات والتواصل
                معكم لترتيب المعاينة وتقديم عرض السعر المناسب.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-8">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex min-h-[56px] items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-5 py-3 transition-colors hover:border-[#A78BFA]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6D28D9]/25 text-[#C4B5FD]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold">الاتصال المباشر</span>
                  </div>
                  <span className="font-bold tabular-nums text-[#FBBF24]" dir="ltr">
                    {SITE_CONFIG.phoneDisplay}
                  </span>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[56px] items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-5 py-3 transition-colors hover:border-[#25D366]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#25D366]/20 text-[#25D366]">
                      <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold">محادثة واتساب فورية</span>
                  </div>
                  <span className="text-xs font-medium text-[#25D366]">
                    رد سريع أثناء الدوام
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/10 bg-[#171830] p-6 shadow-2xl sm:p-8">
                <QuoteForm variant="dark" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
