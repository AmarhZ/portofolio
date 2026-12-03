'use client';

import { useEffect, useRef, useState } from 'react';
import { dict, type Lang } from '@/lib/i18n';

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Cadangan untuk browser lama atau halaman non-HTTPS.
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

export default function CopyEmail({ email, lang }: { email: string; lang: Lang }) {
  const t = dict[lang];
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function onClick() {
    setState((await copy(email)) ? 'ok' : 'fail');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 2200);
  }

  return (
    <>
      <button type="button" className={state === 'ok' ? 'btn btn-line copied' : 'btn btn-line'} onClick={onClick}>
        {state === 'ok' ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="9" y="9" width="11" height="11" rx="2" />
            <path d="M5 15V6a2 2 0 0 1 2-2h9" />
          </svg>
        )}
        {state === 'ok' ? t.copied : t.copyEmail}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === 'ok' ? t.copied : state === 'fail' ? t.copyFailed : ''}
      </span>
      {state === 'fail' && <span className="form-error" aria-hidden="true">{t.copyFailed}</span>}
    </>
  );
}
