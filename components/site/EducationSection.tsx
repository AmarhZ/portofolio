import type { Education } from '@/lib/types';
import SectionTitle from './SectionTitle';
import Floaters from './Floaters';
import GitLog from './GitLog';
import { dict, type Lang } from '@/lib/i18n';

export default function EducationSection({ items, lang }: { items: Education[]; lang: Lang }) {
  return (
    <section id="education" className="edu-wrap">
      <Floaters kind="education" />
      <div className="container section">
      <SectionTitle title="education" hint="// git log --school" />
      {items.length === 0 ? (
        <p className="empty">{dict[lang].emptyEducation}</p>
      ) : (
        <div className="edu-grid">
        <div className="timeline" data-stagger>
          {items.map((e, i) => (
            <div className="tl-item" key={e.id}>
              <span className={i === 0 ? 'tl-dot tl-dot-main' : 'tl-dot'} />
              <p className="eyebrow">
                {e.start_year} — {e.end_year}
              </p>
              <h3>{e.institution}</h3>
              {e.major && <p className="tl-sub">{e.major}</p>}
              {e.description && <p className="tl-desc">{e.description}</p>}
            </div>
          ))}
        </div>
        <GitLog items={items} />
        </div>
      )}
      </div>
    </section>
  );
}
