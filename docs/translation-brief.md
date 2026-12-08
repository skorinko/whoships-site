# Translating whoships.app content (shared brief)

Whoships is a Mac app that shows one GitHub organization's pull requests, reviews, CI, DORA
metrics and security alerts in desktop widgets, the menu bar and a desktop dashboard. Its website
is this Eleventy site. You translate English content into
ONE target language (given in your task). Site locale codes: de, es, fr, it, ja, ko, pt-br, pt-pt,
zh-hans, zh-hant. App language codes for the catalog: de, es, fr, it, ja, ko, pt-BR, pt-PT,
zh-Hans, zh-Hant. Listing file names: de-DE, es-ES, fr-FR, it, ja, ko, pt-BR, pt-PT, zh-Hans, zh-Hant.

## Read first

1. `src/_data/i18n/<locale>.json`: the existing translation of the site's UI and core pages.
   Its terminology, tone and form of address are the standard to follow (German "du", French
   "vous", Spanish "tú", Italian "tu", Japanese です/ます, pt-PT as its file does, etc.).
2. `Whoships/app-store/listing/<listing>.json` in the app repo: the App Store listing, same tone.
3. `Whoships/Shared/Localizable.xcstrings` in the app repo (JSON: `strings[<English key>].localizations[<app code>].stringUnit.value`):
   the app's own UI strings. Watcher names, settings paths (Settings › General, Settings › Rules,
   Settings › Repositories), button labels (Try with sample data, Open at login, Show in Dock,
   Desktop dashboard, Most urgent, Edit “Whoships”, …) MUST use the app's exact wording. The
   watcher names are also in `watcherNames` of the locale's i18n file.

## Rules

- Translate meaning, naturally, for a developer audience in that language. Short, plain
  sentences. Not word for word.
- Keep in English: Whoships, GitHub, GitHub's own UI labels (Settings, Third-party Access,
  OAuth app policy, Re-run jobs, Configure SSO, Authorize…) since GitHub's UI is English-only;
  product names (Trailer, Gitify, Raycast, LinearB, Swarmia, Dependabot, GitHub Actions, PullBar…);
  DORA, CI, PR where the existing locale file keeps it.
- Never change: code spans and code blocks (`like this`), search queries, YAML, branch names,
  labels, scopes, file names, URLs to external sites, numbers and prices, dates in
  `updated:` front matter, HTML tags and attributes (`<p class="answer">`, `<div class="table">`,
  `data-track`, `data-placement`), Markdown table structure (same rows and columns).
- Internal links: every link to a site page starting with `/` gets the locale prefix, e.g.
  `/watchers/dora-metrics/` → `/de/watchers/dora-metrics/`, `/github-widgets-mac/` →
  `/de/github-widgets-mac/`, `/` → `/de/`. EXCEPT `/download` (stays exactly `/download`),
  `/changelog/`, `/privacy/`, `/terms/`, `/refunds/`, `/feed.xml` and `/assets/...` (stay as is).
  The locale prefix is `/<locale>` (e.g. `/pt-br`, `/zh-hant`).
- Front matter (Markdown files): keep every key; translate `title`, `h1`, `short`,
  `description` and the `faqItems` question/answer strings; keep `layout`, `updated`, `order`
  and any other keys unchanged. Keep YAML valid: quote strings containing a colon, `#` or quotes;
  inside faqItems keep the `["question", "answer"]` array form; escape inner double quotes or use
  the language's quotation marks (« », „ “, 「」).
- SEO: `title` under 60 characters (CJK: aim ~30), `description` under 155 (CJK: ~80), both
  natural search phrases in that language (what someone there would type), unique within the
  language. `title` must differ from every other page's title in this language (check the
  locale's existing titles in `src/l10n/<locale>/` and the i18n file).
- Dates in prose ("on 20 November 2026") use the language's date format.
- Do not add or remove facts, sections, FAQ entries, list items or table rows. If the English is
  ambiguous, translate the most likely meaning and note it in your report.

## When done

Run from the repository root:
`node scripts/i18n-check.mjs <locale>` (must print OK) and `npx @11ty/eleventy --quiet` (must not
error). Fix any problem in your own files. Touch ONLY the files of your language named in your
task; never edit English files, other languages' files, templates or scripts, and never run git.
Report: files written, check output, and terms you were unsure of (especially macOS or app labels
you couldn't confirm in the catalog).
