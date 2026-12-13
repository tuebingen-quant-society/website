import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ArticleCard } from "../components/article-card";
import { ArticleView } from "../components/article-view";
import { OgCard } from "./og/card";
import { ArticlesIndex } from "../components/articles-index";
import {
  articleIn,
  articleOutline,
  articlePath,
  articlesForLocale,
  articlesPath,
  type Article,
} from "./articles";

const note: Article = {
  slug: "vol-weekend",
  title: "Was die implizite Volatilität verrät",
  description: "Terminstruktur der impliziten Vola rund um Wochenenden.",
  date: "2026-08-12",
  lang: "de",
  kind: "research-note",
  readingMinutes: 6,
  outline: [],
};

const englishNote: Article = { ...note, slug: "order-books", lang: "en" };
const textOnlyNote = {
  ...note,
  slug: "quant-intro",
  preview: false,
} as Article;

test("article collections only expose the selected language", () => {
  assert.deepEqual(articlesForLocale([note, englishNote], "de"), [note]);
  assert.deepEqual(articlesForLocale([note, englishNote], "en"), [englishNote]);
});

test("the archive keeps page one at /articles and numbers the rest", () => {
  assert.equal(articlesPath(), "articles");
  assert.equal(articlesPath(1), "articles");
  assert.equal(articlesPath(3), "articles/3");
  assert.equal(articlePath("vol-weekend"), "article/vol-weekend");
});

test("cards link into the locale the reader is already in", () => {
  const german = renderToStaticMarkup(
    createElement(ArticleCard, { article: note, locale: "de" }),
  );
  const english = renderToStaticMarkup(
    createElement(ArticleCard, { article: note, locale: "en" }),
  );

  assert.match(german, /href="\/article\/vol-weekend"/);
  assert.match(english, /href="\/en\/article\/vol-weekend"/);
});

test("text-only articles omit generated figures from cards and reading views", () => {
  const card = renderToStaticMarkup(
    createElement(ArticleCard, { article: textOnlyNote, locale: "de" }),
  );
  const view = renderToStaticMarkup(
    createElement(ArticleView, {
      article: textOnlyNote,
      locale: "de",
      Body: () => createElement("p", null, "Article body"),
    }),
  );

  assert.doesNotMatch(card, /article-card__figure/);
  assert.doesNotMatch(view, /article__figure/);
});

test("text-only social cards do not render an empty figure band", () => {
  const html = renderToStaticMarkup(
    createElement(OgCard, {
      eyebrow: ["Article"],
      title: textOnlyNote.title,
      byline: textOnlyNote.description,
      figure: undefined,
      wordmark: "Tübingen Quantitative Finance Society",
      domain: "tuequant.de",
    } as Parameters<typeof OgCard>[0]),
  );

  assert.doesNotMatch(html, /<img/);
});

test("only articles in the other language carry a language badge", () => {
  const matching = renderToStaticMarkup(
    createElement(ArticleCard, { article: note, locale: "de" }),
  );
  const foreign = renderToStaticMarkup(
    createElement(ArticleCard, { article: englishNote, locale: "de" }),
  );

  assert.doesNotMatch(matching, /article-card__lang/);
  assert.match(foreign, /article-card__lang/);
  assert.match(foreign, /Englisch/);
});

test("the listing paginates forwards only while there are older pages", () => {
  const first = renderToStaticMarkup(
    createElement(ArticlesIndex, {
      locale: "de",
      page: { items: [note], page: 1, pageCount: 2 },
    }),
  );
  const last = renderToStaticMarkup(
    createElement(ArticlesIndex, {
      locale: "de",
      page: { items: [englishNote], page: 2, pageCount: 2 },
    }),
  );

  assert.match(first, /href="\/articles\/2"/);
  assert.doesNotMatch(first, /rel="prev"/);
  assert.match(last, /href="\/articles"/);
  assert.doesNotMatch(last, /rel="next"/);
});

test("an empty archive explains itself instead of showing a blank grid", () => {
  const html = renderToStaticMarkup(
    createElement(ArticlesIndex, {
      locale: "de",
      page: { items: [], page: 1, pageCount: 1 },
    }),
  );

  assert.match(html, /Ganz schön leer hier./);
  assert.doesNotMatch(html, /articles__pagination/);
});

test("the outline lists level-two sections with the ids rehype-slug assigns", () => {
  const source = [
    "## Was ein Derivat ist",
    "### Basis",
    "```md",
    "## not a heading",
    "```",
    "## Futures: heute **ausmachen**, [später](/x) liefern",
    "## Basis",
  ].join("\n");
  assert.deepEqual(articleOutline(source), [
    { id: "was-ein-derivat-ist", text: "Was ein Derivat ist" },
    {
      id: "futures-heute-ausmachen-später-liefern",
      text: "Futures: heute ausmachen, später liefern",
    },
    { id: "basis-1", text: "Basis" },
  ]);
});

test("articles with sections get the wide layout and a section list", () => {
  const outline = [
    { id: "eins", text: "Eins" },
    { id: "zwei", text: "Zwei" },
  ];
  const html = renderToStaticMarkup(
    createElement(ArticleView, {
      article: { ...note, outline },
      locale: "de",
      Body: () => null,
    }),
  );
  assert.match(html, /class="article article--wide"/);
  assert.match(html, /href="#zwei"/);
  assert.doesNotMatch(
    renderToStaticMarkup(
      createElement(ArticleView, {
        article: note,
        locale: "de",
        Body: () => null,
      }),
    ),
    /article--wide|article-outline/,
  );
});

test("a workshop with a duration shows it instead of the reading time", () => {
  const workshop = { ...note, slug: "hands-on", kind: "workshop", duration: 60 } as Article;
  const card = renderToStaticMarkup(createElement(ArticleCard, { article: workshop, locale: "de" }));
  assert.match(card, /ca\. 60 Min\. zum Mitmachen/);
  assert.doesNotMatch(card, /Lesezeit/);
  const plain = renderToStaticMarkup(createElement(ArticleCard, { article: note, locale: "de" }));
  assert.match(plain, /6 Min\. Lesezeit/);
  const ranged = { ...workshop, duration: [15, 45] } as Article;
  const rangeCard = renderToStaticMarkup(createElement(ArticleCard, { article: ranged, locale: "en" }));
  assert.match(rangeCard, /15–45 min hands-on/);
});

test("a translated article resolves to its version in each language", () => {
  const de = { ...note, slug: "optionen", translation: "options" } as Article;
  const en = { ...note, slug: "options", lang: "en", translation: "optionen" } as Article;
  const all = [de, en, englishNote];
  assert.equal(articleIn(all, de, "en"), en);
  assert.equal(articleIn(all, en, "de"), de);
  assert.equal(articleIn(all, de, "de"), de);
  // No translation declared: there is no version in the other language.
  assert.equal(articleIn(all, englishNote, "de"), null);
});

test("the archive and reading view share the supplied cover without a generated chart", () => {
  const article = { ...note, preview: "/articles/derivatives.jpg" };
  const card = renderToStaticMarkup(createElement(ArticleCard, { article, locale: "de" }));
  const view = renderToStaticMarkup(
    createElement(ArticleView, { article, locale: "de", Body: () => null }),
  );
  for (const html of [card, view]) {
    assert.ok(html.includes('src="/articles/derivatives.jpg"'));
    assert.doesNotMatch(html, /class="article-preview"/);
  }
  assert.equal(view.match(/<h1/g)?.length, 1);
});
