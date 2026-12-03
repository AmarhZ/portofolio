// Font disajikan dari server sendiri (tanpa permintaan ke Google yang menghambat tampilan).
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/space-grotesk/wght.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import './globals.css';
import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { dict, isLang } from '@/lib/i18n';
import { getContent } from '@/lib/content';
import { siteUrl } from '@/lib/site';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F6F0E3',
};

// Dijalankan sebelum halaman digambar:
// 1) menandai bahwa JS aktif (animasi scroll hanya dipakai bila JS jalan; bila gagal siap dalam
//    4 detik, konten dimunculkan apa adanya);
// 2) memasang tema gelap bila dipilih pengunjung (atau mengikuti pengaturan perangkat) agar tidak
//    ada kedipan putih. Halaman /admin selalu terang.
const jsFlag =
  "(function(){var d=document.documentElement;d.classList.add('js');" +
  "try{if(location.pathname.indexOf('/admin')!==0){var t=localStorage.getItem('theme');" +
  "if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';" +
  "if(t==='dark'){d.setAttribute('data-theme','dark');var m=document.querySelectorAll('meta[name=\"theme-color\"]');for(var i=0;i<m.length;i++)m[i].setAttribute('content','#12150A')}}}catch(e){}" +
  "setTimeout(function(){if(!d.classList.contains('rv-ready'))d.classList.add('rv-fail')},4000)})();";

export async function generateMetadata(): Promise<Metadata> {
  const { settings, profile } = await getContent();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: settings.site_title, template: `%s · ${profile.full_name}` },
    description: settings.meta_description,
    applicationName: profile.full_name,
    authors: [{ name: profile.full_name, url: siteUrl }],
    creator: profile.full_name,
    alternates: { canonical: '/', languages: { id: '/', en: '/en', 'x-default': '/' } },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'website',
      url: siteUrl,
      siteName: profile.full_name,
      title: settings.site_title,
      description: settings.meta_description,
      locale: 'id_ID',
      alternateLocale: ['en_US'],
    },
    twitter: {
      card: 'summary_large_image',
      title: settings.site_title,
      description: settings.meta_description,
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Middleware menandai alamat /en dengan header x-lang, sehingga <html lang> sesuai bahasa halaman.
  const v = (await headers()).get('x-lang');
  const lang = isLang(v) ? v : 'id';
  return (
    <html lang={dict[lang].htmlLang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
