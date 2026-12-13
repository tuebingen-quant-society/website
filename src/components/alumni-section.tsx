import { localePath, type Locale } from "@/i18n";
import { alumniCopy, machineLearningAlumniProfiles, quantAlumniProfiles, type AlumniProfile } from "@/i18n/alumni-content";
import { articlePath } from "@/lib/articles";

export function AlumniSection({ locale }: { locale: Locale }) {
  const copy = alumniCopy[locale];

  return (
    <section className="section" id="alumni" aria-labelledby="alumni-headline">
      <div className="section__inner">
        <h2 className="section-headline" id="alumni-headline">{copy.title}</h2>
        <div className="directory-group">
          <h3 className="alumni-heading">{copy.quantTitle}</h3>
          <p className="directory-note">{copy.quantIntro}</p>
          <AlumniProfileList locale={locale} profiles={quantAlumniProfiles} />
          <p className="alumni-article">
            <a className="link link--arrow" href={localePath(locale, articlePath(copy.articleSlug))}>
              <span className="link__label">{copy.article}</span>
              <span className="arrow" aria-hidden="true">→</span>
            </a>
          </p>
        </div>
        <div className="directory-group">
          <h3 className="alumni-heading" id="alumni-machine-learning">{copy.machineLearningTitle}</h3>
          <AlumniProfileList locale={locale} profiles={machineLearningAlumniProfiles} />
        </div>
      </div>
    </section>
  );
}

function AlumniProfileList({ locale, profiles }: { locale: Locale; profiles: AlumniProfile[] }) {
  return (
    <ul className="alumni-list" role="list">
      {profiles.map((profile) => (
        <li key={profile.name}>
          <details>
            <summary>
              <strong>{profile.name}</strong>
              <span>{profile.role[locale]}</span>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M3 9h12" />
                <path d="M9 3v12" />
              </svg>
            </summary>
            <div className="alumni-bio">
              <p>{profile.background[locale]}</p>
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
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
