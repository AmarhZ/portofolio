import type { Profile } from '@/lib/types';
import SectionTitle from './SectionTitle';
import Floaters from './Floaters';
import ContactForm from './ContactForm';
import CopyEmail from './CopyEmail';
import { dict, type Lang } from '@/lib/i18n';
import { waLink } from '@/lib/contact';

function Row({ icon, label, href }: { icon: React.ReactNode; label: string; href: string }) {
  return (
    <li>
      <a className="contact-row" href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
        <span className="contact-ico">{icon}</span>
        {label}
      </a>
    </li>
  );
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

export default function ContactSection({ profile, lang }: { profile: Profile; lang: Lang }) {
  const t = dict[lang];
  const wa = waLink(profile.whatsapp, t.waText(profile.full_name.split(' ')[0]));
  const clean = (u: string) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const link = (u: string) => (u.startsWith('http') ? u : `https://${u}`);
  return (
    <section id="contact" className="band band-dots">
      <Floaters kind="contact" />
      <div className="container section contact-grid">
        <div className="contact-info">
          <SectionTitle title="contact" hint="// say hello()" />
          <p className="contact-lead" data-reveal>{t.contactLead}</p>
          {(wa || profile.email) && (
            <div className="btn-row contact-actions" data-reveal>
              {wa && (
                <a className="btn btn-deep" href={wa} target="_blank" rel="noopener noreferrer">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" />
                    <path d="M9 8.5c.2 2.6 2.9 5.3 5.5 5.5l1.5-1.4-2-1.2-.9.7c-.8-.3-1.8-1.3-2.1-2.1l.7-.9-1.2-2z" />
                  </svg>
                  {t.chatWhatsapp}
                </a>
              )}
              {profile.email && <CopyEmail email={profile.email} lang={lang} />}
            </div>
          )}
          <ul className="contact-list" data-stagger>
            {profile.email && (
              <Row
                href={`mailto:${profile.email}`}
                label={profile.email}
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                }
              />
            )}
            {profile.linkedin && (
              <Row href={link(profile.linkedin)} label={clean(profile.linkedin)} icon={<b className="ico-text">in</b>} />
            )}
            {profile.github && (
              <Row
                href={link(profile.github)}
                label={clean(profile.github)}
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} aria-hidden="true">
                    <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />
                  </svg>
                }
              />
            )}
            {profile.instagram && (
              <Row
                href={link(profile.instagram)}
                label={clean(profile.instagram)}
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" {...stroke} aria-hidden="true">
                    <rect x="4" y="4" width="16" height="16" rx="5" />
                    <circle cx="12" cy="12" r="3.5" />
                  </svg>
                }
              />
            )}
          </ul>
          <div className="orn-plane" aria-hidden="true">
            <svg viewBox="0 0 240 90" width="240" height="90" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path className="plane-trail" d="M4 80c40 6 70-40 110-34s50-26 84-34" strokeDasharray="3 8" />
              <g className="plane anim"><path d="M206 8l28 6-20 14-4 14-6-10-12-4z" /><path d="M234 14l-26 18" /></g>
            </svg>
          </div>
        </div>
        <ContactForm lang={lang} />
      </div>
    </section>
  );
}
