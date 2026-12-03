import SectionTitle from './SectionTitle';
import { dict, type Lang } from '@/lib/i18n';

export default function ResumeSection({ resumeUrl, lang }: { resumeUrl: string; lang: Lang }) {
  const t = dict[lang];
  return (
    <section id="resume" className="container section">
      <SectionTitle title="resume" hint="// cv.pdf" />
      <div className="resume-card" data-reveal>
        <div className="resume-text">
          <h3>{t.resumeTitle}</h3>
          <p>{t.resumeText}</p>
          {resumeUrl ? (
            <a className="btn btn-clay" href={resumeUrl} target="_blank" rel="noopener noreferrer" download>
              {t.downloadCvPdf}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
              </svg>
            </a>
          ) : (
            <p className="resume-empty">{t.resumeEmpty}</p>
          )}
        </div>
        <div className="resume-doc" aria-hidden="true">
          <i style={{ width: '60%', height: 14, background: 'var(--deep)' }} />
          <i style={{ width: '40%', background: 'var(--olive)' }} />
          <i style={{ width: '100%', marginTop: 12 }} />
          <i style={{ width: '92%' }} />
          <i style={{ width: '96%' }} />
          <i style={{ width: '35%', height: 10, background: 'var(--olive)', marginTop: 14 }} />
          <i style={{ width: '100%' }} />
          <i style={{ width: '88%' }} />
          <i style={{ width: '94%' }} />
        </div>
      </div>
    </section>
  );
}
