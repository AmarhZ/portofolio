import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProjectBySlug } from '@/lib/content';
import { shorten } from '@/lib/projects';
import { siteUrl } from '@/lib/site';
import { dict, homePath, otherLang, projectPath, type Lang } from '@/lib/i18n';
import SmartImage from './SmartImage';
import RichText from './RichText';
import RevealOnScroll from './RevealOnScroll';
import Footer from './Footer';
import LangSwitch from './LangSwitch';
import ThemeToggle from './ThemeToggle';

export async function projectMetadata(slug: string, lang: Lang): Promise<Metadata> {
  const t = dict[lang];
  const { project, content } = await getProjectBySlug(slug, lang);
  if (!project) return { title: t.projectNotFound, robots: { index: false } };
  const description = shorten(project.description || t.projectFallbackDesc(project.category, content.profile.full_name), 160);
  const path = projectPath(lang, project.slug);
  const other = otherLang(lang);
  return {
    title: project.title,
    description,
    alternates: {
      canonical: path,
      languages: { id: projectPath('id', project.slug), en: projectPath('en', project.slug), 'x-default': projectPath('id', project.slug) },
    },
    openGraph: {
      type: 'article',
      url: `${siteUrl}${path}`,
      title: project.title,
      description,
      siteName: content.profile.full_name,
      locale: dict[lang].ogLocale,
      alternateLocale: [dict[other].ogLocale],
      // Gambar pratinjau dibuat otomatis di alamat project berbahasa Indonesia; dipakai bersama.
      images: [{ url: `/projects/${project.slug}/opengraph-image`, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title: project.title, description, images: [`/projects/${project.slug}/twitter-image`] },
  };
}

const tones = ['#30360E', '#787F56', '#4E5532', '#5E6640'];
const glyphs = ['</>', '{ }', '>_', '01'];

export default async function ProjectDetailPage({ slug, lang }: { slug: string; lang: Lang }) {
  const t = dict[lang];
  const { project, prev, next, content } = await getProjectBySlug(slug, lang);
  if (!project) notFound();

  const { profile, settings } = content;
  const idx = content.projects.findIndex((p) => p.id === project.id);
  const hasBody = Boolean(project.details?.trim());
  const meta = [
    project.role ? { k: t.role, v: project.role } : null,
    project.year ? { k: t.year, v: project.year } : null,
    { k: t.category, v: project.category },
  ].filter(Boolean) as { k: string; v: string }[];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    url: `${siteUrl}${projectPath(lang, project.slug)}`,
    inLanguage: lang,
    genre: project.category,
    keywords: project.tech.join(', '),
    author: { '@type': 'Person', name: profile.full_name, url: siteUrl },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <RevealOnScroll />
      <header className="pd-bar">
        <div className="container pd-bar-in">
          <Link href={homePath(lang)} className="logo" aria-label={t.toHome}>
            {profile.full_name.split(' ')[0].toLowerCase()}.
          </Link>
          <div className="pd-bar-right">
            <LangSwitch lang={lang} href={projectPath(otherLang(lang), project.slug)} />
            <ThemeToggle lang={lang} />
            <Link href={`${homePath(lang)}#projects`} className="pd-back">
              <span aria-hidden="true">←</span> {t.allProjects}
            </Link>
          </div>
        </div>
      </header>

      <main id="top" className="pd">
        <article className="container pd-in">
          <div className="pd-head" data-reveal="up">
            <span className="pd-cat">{project.category}</span>
            <h1>{project.title}</h1>
            {project.description && <p className="pd-lead">{project.description}</p>}
            <div className="btn-row">
              {project.demo_url && (
                <a className="btn btn-deep" href={project.demo_url} target="_blank" rel="noopener noreferrer">
                  {t.liveDemo}
                </a>
              )}
              {project.repo_url && (
                <a className="btn btn-line" href={project.repo_url} target="_blank" rel="noopener noreferrer">
                  {t.sourceCode}
                </a>
              )}
            </div>
          </div>

          <div className="pd-cover" data-reveal="up" style={{ background: tones[Math.max(idx, 0) % tones.length] }}>
            {project.image_url ? (
              <SmartImage src={project.image_url} alt={t.imageOf(project.title)} sizes="(max-width: 1264px) 100vw, 1136px" priority />
            ) : (
              <span className="proj-glyph pd-glyph" data-g={glyphs[Math.max(idx, 0) % glyphs.length]} aria-hidden="true" />
            )}
          </div>

          <div className={hasBody ? 'pd-grid' : 'pd-grid pd-grid-solo'}>
            {hasBody && (
              <div className="pd-body" data-reveal="up">
                <RichText text={project.details ?? ''} />
              </div>
            )}
            <aside className="pd-side" data-reveal="up" aria-label={t.projectInfo}>
              <dl>
                {meta.map((m) => (
                  <div key={m.k}>
                    <dt>{m.k}</dt>
                    <dd>{m.v}</dd>
                  </div>
                ))}
              </dl>
              {project.tech.length > 0 && (
                <div>
                  <h2 className="pd-side-title">{t.tech}</h2>
                  <div className="chips chips-sm">
                    {project.tech.map((x) => (
                      <span className="chip" key={x}>
                        {x}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>

          {(prev || next) && (
            <nav className="pd-nav" aria-label={t.moreProjects}>
              {prev ? (
                <Link href={projectPath(lang, prev.slug)} className="pd-nav-item">
                  <small>{t.prev}</small>
                  <span>{prev.title}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link href={projectPath(lang, next.slug)} className="pd-nav-item pd-nav-next">
                  <small>{t.next}</small>
                  <span>{next.title}</span>
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </article>

        <section className="pd-cta band-dots">
          <div className="container pd-cta-in">
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaText}</p>
            <Link className="btn btn-deep" href={`${homePath(lang)}#contact`}>
              {t.ctaBtn}
            </Link>
          </div>
        </section>
      </main>
      <Footer name={profile.full_name} text={settings.footer_text} lang={lang} top="#top" />
    </>
  );
}
