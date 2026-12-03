'use client';

import { usePathname } from 'next/navigation';
import { dict, homePath } from '@/lib/i18n';

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const lang = usePathname()?.startsWith('/en') ? 'en' : 'id';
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
          <span className="tk">$</span> npm run page
        </p>
        <p>{t.errCmd}</p>
        <p>
          <span className="tk">$</span>
          <span className="cursor cursor-light" />
        </p>
      </div>
      <h1>{t.errTitle}</h1>
      <p className="nf-text">{t.errText}</p>
      <div className="btn-row" style={{ justifyContent: 'center' }}>
        <button type="button" className="btn btn-deep" onClick={reset}>
          {t.retry}
        </button>
        <a className="btn btn-line" href={homePath(lang)}>
          {t.toHome}
        </a>
      </div>
    </main>
  );
}
