import { dict, type Lang } from '@/lib/i18n';

export default function Footer({ name, text, lang = 'id', top = '#home' }: { name: string; text: string; lang?: Lang; top?: string }) {
  const t = dict[lang];
  const first = name.split(' ')[0].toLowerCase();
  return (
    <footer className="footer">
      <div className="mega" aria-hidden="true">
        <div className="mega-track anim">
          {[0, 1].map((k) => (
            <span key={k}>
              {lang === 'en' ? "let's build something great" : 'mari bangun sesuatu yang keren'} <i>✦</i> {lang === 'en' ? 'open for ideas' : 'terbuka untuk ide'} <i>✦</i>{' '}
            </span>
          ))}
        </div>
      </div>
      <div className="container footer-in">
        <span className="logo logo-light">{first}.</span>
        <span>{text || t.rights(new Date().getFullYear(), name)}</span>
        <a href={top}>{t.toTop}</a>
      </div>
    </footer>
  );
}
