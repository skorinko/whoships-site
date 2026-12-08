// Shared front-matter logic for Markdown articles: guides, comparisons, use cases and glossary
// entries. English lives in src/<section>/<slug>.md; translations in src/l10n/<locale>/<section>/<slug>.md
// with the same slug. Every translation of an article shares pageKey "<section>-<slug>", which links
// them for hreflang and the language switcher.
import site from "../_data/site.js";

export const sections = ["guides", "compare", "for", "glossary"];

// Locale and section from a file's path.
export function fromPath(inputPath) {
  const m = inputPath.replace(/\\/g, "/").match(/\/src\/(?:l10n\/([^/]+)\/)?([^/]+)\/([^/]+)\.md$/);
  if (!m || !sections.includes(m[2])) return null;
  const locale = site.locales.find((l) => l.code === (m[1] || "en"));
  return locale ? { locale, section: m[2], slug: m[3] } : null;
}

const i18nFor = (d, code) => d.i18n[code] || d.i18n.en;

export const articleData = {
  layout: "article.njk",
  schema: ["article"],
  eleventyComputed: {
    locale: (d) => (fromPath(d.page.inputPath) || {}).locale || d.locale,
    // t and v again here (see src.11tydata.js): they must follow the locale taken from the path.
    t: (d) => { const a = fromPath(d.page.inputPath); return a ? i18nFor(d, a.locale.code) : d.t; },
    v: (d) => { const a = fromPath(d.page.inputPath); return a ? { p: a.locale.prefix, _locale: a.locale.intl, ...(d.vars || {}) } : d.v; },
    section: (d) => (fromPath(d.page.inputPath) || {}).section,
    pageKey: (d) => { const a = fromPath(d.page.inputPath); return a ? `${a.section}-${a.slug}` : d.pageKey; },
    permalink: (d) => { const a = fromPath(d.page.inputPath); return a ? `${a.locale.prefix}/${a.section}/${a.slug}/` : d.permalink; },
    crumbs: (d) => {
      const a = fromPath(d.page.inputPath);
      if (!a) return d.crumbs;
      return [{ name: i18nFor(d, a.locale.code).sections[a.section].crumb, url: `${a.locale.prefix}/${a.section}/` }, { name: d.short || d.title }];
    },
  },
};
