import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpLeft, Check } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { BLOG_POSTS, getBlogPostBySlug } from '@/lib/data/blog';
import { MEDIA_ASSETS } from '@/lib/media';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/data/site';
import {
  absoluteUrl,
  buildBreadcrumbSchema,
  buildPageMetadata,
  getBaseUrl,
} from '@/lib/seo';
import SafeImage from '@/components/SafeImage';
import JsonLd from '@/components/JsonLd';

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: 'المقال غير موجود' };
  }

  return buildPageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    mediaKey: post.mediaKey,
    type: 'article',
    publishedTime: post.isoDate,
    modifiedTime: post.isoDate,
    noTitleTemplate: true,
    keywords: [post.category, post.title, 'مدونة العتيبي للمناسبات'],
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const baseUrl = getBaseUrl();
  const media = MEDIA_ASSETS[post.mediaKey];
  const articleUrl = absoluteUrl(`/blog/${post.slug}`);
  const articleImageUrl = absoluteUrl(media.src);
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${articleUrl}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    headline: post.title,
    description: post.seoDescription,
    articleSection: post.category,
    image: [articleImageUrl],
    datePublished: post.isoDate,
    dateModified: post.isoDate,
    author: {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: SITE_CONFIG.companyName,
      url: baseUrl,
    },
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
    inLanguage: 'ar-SA',
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'المدونة', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      <article className="bg-white">
        <header className="relative overflow-hidden bg-gradient-to-br from-[#0F1021] via-[#1B1438] to-[#0F172A] py-14 text-white sm:py-20">
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="مسار التنقل"
              className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-300"
            >
              <Link href="/" className="hover:text-[#FBBF24]">
                الرئيسية
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog" className="hover:text-[#FBBF24]">
                المدونة
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#FBBF24]">{post.category}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#FBBF24]">
              <span>{post.category}</span>
              <span aria-hidden="true">·</span>
              <span>{post.publishedLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold leading-snug sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {post.excerpt}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-[#0F1021] shadow-xl">
            <SafeImage
              src={media.src}
              alt={media.alt}
              fallbackTitle={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
            />
          </div>

          <div className="mt-10 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl font-extrabold text-[#0F1021] sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para) => (
                  <p
                    key={para}
                    className="text-base leading-loose text-slate-700 sm:text-[17px]"
                  >
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-3 border-t border-slate-100 pt-4">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-base leading-relaxed text-slate-800"
                      >
                        <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#F5F3FF] text-[#6D28D9]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Article CTA */}
          <div className="mt-14 rounded-3xl bg-gradient-to-l from-[#4C1D95] via-[#6D28D9] to-[#BE185D] p-6 text-white shadow-lg sm:p-8">
            <h3 className="text-lg font-extrabold">
              هل تخطط لتنفيذ فعالية أو افتتاح قادم؟
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              فريق {SITE_CONFIG.brandShort} جاهز لمساعدتكم في المعاينة والتجهيز
              التقني والضيافة في جميع مناطق المملكة.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(`السلام عليكم، قرأت مقالكم حول "${post.title}" وأرغب في طلب عرض سعر.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#4C1D95] hover:bg-[#FEF3C7]"
              >
                <FaWhatsapp className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
                <span>اطلب عرض سعر</span>
                <ArrowUpLeft className="h-4 w-4" />
              </a>
              <Link
                href="/blog"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
              >
                <ArrowRight className="h-4 w-4" />
                <span>العودة إلى المدونة</span>
              </Link>
            </div>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="mt-14 border-t border-slate-100 pt-10">
              <h3 className="text-lg font-extrabold text-[#0F1021]">مقالات ذات صلة</h3>
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="rounded-2xl border border-slate-200/80 bg-[#F6F7FB] p-5 transition-colors hover:border-[#6D28D9]/40 hover:bg-white"
                  >
                    <span className="text-xs font-bold text-[#6D28D9]">
                      {rel.category}
                    </span>
                    <h4 className="mt-2 text-base font-bold leading-snug text-[#0F1021]">
                      {rel.title}
                    </h4>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
