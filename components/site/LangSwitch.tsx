import { dict, otherLang, type Lang } from '@/lib/i18n';

// Sakelar bahasa: bahasa aktif ditebalkan, bahasa lain berupa tautan ke halaman yang setara.
export default function LangSwitch({ lang, href }: { lang: Lang; href: string }) {
  const other = otherLang(lang);
  const activeFirst = lang === 'id';
  const cur = <span className="lang-cur" aria-current="true" lang={lang}>{lang.toUpperCase()}</span>;
  const alt = (
    <a className="lang-alt" href={href} hrefLang={other} lang={other} aria-label={`${other.toUpperCase()}: ${dict[other].langSwitchTo}`} title={dict[other].langSwitchTo}>
      {other.toUpperCase()}
    </a>
  );
  return (
    <div className="lang-switch" role="group" aria-label={dict[lang].langLabel}>
      {activeFirst ? cur : alt}
      {activeFirst ? alt : cur}
    </div>
  );
}
