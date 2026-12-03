import type { Certificate } from '@/lib/types';
import SectionTitle from './SectionTitle';
import Floaters from './Floaters';
import Trophy from './Trophy';
import { dict, type Lang } from '@/lib/i18n';

export default function CertificatesSection({ items, lang }: { items: Certificate[]; lang: Lang }) {
  return (
    <section id="certificates" className="band band-grid">
      <Floaters kind="certificates" />
      <div className="container section">
        <SectionTitle title="certificates" hint="// credentials[]" />
        {items.length === 0 ? (
          <p className="empty">{dict[lang].emptyCertificates}</p>
        ) : (
          <div className="grid-cert" data-stagger>
            {items.map((c) => (
              <article className="card cert" key={c.id}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="9" r="6" />
                  <path d="M8.5 14.5L7 22l5-3 5 3-1.5-7.5" />
                </svg>
                <h3>{c.name}</h3>
                <p className="tl-sub">
                  {c.issuer} · {c.issued_at}
                </p>
                {c.proof_url && (
                  <a className="cert-link" href={c.proof_url} target="_blank" rel="noopener noreferrer">
                    {dict[lang].viewProof}
                  </a>
                )}
              </article>
            ))}
            {items.length <= 4 && <Trophy count={items.length} lang={lang} />}
          </div>
        )}
      </div>
    </section>
  );
}
