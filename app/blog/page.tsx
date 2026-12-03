import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpLeft } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/data/blog';
import { MEDIA_ASSETS } from '@/lib/media';
import { SITE_CONFIG } from '@/lib/data/site';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildPageMetadata,
  getBaseUrl,
} from '@/lib/seo';
import SafeImage from '@/components/SafeImage';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = buildPageMetadata({
  title: 'المدونة المعرفية | أدلة تنظيم الفعاليات والافتتاحات',
  description:
    'مقالات وأدلة عملية حول تنظيم الحفلات والمناسبات، افتتاح المحلات والشركات، اختيار شاشات LED وأنظمة الصوت، وبروتوكول الضيافة السعودية.',
  path: '/blog',
  mediaKey: 'grandOpeningCarpet',
  keywords: [
    'مدونة تنظيم الفعاليات السعودية',
    'دليل افتتاح المحلات والشركات',
    'اختيار شاشات LED للمؤتمرات',
    'تجهيز جلسات السدو الشتوية',
  ],
});

const POST_ACCENTS = [
  { text: 'text-[#E11D48]', bar: 'from-[#E11D48] to-[#F43F5E]' },
  { text: 'text-[#2563EB]', bar: 'from-[#2563EB] to-[#0EA5E9]' },
  { text: 'text-[#059669]', bar: 'from-[#059669] to-[#14B8A6]' },
  { text: 'text-[#6D28D9]', bar: 'from-[#6D28D9] to-[#A855F7]' },
];

export default function BlogIndexPage() {
  const baseUrl = getBaseUrl();
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    url: absoluteUrl('/blog'),
    name: `مدونة ${SITE_CONFIG.companyName}`,
    description:
      'أدلة ومقالات متخصصة في تنظيم الحفلات والافتتاحات والمؤتمرات والتجهيزات التقنية في المملكة العربية السعودية.',
    inLanguage: 'ar-SA',
    publisher: { '@id': `${baseUrl}/#organization` },
    blogPost: BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.seoDescription,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: post.isoDate,
      dateModified: post.isoDate,
      image: absoluteUrl(MEDIA_ASSETS[post.mediaKey].src),
    })),
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'المدونة', path: '/blog' },
  ]);

  return (
    <>
      <JsonLd data={blogSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F1021] via-[#1B1438] to-[#0F172A] py-16 text-white sm:py-20">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold text-[#60A5FA]">المدونة</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-snug sm:text-4xl lg:text-5xl">
            أدلة ومقالات متخصصة في صناعة الفعاليات والافتتاحات
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            محتوى تطبيقي يساعد أصحاب الأعمال ومنظمي الفعاليات في المملكة على اتخاذ
            قرارات مدروسة قبل التعاقد والتنفيذ.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F7FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {BLOG_POSTS.map((post, idx) => {
              const media = MEDIA_ASSETS[post.mediaKey];
              const accent = POST_ACCENTS[idx % POST_ACCENTS.length];
              return (
                <article
                  key={post.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/75 bg-white shadow-[0_10px_28px_-16px_rgba(15,16,33,0.12)] transition-transform duration-200 hover:-translate-y-1"
                >
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-l ${accent.bar}`}
                  />
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F1021]">
                    <SafeImage
                      src={media.src}
                      alt={media.alt}
                      fallbackTitle={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
                      <span className={accent.text}>{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h2 className="mt-3 text-xl font-extrabold leading-snug text-[#0F1021] sm:text-2xl">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="transition-colors hover:text-[#6D28D9]"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto pt-6">
                      <Link
                        href={`/blog/${post.slug}`}
                        className={`inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold ${accent.text} hover:text-[#0F1021]`}
                      >
                        <span>قراءة المقال كاملاً</span>
                        <ArrowUpLeft className="h-4 w-4" />
                      </Link>
                    </div>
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
