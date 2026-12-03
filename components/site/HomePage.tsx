import { getContent } from '@/lib/content';
import { dict, homePath, otherLang, type Lang } from '@/lib/i18n';
import Header from './Header';
import Hero from './Hero';
import TechStrip from './TechStrip';
import About from './About';
import EducationSection from './EducationSection';
import ExperienceSection from './ExperienceSection';
import ProjectsSection from './ProjectsSection';
import CertificatesSection from './CertificatesSection';
import ResumeSection from './ResumeSection';
import ContactSection from './ContactSection';
import Footer from './Footer';
import RevealOnScroll from './RevealOnScroll';
import Splash from './Splash';
import { siteUrl } from '@/lib/site';
import { withSlugs } from '@/lib/projects';

const absolute = (u: string) => (/^https?:\/\//.test(u) ? u : `https://${u}`);

export default async function HomePage({ lang }: { lang: Lang }) {
  const { profile, education, experience, projects, certificates, settings } = await getContent(lang);
  const t = dict[lang];
  // Data terstruktur: membantu mesin pencari mengenali namamu sebagai orang/profesi.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.full_name,
    jobTitle: profile.profession,
    url: lang === 'en' ? `${siteUrl}/en` : siteUrl,
    image: new URL(profile.avatar_url || '/images/profile.png', siteUrl).toString(),
    sameAs: [profile.linkedin, profile.github, profile.instagram].filter(Boolean).map(absolute),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <a className="skip" href="#home">
        {t.skip}
      </a>
      <Splash />
      <RevealOnScroll />
      <Header name={profile.full_name} lang={lang} altHref={homePath(otherLang(lang))} />
      <main>
        <Hero profile={profile} lang={lang} />
        <TechStrip />
        <About
          profile={profile}
          lang={lang}
          stats={[
            { n: projects.length, label: lang === 'en' ? 'projects' : 'project' },
            { n: experience.length, label: lang === 'en' ? 'experience' : 'pengalaman' },
            { n: education.length, label: lang === 'en' ? 'education' : 'pendidikan' },
            { n: certificates.length, label: lang === 'en' ? 'certificates' : 'sertifikat' },
          ]}
        />
        <EducationSection items={education} lang={lang} />
        <ExperienceSection items={experience} lang={lang} />
        <ProjectsSection items={withSlugs(projects)} lang={lang} />
        <CertificatesSection items={certificates} lang={lang} />
        <ResumeSection resumeUrl={profile.resume_url} lang={lang} />
        <ContactSection profile={profile} lang={lang} />
      </main>
      <Footer name={profile.full_name} text={settings.footer_text} lang={lang} />
    </>
  );
}
