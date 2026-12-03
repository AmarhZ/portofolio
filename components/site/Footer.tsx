import { dict, type Lang } from '@/lib/i18n';

export default function Footer({ name, text, lang = 'id', top = '#home' }: { name: string; text: string; lang?: Lang; top?: string }) {
  const t = dict[lang];
  const first = name.split(' ')[0].toLowerCase();
  return (
    <footer className="footer">
      <div className="container footer-in">
        <span className="logo logo-light">{first}.</span>
        <span>{text || t.rights(new Date().getFullYear(), name)}</span>
        <a href={top}>{t.toTop}</a>
      </div>
    </footer>
  );
}
