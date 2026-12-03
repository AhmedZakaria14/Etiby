import type { MetadataRoute } from 'next';
import { SERVICES } from '@/lib/data/services';
import { BLOG_POSTS } from '@/lib/data/blog';
import { PORTFOLIO_PROJECTS } from '@/lib/data/portfolio';
import { SITE_CONFIG } from '@/lib/data/site';
import { MEDIA_ASSETS } from '@/lib/media';
import { absoluteUrl, getBaseUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const now = new Date('2026-12-01T00:00:00.000Z');

  const portfolioImages = Array.from(
    new Set(
      PORTFOLIO_PROJECTS.map((project) =>
        absoluteUrl(MEDIA_ASSETS[project.mediaKey].src)
      )
    )
  );

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        absoluteUrl(SITE_CONFIG.logoPngPath),
        absoluteUrl(MEDIA_ASSETS.heroRoyalReception.src),
        absoluteUrl(MEDIA_ASSETS.aboutOutdoorMajlis.src),
        absoluteUrl(MEDIA_ASSETS.grandOpeningCarpet.src),
        absoluteUrl(MEDIA_ASSETS.conferenceLedHall.src),
      ],
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.85,
      images: [
        absoluteUrl(MEDIA_ASSETS.aboutOutdoorMajlis.src),
        absoluteUrl(MEDIA_ASSETS.banquetRoyalIndoor.src),
        absoluteUrl(MEDIA_ASSETS.saduPalmNight.src),
        absoluteUrl(MEDIA_ASSETS.conferenceSdaia.src),
      ],
    },
    {
      url: `${baseUrl}/services`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
      images: SERVICES.map((service) =>
        absoluteUrl(MEDIA_ASSETS[service.mediaKey].src)
      ),
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: portfolioImages,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
      images: BLOG_POSTS.map((post) =>
        absoluteUrl(MEDIA_ASSETS[post.mediaKey].src)
      ),
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((service) => {
    const imgs = Array.from(
      new Set([
        absoluteUrl(MEDIA_ASSETS[service.mediaKey].src),
        ...service.galleryKeys.map((key) => absoluteUrl(MEDIA_ASSETS[key].src)),
      ])
    );

    return {
      url: `${baseUrl}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
      images: imgs,
    };
  });

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.isoDate),
    changeFrequency: 'monthly',
    priority: 0.75,
    images: [absoluteUrl(MEDIA_ASSETS[post.mediaKey].src)],
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
