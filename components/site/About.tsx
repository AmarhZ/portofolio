import type { Profile } from '@/lib/types';
import SectionTitle from './SectionTitle';
import Floaters from './Floaters';
import Stats, { type Stat } from './Stats';
import { dict, type Lang } from '@/lib/i18n';

export default function About({ profile, lang, stats = [] }: { profile: Profile; lang: Lang; stats?: Stat[] }) {
  const t = dict[lang];
  return (
    <section id="about" className="band band-dots">
      <Floaters kind="about" />
      <div className="container section">
        <SectionTitle title="about" hint="// who am i" />
        <div className="about-grid">
          <div className="about-text" data-stagger>
            {profile.bio_title && <p className="about-lead">{profile.bio_title}</p>}
            {profile.bio && <p className="about-body">{profile.bio}</p>}
          </div>
          <div className="about-cards" data-stagger>
            {profile.skills.length > 0 && (
            <div className="panel">
              <h3>{t.skills}</h3>
              <div className="chips">
                {profile.skills.map((s) => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
            )}
            {profile.interests.length > 0 && (
            <div className="panel">
              <h3>{t.interests}</h3>
              <ul className="dot-list">
                {profile.interests.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            )}
          </div>
        </div>
        <Stats items={stats} />
      </div>
    </section>
  );
}
