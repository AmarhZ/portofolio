import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';
import { getContent } from '@/lib/content';
import { withSlugs } from '@/lib/projects';
import { projectPath } from '@/lib/i18n';

// Setiap halaman tercantum untuk kedua bahasa, dengan tautan hreflang ke versi lainnya.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects } = await getContent();
  const now = new Date();
  const pair = (id: string, en: string, priority: number): MetadataRoute.Sitemap =>
    [id, en].map((url) => ({
      url,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority,
      alternates: { languages: { id, en } },
    }));
  return [
    ...pair(siteUrl, `${siteUrl}/en`, 1),
    ...withSlugs(projects).flatMap((p) => pair(`${siteUrl}${projectPath('id', p.slug)}`, `${siteUrl}${projectPath('en', p.slug)}`, 0.7)),
  ];
}
