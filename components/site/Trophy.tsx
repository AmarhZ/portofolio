import type { Lang } from '@/lib/i18n';

// Kartu "achievement unlocked": jumlahnya dari data sertifikat yang sebenarnya.
export default function Trophy({ count, lang }: { count: number; lang: Lang }) {
  return (
    <div className="orn-ach" aria-hidden="true">
      <svg viewBox="0 0 64 64" width="72" height="72" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10h24v14a12 12 0 0 1-24 0V10z" />
        <path d="M20 14h-8v4a8 8 0 0 0 8 8M44 14h8v4a8 8 0 0 1-8 8" />
        <path d="M32 36v10M22 54h20M26 46h12v8H26z" />
      </svg>
      <span className="shine" />
      <p className="orn-ach-k">achievement unlocked</p>
      <p className="orn-ach-v">{lang === 'en' ? `${count} credential${count === 1 ? '' : 's'} earned` : `${count} pencapaian diraih`}</p>
    </div>
  );
}
