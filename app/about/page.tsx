import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpLeft, Check } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import SafeImage from '@/components/SafeImage';
import JsonLd from '@/components/JsonLd';
import { MEDIA_ASSETS } from '@/lib/media';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/data/site';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildPageMetadata,
  getBaseUrl,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'من نحن | شركة العتيبي لتنظيم الفعاليات والمناسبات',
  description:
    'تعرف على شركة العتيبي للحفلات والمناسبات والافتتاحات في المملكة العربية السعودية، منهجيتنا الميدانية، ومعاييرنا في التنظيم والتجهيز التقني والضيافة.',
  path: '/about',
  mediaKey: 'aboutOutdoorMajlis',
  keywords: [
    'عن شركة العتيبي للحفلات',
    'منهجية تنظيم الفعاليات السعودية',
    'إدارة مناسبات الشركات والقصور الرياض',
  ],
});

const VALUES = [
  {
    index: '01',
    title: 'مسؤولية تشغيلية موحدة',
    text: 'ندير جميع تفاصيل المسرح والصوت والإضاءة والشاشات والديكور والضيافة عبر فريق تنسيق واحد دون تشتيت العميل بين عدة موردين.',
    bar: 'from-[#6D28D9] to-[#A855F7]',
    numColor: 'text-[#6D28D9]',
  },
  {
    index: '02',
    title: 'جودة التجهيزات وسلامة الموقع',
    text: 'نلتزم بفحص الهياكل المسرحية وتمديدات الطاقة وإخفاء الكوابل وتثبيت الحوامل وفق أعلى معايير السلامة في القاعات والمجمعات.',
    bar: 'from-[#2563EB] to-[#0EA5E9]',
    numColor: 'text-[#2563EB]',
  },
  {
    index: '03',
    title: 'دقة المواعيد والبروفات',
    text: 'نضع جدولاً زمنياً مكتوباً للتركيب والمعايرة الصوتية والبصرية بحيث يكون الموقع جاهزاً تماماً قبل بدء استقبال الضيوف.',
    bar: 'from-[#059669] to-[#14B8A6]',
    numColor: 'text-[#059669]',
  },
  {
    index: '04',
    title: 'ذائقة سعودية معاصرة',
    text: 'نحرص على إبراز الفخامة والضيافة السعودية الأصيلة التي تعكس مكانة المناسبة والجهة المنظمة.',
    bar: 'from-[#D97706] to-[#F43F5E]',
    numColor: 'text-[#D97706]',
  },
];

export default function AboutPage() {
  const baseUrl = getBaseUrl();
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: absoluteUrl('/about'),
    name: `من نحن - ${SITE_CONFIG.companyName}`,
    description: SITE_CONFIG.description,
    inLanguage: 'ar-SA',
    mainEntity: { '@id': `${baseUrl}/#organization` },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'من نحن', path: '/about' },
  ]);

  return (
    <>
      <JsonLd data={aboutSchema} />
      <JsonLd data={breadcrumbSchema} />
      {/* Page Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F1021] via-[#1B1438] to-[#0F172A] py-16 text-white sm:py-20">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#FBBF24]">عن الشركة</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-snug sm:text-4xl lg:text-5xl">
            {SITE_CONFIG.companyName}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            شريك ميداني متكامل لتنظيم الحفلات والمناسبات، افتتاحات المقار التجارية،
            المؤتمرات، وتأمين أحدث تجهيزات الصوت والإضاءة وشاشات LED والضيافة في
            المملكة العربية السعودية.
          </p>
        </div>
      </section>

      {/* Story Split */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#0F1021] shadow-xl lg:h-full">
                <SafeImage
                  src={MEDIA_ASSETS.aboutOutdoorMajlis.src}
                  alt={MEDIA_ASSETS.aboutOutdoorMajlis.alt}
                  fallbackTitle="جلسات الاستقبال والضيافة الفاخرة"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-bold text-[#6D28D9]">رؤيتنا ومنهجيتنا</p>
              <h2 className="mt-2.5 text-2xl font-extrabold leading-snug text-[#0F1021] sm:text-3xl">
                إدارة احترافية تحول المساحات إلى تجارب استقبال لا تُنسى
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                انطلقت أعمالنا انطلاقاً من حاجة السوق السعودي إلى جهة تنفيذية تجمع
                بين التخطيط المنظم للفعاليات وبين الجاهزية التقنية والميدانية
                العالية. سواء كان الحدث افتتاح فرع تجاري جديد، أو مؤتمراً قطاعياً، أو
                حفل عشاء رسمي، نتعامل مع كل مشروع بوصفه واجهة تعبر عن أصحابه.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                يعمل فريقنا من الرياض ويغطي مشاريع التنظيم والتجهيز في مختلف مدن
                المملكة، بدءاً من مرحلة المعاينة ورفع المقاسات، مروراً بالتركيب
                والبروفات الفنية، ووصولاً إلى إدارة يوم الفعالية حتى اللحظة الأخيرة.
              </p>

              <div className="mt-8 border-t border-slate-100 pt-6">
                <h3 className="text-sm font-bold text-[#0F1021]">
                  القطاعات التي نخدمها
                </h3>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    'الشركات والمؤسسات التجارية والبنوك',
                    'المتاجر، المعارض، والمطاعم الفاخرة',
                    'الجهات الحكومية والجمعيات والملتقيات',
                    'المناسبات الخاصة والقصور والاستراحات',
                  ].map((sector) => (
                    <li
                      key={sector}
                      className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#ECFDF5] text-[#059669]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{sector}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Real Work Snapshots */}
          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-slate-100 pt-12 md:grid-cols-3">
            {(
              ['banquetRoyalIndoor', 'saduPalmNight', 'conferenceSdaia'] as const
            ).map((key) => {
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
                      className="object-cover"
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

      {/* Core Values */}
      <section className="bg-[#F6F7FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#E11D48]">مبادئ التنفيذ</p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0F1021] sm:text-3xl">
              كيف نضمن جودة كل فعالية قبل أن تبدأ
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => (
              <div
                key={val.index}
                className="overflow-hidden rounded-2xl border border-slate-200/75 bg-white shadow-sm"
              >
                <div
                  aria-hidden="true"
                  className={`h-1 w-full bg-gradient-to-l ${val.bar}`}
                />
                <div className="p-6">
                  <span
                    className={`text-sm font-extrabold tabular-nums ${val.numColor}`}
                  >
                    {val.index}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#0F1021]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {val.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-l from-[#4C1D95] via-[#6D28D9] to-[#BE185D] p-8 text-white shadow-xl md:flex-row md:items-center sm:p-12">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                تخطط لافتتاح أو مناسبة قادمة؟
              </h2>
              <p className="mt-2 text-base text-white/85">
                تواصل مع فريقنا لتحديد موعد معاينة أو الحصول على عرض سعر مفصل.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#4C1D95] hover:bg-[#FEF3C7]"
              >
                <FaWhatsapp className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
                <span>اطلب عرض سعر</span>
                <ArrowUpLeft className="h-4 w-4" />
              </a>
              <Link
                href="/services"
                className="inline-flex min-h-[48px] items-center rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
              >
                تصفح الخدمات
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
