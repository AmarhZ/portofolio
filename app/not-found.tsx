import Link from 'next/link';
import { headers } from 'next/headers';
import type { Metadata } from 'next';
import { dict, homePath, isLang } from '@/lib/i18n';

async function currentLang() {
  const v = (await headers()).get('x-lang');
  return isLang(v) ? v : 'id';
}

export async function generateMetadata(): Promise<Metadata> {
  return { title: dict[await currentLang()].nfTitle };
}

export default async function NotFound() {
  const lang = await currentLang();
  const t = dict[lang];
  return (
    <main className="nf">
      <div className="nf-term" aria-hidden="true">
        <div className="term-dots">
          <span />
          <span />
          <span />
        </div>
        <p>
          <span className="tk">$</span> cd /{lang === 'en' ? 'this-page' : 'halaman-ini'}
        </p>
        <p>{t.nfCmd}</p>
        <p>
          <span className="tk">$</span>
          <span className="cursor cursor-light" />
        </p>
      </div>
      <h1>{t.nfTitle}</h1>
      <p className="nf-text">{t.nfText}</p>
      <Link className="btn btn-deep" href={homePath(lang)}>
        {t.nfHome}
      </Link>
    </main>
  );
}
