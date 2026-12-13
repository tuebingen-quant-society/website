/**
 * A single article at /article/<slug>.
 *
 * The body is the compiled MDX component; everything around it (meta, title,
 * byline, downloads) is built from the file's `meta` export.
 */
import type { ComponentType } from "react";
import { localePath, type Locale } from "@/i18n";
import { articlesContent, articleTime, fill, formatArticleDate } from "@/i18n/articles-content";
import { articlesPath, type Article } from "@/lib/articles";
import { ArticleOutline } from "./article-outline";
import { ArticlePreview } from "./article-preview";

type ArticleViewProps = {
  article: Article;
  locale: Locale;
  Body: ComponentType;
};

export function ArticleView({ article, locale, Body }: ArticleViewProps) {
  const copy = articlesContent[locale];
  const indexHref = localePath(locale, articlesPath());
  const foreign = article.lang !== locale;
  // A section list only earns its column once there is more than one section.
  const cover = typeof article.preview === "string" ? article.preview : null;
  const wide = article.outline.length > 1;

  return (
    <article className={wide ? "article article--wide" : "article"}>
      {cover && (
        <header className="story">
          <div>
            <h1 className="article__title">{article.title}</h1>
            <p className="story__credit">
              {article.authors?.length ? article.authors.join(", ") : formatArticleDate(article.date, locale)}
              <span>{articleTime(copy, article)}</span>
            </p>
          </div>
          <img src={cover} alt="" />
        </header>
      )}
      <div className="article__inner">
        {/* Wide screens only: the way back, the facts the header shows on
            small screens, and the section list, in one column beside the text. */}
        {wide && (
          <aside className="article__rail">
            <a className="article__rail-back" href={indexHref}>
              <span className="arrow arrow--back" aria-hidden="true">
                ←
              </span>{" "}
              {copy.backToIndex}
            </a>

            {!cover && (
              <ul className="article__facts" role="list">
                <li className="article__facts-kind">{copy.kinds[article.kind]}</li>
                <li>
                  <time className="tnum" dateTime={article.date}>
                    {formatArticleDate(article.date, locale)}
                  </time>
                </li>
                <li>{articleTime(copy, article)}</li>
                {article.authors?.length ? (
                  <li>{`${copy.authorsPrefix} ${article.authors.join(", ")}`}</li>
                ) : null}
                {article.updated ? (
                  <li>{fill(copy.updated, { date: formatArticleDate(article.updated, locale) })}</li>
                ) : null}
              </ul>
            )}

            <ArticleOutline outline={article.outline} label={copy.contents} />
          </aside>
        )}

        <div className="article__column">
          <p className="article__back">
            <a className="link link--arrow" href={indexHref}>
              <span className="arrow arrow--back" aria-hidden="true">
                ←
              </span>
              <span className="link__label">{copy.backToIndex}</span>
            </a>
          </p>

          {!cover && (
            <header className="article__head">
              <h1 className="article__title" lang={foreign ? article.lang : undefined}>
                {article.title}
              </h1>
              <p className="article__meta">
                <span className="article__kind">{copy.kinds[article.kind]}</span>
                <span className="article__sep" aria-hidden="true">
                  ·
                </span>
                <time className="tnum" dateTime={article.date}>
                  {formatArticleDate(article.date, locale)}
                </time>
                <span className="article__sep" aria-hidden="true">
                  ·
                </span>
                <span>{articleTime(copy, article)}</span>
              </p>
              <p className="article__lead lead" lang={foreign ? article.lang : undefined}>
                {article.description}
              </p>

              {(article.authors?.length || article.updated) && (
                <p className="article__byline">
                  {article.authors?.length
                    ? `${copy.authorsPrefix} ${article.authors.join(", ")}`
                    : null}
                  {article.authors?.length && article.updated ? (
                    <span className="article__sep" aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                  {article.updated
                    ? fill(copy.updated, { date: formatArticleDate(article.updated, locale) })
                    : null}
                </p>
              )}

              {article.topics?.length ? (
                <ul className="article__topics" role="list">
                  {article.topics.map((topic) => (
                    <li className="article__topic" key={topic}>
                      {topic}
                    </li>
                  ))}
                </ul>
              ) : null}

              {/* Set in the reader's language, about the article's — this is the
                  one line that has to make sense before the prose switches over. */}
              {foreign && (
                <p className="article__lang-note">
                  {fill(copy.languageNote, { language: copy.languages[article.lang] })}
                </p>
              )}
            </header>
          )}

          {!cover && article.preview !== false && (
            <figure className="article__figure">
              <ArticlePreview slug={article.slug} kind={article.kind} />
            </figure>
          )}

          <div className="article__body" lang={foreign ? article.lang : undefined}>
            <Body />
          </div>

          {article.resources?.length ? (
            <aside className="article__resources" aria-labelledby="article-resources">
              <h2 className="article__resources-title" id="article-resources">
                {copy.resources}
              </h2>
              <ul className="article__resource-list" role="list">
                {article.resources.map((resource) => (
                  <li key={resource.href}>
                    <a className="link link--arrow" href={resource.href}>
                      <span className="link__label">{resource.label}</span>
                      <span className="arrow" aria-hidden="true">
                        ↓
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}

          <footer className="article__foot">
            <a className="link link--arrow" href={indexHref}>
              <span className="arrow arrow--back" aria-hidden="true">
                ←
              </span>
              <span className="link__label">{copy.backToIndex}</span>
            </a>
          </footer>
        </div>
      </div>
    </article>
  );
}
