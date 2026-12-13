import { localePath, type Locale } from "@/i18n";
import { articlesContent, articleTime } from "@/i18n/articles-content";
import { articlePath, type Article } from "@/lib/articles";
import { ArticlePreview } from "./article-preview";

export function ArticleCard({ article, locale }: { article: Article; locale: Locale }) {
  const copy = articlesContent[locale];
  const foreign = article.lang !== locale;

  return (
    <li className="article-card">
      <a className="article-card__link" href={localePath(locale, articlePath(article.slug))}>
        {article.preview !== false && (
          <span className="article-card__figure">
            {typeof article.preview === "string" ? (
              <img src={article.preview} alt="" />
            ) : (
              <ArticlePreview slug={article.slug} kind={article.kind} />
            )}
            {foreign && (
              <span className="article-card__lang">{copy.languages[article.lang]}</span>
            )}
          </span>
        )}

        <span className="article-card__body">
          <span className="article-card__title" lang={foreign ? article.lang : undefined}>
            {article.title}
          </span>
          <span className="article-card__meta">
            <span className="article-card__kind">{copy.kinds[article.kind]}</span>
            <span className="article-card__sep" aria-hidden="true">
              ·
            </span>
            <span>{articleTime(copy, article)}</span>
            {foreign && article.preview === false && (
              <span className="article-card__lang-inline">{copy.languages[article.lang]}</span>
            )}
          </span>
        </span>
      </a>
    </li>
  );
}
