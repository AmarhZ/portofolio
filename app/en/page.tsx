import type { Metadata } from 'next';
import HomePage from '@/components/site/HomePage';
import { getContent } from '@/lib/content';
import { siteUrl } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  const { settings, profile } = await getContent('en');
  return {
    title: { absolute: settings.site_title },
    description: settings.meta_description,
    alternates: { canonical: '/en', languages: { id: '/', en: '/en', 'x-default': '/' } },
    openGraph: {
      type: 'website',
      url: `${siteUrl}/en`,
      siteName: profile.full_name,
      title: settings.site_title,
      description: settings.meta_description,
      locale: 'en_US',
      alternateLocale: ['id_ID'],
      images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title: settings.site_title, description: settings.meta_description, images: ['/twitter-image'] },
  };
}

export default function Page() {
  return <HomePage lang="en" />;
}
