"use client";

import { useEffect, useRef, useState } from "react";
import { wortmarke } from "@/config";
import { content, localePath, type Locale } from "@/i18n";
import { ThemeControl } from "./theme-control";

type SiteHeaderProps = {
  locale: Locale;
  logicalPath?: string;
};

export function SiteHeader({ locale, logicalPath = "" }: SiteHeaderProps) {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const t = content[locale];
  const localeHome = localePath(locale);
  const onHome = logicalPath === "";
  const anchorBase = onHome ? "" : localeHome;

  useEffect(() => {
    if (!expanded) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !toggle.current?.parentElement?.contains(event.target)) {
        setExpanded(false);
      }
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [expanded]);

  return (
    <header className="header" id="site-header">
      <div className="header__inner">
        <a className="header__mark" href={onHome ? "#top" : localeHome}>
          <svg
            className="header__glyph"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            aria-hidden="true"
          >
            <polyline
              points="2,17 7,11 10.5,14 16,6.5 21,9.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="21" cy="9.5" r="2.6" fill="currentColor" />
          </svg>
          <span className="header__mark-lang">{wortmarke.lang}</span>
          <span className="header__mark-kurz">{wortmarke.kurz}</span>
        </a>

        <nav
          className="header__nav"
          aria-label={locale === "de" ? "Hauptnavigation" : "Main navigation"}
        >
          <div
            className="header__sections"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
            }}
            onKeyDown={(event) => {
              if (expanded && event.key === "Escape") {
                setExpanded(false);
                toggle.current?.focus();
              }
            }}
          >
            <button
              ref={toggle}
              type="button"
              className="header__toggle"
              aria-expanded={expanded}
              aria-controls="site-links"
              onClick={(event) => {
                event.currentTarget.focus();
                setExpanded(!expanded);
              }}
            >
              {locale === "de" ? "Menü" : "Menu"}
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M2 5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <div className="header__links" id="site-links" onClick={() => setExpanded(false)}>
              {t.nav.map((item) => {
                /* Anchors point back at the home page from anywhere; page entries
                   resolve to the current language's route. */
                const isAnchor = item.href.startsWith("#");
                const href = isAnchor
                  ? `${anchorBase}${item.href}`
                  : localePath(locale, item.href);
                const current =
                  !isAnchor &&
                  [item.href, item.activeFor].some(
                    (route) =>
                      route !== undefined &&
                      (logicalPath === route || logicalPath.startsWith(`${route}/`)),
                  );

                return (
                  <a
                    className="header__link"
                    href={href}
                    aria-current={current ? "page" : undefined}
                    key={item.href}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a className="header__link header__join" href={anchorBase + t.hero.ctaPrimaer.href}>
                {t.hero.ctaPrimaer.label}
              </a>
            </div>
          </div>
          <div className="header__lang" role="group" aria-label={t.langToggle.aria}>
            {(["de", "en"] as const).map((target) => (
              <a
                className={`header__lang-link${target === locale ? " is-active" : ""}`}
                href={localePath(target, logicalPath)}
                hrefLang={target}
                lang={target}
                aria-label={t.langToggle.to[target]}
                aria-current={target === locale ? "true" : undefined}
                key={target}
              >
                {target.toUpperCase()}
              </a>
            ))}
          </div>
          <ThemeControl locale={locale} />
        </nav>
      </div>
    </header>
  );
}
