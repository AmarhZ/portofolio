'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { ProjectWithSlug } from '@/lib/projects';
import SectionTitle from './SectionTitle';
import Floaters from './Floaters';
import SmartImage from './SmartImage';
import { dict, projectPath, type Lang } from '@/lib/i18n';

const glyphs = ['</>', '{ }', '>_', '01'];
const tones = ['#30360E', '#787F56', '#4E5532', '#5E6640'];

const ALL = '__all';

export default function ProjectsSection({ items, lang }: { items: ProjectWithSlug[]; lang: Lang }) {
  const t = dict[lang];
  const [filter, setFilter] = useState(ALL);
  const cats = useMemo(() => [ALL, ...Array.from(new Set(items.map((p) => p.category)))], [items]);
  const shown = items.filter((p) => filter === ALL || p.category === filter);

  return (
    <section id="projects" className="proj-wrap">
      <Floaters kind="projects" />
      <div className="container section">
      <div className="section-head">
        <SectionTitle title="projects" hint="// ls ./projects" />
        <div role="group" aria-label={t.filterLabel} className="filters">
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} className={filter === c ? 'filter on' : 'filter'} onClick={() => setFilter(c)}>
              {c === ALL ? t.all : c}
            </button>
          ))}
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="empty">{t.emptyProjects}</p>
      ) : (
        <div className="grid-cards" key={filter}>
          {shown.map((p, i) => (
            <article className="card proj proj-link" key={p.id} style={{ '--i': Math.min(i, 8) } as React.CSSProperties}>
              <div className="proj-thumb" style={{ background: tones[i % tones.length] }}>
                {p.image_url ? (
                  <SmartImage src={p.image_url} alt={p.title} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 380px" />
                ) : (
                  <span className="proj-glyph" data-g={glyphs[i % glyphs.length]} aria-hidden="true" />
                )}
                <span className="proj-cat">{p.category}</span>
              </div>
              <div className="proj-body">
                <h3>
                  <Link href={projectPath(lang, p.slug)} className="proj-title">
                    {p.title}
                  </Link>
                </h3>
                <p>{p.description}</p>
                <div className="chips chips-sm">
                  {p.tech.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="proj-links">
                  <span className="proj-more" aria-hidden="true">
                    {t.viewDetail}
                  </span>
                  {p.demo_url && (
                    <a href={p.demo_url} target="_blank" rel="noopener noreferrer">
                      {t.liveDemo}
                    </a>
                  )}
                  {p.repo_url && (
                    <a href={p.repo_url} target="_blank" rel="noopener noreferrer">
                      {t.source}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      </div>
    </section>
  );
}
