import { kontakt, wortmarke } from "@/config";
import { content, localePath, type Locale } from "@/i18n";
import { articlesContent } from "@/i18n/articles-content";
import { articlesForLocale, articlesPath, listArticles } from "@/lib/articles";
import { AlumniSection } from "./alumni-section";
import { ArticleCard } from "./article-card";
import { SignInGlyph } from "./sign-in-glyph";
import { CoreTeam } from "./core-team";
import { MarketBackground } from "./market-background";
import { SignaturePlot } from "./signature-plot";
import { Ticker } from "./ticker";

export async function HomePage({ locale }: { locale: Locale }) {
  const { hero, about, activities, open, partner, join } = content[locale];
  /* The only login on the page: "Mitmachen" scrolls down to the section that
     explains what the account is for, and the button below it does the rest. */
  const membersHref = localePath(locale, "members");
  /* The three newest public pieces. While nothing is published the whole
     section stays out of the page rather than showing an empty shelf. */
  const teaserCopy = articlesContent[locale].teaser;
  const newest = articlesForLocale(await listArticles(), locale).slice(0, 3);

  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-headline">
        <MarketBackground />
        <div className="hero__glow hero__glow--a" aria-hidden="true" />
        <div className="hero__glow hero__glow--b" aria-hidden="true" />
        <div className="hero__scrim" aria-hidden="true" />
        <div className="hero__inner">
          <div className="hero__text">
            <h1 className="hero-headline" id="hero-headline">
              {wortmarke.hero}
            </h1>
            <p className="hero__subline lead">{hero.subline}</p>
            <div className="hero__ctas">
              <a className="btn btn--primary" href={hero.ctaPrimaer.href}>
                {hero.ctaPrimaer.label}
              </a>
              <a className="btn btn--secondary" href={hero.ctaSekundaer.href}>
                {hero.ctaSekundaer.label}
              </a>
            </div>
          </div>
          <div className="hero__plot">
            <SignaturePlot locale={locale} />
          </div>
        </div>
      </section>

      <Ticker locale={locale} />

      <section className="section" id="about" aria-labelledby="about-headline">
        <div className="section__inner about">
          <h2 className="section-headline" id="about-headline">
            {about.headline}
          </h2>
          <div className="about__body prose">
            {about.absaetze.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <CoreTeam locale={locale} />

      <section className="section" id="activities" aria-labelledby="activities-headline">
        <div className="section__inner">
          <h2 className="section-headline" id="activities-headline">
            {activities.headline}
          </h2>
          <ul className="activities" role="list">
            {activities.karten.map((card) => (
              <li key={card.titel}>
                <h3 className="card__titel">{card.titel}</h3>
                <p className="card__text">{card.beschreibung}</p>
                {card.geplant && <span className="activities__status">{activities.badge}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--surface" id="open" aria-labelledby="open-headline">
        <div className="section__inner">
          <div className="open__body">
            <h2 className="section-headline" id="open-headline">{open.headline}</h2>
            <p className="open__absatz lead">{open.absatz}</p>
          </div>
        </div>
      </section>

      <section className="section" id="partner" aria-labelledby="partner-headline">
        <div className="section__inner">
          <div className="partner__body">
            <h2 className="section-headline" id="partner-headline">{partner.headline}</h2>
            <p className="partner__absatz lead">{partner.absatz}</p>
            <p className="partner__cta">
              <a className="btn btn--secondary" href={`mailto:${kontakt.mail}`}>
                {partner.cta}
              </a>
            </p>
          </div>
        </div>
      </section>

      {newest.length > 0 && (
        <section className="section teaser" aria-labelledby="teaser-headline">
          <div className="section__inner">
            <div className="teaser__head">
              <h2 className="section-headline" id="teaser-headline">
                {teaserCopy.headline}
              </h2>
              <a
                className="link link--arrow teaser__link"
                href={localePath(locale, articlesPath())}
              >
                <span className="link__label">{teaserCopy.link}</span>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
            <ul className="teaser__grid" role="list">
              {newest.map((article) => (
                <ArticleCard article={article} key={article.slug} locale={locale} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section" id="join" aria-labelledby="join-headline">
        <div className="section__inner">
          <div className="join__body">
            <h2 className="section-headline" id="join-headline">{join.headline}</h2>
            <p className="join__absatz lead">{join.absatz}</p>
            <p className="join__cta">
              <a className="btn btn--primary" href={membersHref}>
                <SignInGlyph />
                {join.cta}
              </a>
            </p>
            <p className="join__hinweis">{join.hinweis}</p>
            <p className="join__social">
              <a className="link link--arrow" href={kontakt.instagram} rel="me noopener">
                <span className="link__label">{join.instagramLink}</span>
                <span className="arrow" aria-hidden="true">→</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      <AlumniSection locale={locale} />
    </>
  );
}
