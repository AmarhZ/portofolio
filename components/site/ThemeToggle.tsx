'use client';

import { useEffect, useState } from 'react';
import type { Lang } from '@/lib/i18n';
import { dict } from '@/lib/i18n';

const LIGHT = '#F6F0E3';
const DARK = '#12150A';

export default function ThemeToggle({ lang }: { lang: Lang }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.getAttribute('data-theme') === 'dark');
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    const el = document.documentElement;
    if (next) el.setAttribute('data-theme', 'dark');
    else el.removeAttribute('data-theme');
    // Warna bilah browser di ponsel mengikuti tema pilihan.
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      m.setAttribute('content', next ? DARK : LIGHT);
      m.removeAttribute('media');
    });
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      /* penyimpanan diblokir: pilihan berlaku sampai halaman ditutup */
    }
  }

  return (
    <button type="button" className="icon-btn" onClick={toggle} aria-pressed={dark} aria-label={dict[lang].themeToggle}>
      <svg className="ico-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </svg>
      <svg className="ico-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
