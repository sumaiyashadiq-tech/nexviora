import type { MetadataRoute } from 'next';
import { AG_CATALOG_COURSES } from '@/data/ag-course-catalog';
import { listPublishedCourses } from '@/server/services/catalog';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') ||
  'https://nexviora-wd2s.vercel.app';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/domains`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/courses`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/skills`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/quizzes`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/battle`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${SITE_URL}/login`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/signup`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ];

  const libraryRoutes: MetadataRoute.Sitemap = AG_CATALOG_COURSES.flatMap((course) => [
    {
      url: `${SITE_URL}/courses/library/${course.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/courses/library/${course.slug}/manual`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
  ]);

  let publishedRoutes: MetadataRoute.Sitemap = [];
  try {
    const published = await listPublishedCourses();
    publishedRoutes = published.flatMap((course) => [
      {
        url: `${SITE_URL}/courses/${course.slug}`,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: 0.85,
      },
      {
        url: `${SITE_URL}/courses/${course.slug}/guide`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      },
    ]);
  } catch {
    // Keep sitemap generation resilient if Supabase is temporarily unreachable at build time.
  }

  return [...staticRoutes, ...publishedRoutes, ...libraryRoutes];
}
