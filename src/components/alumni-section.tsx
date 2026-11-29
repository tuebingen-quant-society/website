import { localePath, type Locale } from "@/i18n";
import { alumniCopy, machineLearningAlumniProfiles, quantAlumniProfiles, type AlumniProfile } from "@/i18n/alumni-content";
import { articlePath } from "@/lib/articles";

export function AlumniSection({ locale }: { locale: Locale }) {
  const copy = alumniCopy[locale];

  return (
    <section className="section" id="alumni" aria-labelledby="alumni-headline">
      <div className="section__inner reveal">
        <h2 className="section-headline" id="alumni-headline">{copy.title}</h2>
        <div className="directory-group">
          <h3 className="directory-group__title">{copy.quantTitle}</h3>
          <p className="directory-note">{copy.quantIntro}</p>
          <AlumniProfileList locale={locale} profiles={quantAlumniProfiles} />
          <p className="directory-bottom">
            <a className="link link--arrow" href={localePath(locale, articlePath(copy.articleSlug))}>
              <span className="link__label">{copy.article}</span>
              <span className="arrow" aria-hidden="true">→</span>
            </a>
          </p>
        </div>
        <div className="directory-group">
          <h3 className="directory-group__title" id="alumni-machine-learning">{copy.machineLearningTitle}</h3>
          <AlumniProfileList locale={locale} profiles={machineLearningAlumniProfiles} />
        </div>
      </div>
    </section>
  );
}

function AlumniProfileList({ locale, profiles }: { locale: Locale; profiles: AlumniProfile[] }) {
  return (
    <ul className="directory-grid directory-grid--fields" role="list">
      {profiles.map((profile) => (
        <li className="directory-card card" key={profile.name}>
          <h4 className="directory-card__title">{profile.name}</h4>
          <p className="directory-card__meta">{profile.role[locale]}</p>
          <p className="directory-card__text">{profile.background[locale]}</p>
          <ul className="alumni-sources" role="list">
            {profile.sources.map(({ label, href }) => {
              const sourceLabel = typeof label === "string" ? label : label[locale];
              return (
                <li key={href}>
                  <a className="link" href={href} aria-label={`${profile.name} · ${sourceLabel}`}>
                    {sourceLabel}
                  </a>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ul>
  );
}
