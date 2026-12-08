# Whoships content and SEO strategy

Living document. Owner: Dmitry. Started 2026-11-20. Review monthly (see "Monthly routine").
Modelled on mailkin.app's strategy (`~/Mailkin/mailkin-site/docs/content-strategy.md`); the site
uses the same Eleventy setup, templates and checks.

## 1. Goal and positioning

**Goal:** engineers, team leads and CTOs who look for a way to see their GitHub organization's
pull requests, CI and delivery numbers on a Mac find Whoships, in Google, Bing, the App Store and
AI assistants (ChatGPT, Claude, Gemini, Perplexity, Copilot), and the answer states the facts
correctly.

**The opening:** GitHub has no Mac widgets and no organization-wide "what needs me" view on the
desktop. Results for "github mac widget", "github menu bar app" and "github pull request
dashboard" are notification menu bar apps, per-repo PR clients and SaaS engineering-metrics
platforms priced per seat. Nothing owns "your organization's pulse on your Mac desktop, read-only,
no server, pay once".

**Canonical one-liner** (word for word everywhere: site, llms.txt, listings, press):

> Whoships is a Mac app that shows your GitHub organization's pull requests, CI, reviews and DORA
> metrics in desktop widgets, the menu bar and a desktop dashboard.

**Fact block** (`facts` in `src/_data/i18n/*.json`, shown on most pages and in llms.txt):
€19.99 / US$19.99 once after a 14-day trial; sample data always free; macOS 26+; 11 interface
languages; 10 watchers refreshing every 3/15/60 min; read-only; the token stays in the keychain;
only the app talks to GitHub.

**Privacy wording:** since 1.1.2 both builds send anonymous usage statistics, which can be turned
off; neither sends GitHub data. Never write "no analytics". The site sends people to the dmg:
`appStoreLive` stays `false` by choice (no App Store badges); the plain App Store mentions on the
buy page, FAQ, press page and llms.txt stay.

**Three pillars**

1. *Own the problem queries:* "PRs waiting for my review", "GitHub widget Mac", "DORA metrics
   GitHub", "flaky GitHub Actions", one page per question.
2. *Be the quotable source:* pages open with a direct answer, carry the fact block, and say
   plainly what Whoships doesn't do (one org at a time, no GitHub Enterprise Server, Mac only).
3. *Exist off-site:* listings, community answers, newsletters and press, all with the one-liner.

**Trademark rule:** titles say "for GitHub" or "from GitHub", never "GitHub <product>" as a name.
The footer's "not affiliated with GitHub" line stays on every page.

## 2. What's built (site architecture)

English at the root, the other 10 app languages under `/de/ /es/ /fr/ /it/ /ja/ /ko/ /pt-br/
/pt-pt/ /zh-hans/ /zh-hant/`.

| Section | URL | Locales | Target queries |
|---|---|---|---|
| Home | `/` | 11 | github dashboard mac, Whoships |
| Hub: desktop dashboard | `/github-dashboard-mac/` | 11 | github organization dashboard, github wallpaper dashboard |
| Hub: widgets | `/github-widgets-mac/` | 11 | github widget mac, github desktop widget |
| Hub: menu bar | `/github-menu-bar-app-mac/` | 11 | github menu bar app, pull request menu bar mac |
| Pricing, Support, FAQ | `/buy/ /support/ /faq/` | 11 | whoships price, questions |
| Watchers | `/watchers/`, `/watchers/<slug>/` (10) | 11 | see `src/_data/watchers.json` |
| Guides | `/guides/…` (15) | 11 | how-to queries |
| Comparisons | `/compare/…` (7) | 11 | X vs Y, alternatives |
| Use cases | `/for/…` (4) | 11 | role queries |
| Glossary | `/glossary/…` (8) | 11 | "what is" definitions |
| Press kit | `/press/` | 11 | journalists, LLM facts |
| Changelog | `/changelog/` | en | freshness |
| Legal | `/privacy/ /terms/ /refunds/` | en | none |
| Old URLs | `/buy.html` etc., `/watchers/stale-pull-requests/` | en | noindex, forward with query string (the app's older builds use `buy.html?utm_…`) |
| Machine-readable | robots.txt, sitemap.xml, llms.txt, llms-full.txt, feed.xml | n/a | crawlers, AI agents (English) |

Slugs are English in every language (`/de/guides/dora-metrics-github/`).

**Where things live**

- `src/_data/site.js`: facts (price, trial, App Store ID, `appStoreLive`, locales, hub slugs).
  Version and date come from `appcast.xml`.
- `src/_data/i18n/<locale>.json`: every localized UI and template string; `en.json` is the source.
- `src/_data/watchers.json`: watcher structure (key, slug, refresh); text per language in
  `src/_data/watcherText/<locale>.json`. Images per language:
  `assets/watchers/<locale>/<key>-light.webp` / `-dark.webp`, rendered from sample data in every app
  language by `Whoships/tools/render-watchers.sh` (English is the fallback).
- Articles (guides, comparisons, use cases, glossary): English Markdown in `src/<section>/<slug>.md`
  with front matter (`title`, `h1`, `short`, `description`, `order`, `updated`, `faqItems`);
  translations in `src/l10n/<locale>/<section>/<slug>.md`. `src/_lib/articles.js` gives them their
  locale, URL and shared `pageKey` (hreflang, language switcher) from the path.
- Checks: `scripts/i18n-check.mjs` compares every locale file, watcher text and translated article
  with English (keys, FAQ count, headings, table rows, code spans, internal links);
  `scripts/check-site.mjs` checks the build, including title ≤ 60 and description ≤ 155 characters
  and the same pages in every language.
- JSON-LD: built in `eleventy.config.js` (SoftwareApplication with offers, Organization, WebSite,
  FAQPage, Article, BreadcrumbList). No ratings until real reviews exist.

**Rules for every new page**

- The first two sentences answer the query (`<p class="answer">`).
- Question-style H2s, a table when comparing, 3 or 4 FAQs.
- One H1, a unique title under 60 characters, a description under 155, a visible "Last updated",
  at least 3 internal links (a hub, a watcher, a guide).
- Every claim about Whoships matches the app's code or README; every claim about GitHub or a
  competitor comes from their own docs, checked on the date the page shows.
- No thin pages: a watcher page ships only with a real sample-data image and its own FAQ.
- Comparisons include "when the other option is better" and the date competitor facts were checked.
- `npm run build && npm run check` before pushing (CI runs it too).

## 3. Content calendar

**Built 2026-11-20:** home, 3 hubs, pricing, support and FAQ in 11 languages; 10 watcher pages,
6 guides and 4 comparisons in English.

**Built 2026-12-08 (months 1–3, published at once, all in 11 languages):** the existing watcher
pages, guides, comparisons and press kit translated; 24 new pages. "Month" is the order to promote
them in (see launch-kit.md), not the publishing date.

| Month | Theme | Pages |
|---|---|---|
| 1 | Roles and daily work | `/for/` staff engineers, engineering managers, startup CTOs, open-source maintainers; guides: standup from the dashboard, code review bottlenecks, Dependabot alerts for an organization; comparison vs Raycast's GitHub extension |
| 2 | Delivery and CI | guides: stale pull requests, flaky tests in GitHub Actions, GitHub Deployments for production; comparison of GitHub menu bar PR apps; glossary: deployment frequency, lead time for changes, change failure rate, time to restore |
| 3 | Reporting, security, alternatives | guides: weekly engineering report, branch protection audit, slow GitHub Actions and runner queue; LinearB alternatives for small teams; glossary: PR cycle time, time to first review, flaky test, stale pull request |

**Next (from month 4):**

- Two pages a month from Search Console: queries at position 8–20 get a new or stronger page.
- Re-check competitor facts on comparison pages every three months (dates are on each page).
- Candidate pages: GitHub merge queue health, CODEOWNERS coverage, GitHub Copilot pull requests
  (once a watcher exists), "what is a DORA band", time zones and code review.
- **Feature hubs (one per shipped feature):** from the app's README backlog: deploy and incident
  correlation, release readiness, review fairness, CODEOWNERS coverage, bus factor, Copilot and
  AI-agent activity, Slack/Teams forwarding. Each gets a watcher page, 2–3 guides and 1–2
  comparisons, in all 11 languages. No page before the feature ships.
- **Process for a new page:** write and fact-check English; translate with one agent per language
  using `docs/translation-brief.md`; `npm run build && npm run check`.

## 4. Technical SEO checklist

**Done (seo-foundation branch):**

- [x] Canonical, hreflang (11 locales + x-default), Open Graph and Twitter tags, `assets/og.png`
- [x] JSON-LD on every page
- [x] robots.txt allows search and AI crawlers explicitly; sitemap with hreflang alternates
- [x] llms.txt and llms-full.txt generated from the same data as the pages
- [x] RSS `/feed.xml` (releases and guides)
- [x] Custom 404, apple-touch-icon, meta description on every page
- [x] Screenshots as WebP with width and height; lazy loading below the fold
- [x] `buy.js` reads its strings from the button; Paddle checkout opens in the page's language
- [x] Old `.html` URLs forward with their query string; `/img/icon.png` kept for Paddle's product image
- [x] IndexNow key file in `static/`

**Owner's steps:**

- [x] GitHub: `whoships-site` › Settings › Pages › Source: **GitHub Actions**; `seo-foundation`
      merged and deployed (2026-11-20).
- [x] After the first deploy: `https://whoships.app/appcast.xml` and `/download` still work
      (Sparkle and the edge-analytics Worker read the appcast), `/buy.html?utm_source=x` lands on
      `/buy/?utm_source=x`.
- [ ] Cloudflare: AI Crawl Control / "Block AI bots" must not block the crawlers robots.txt allows;
      managed robots.txt off. Use AI Crawl Control analytics (GitHub Pages has no logs).
- [x] Google Search Console (2026-11-20): domain property via DNS TXT, submit the sitemap, request indexing for
      `/`, `/github-widgets-mac/`, `/watchers/dora-metrics/` and `/de/`.
- [x] Bing Webmaster Tools (2026-11-20): import from Search Console, submit the sitemap (Bing feeds ChatGPT
      search and Copilot).
- [ ] IndexNow: after each deploy, ping (home page 2026-11-20; all 631 sitemap URLs POSTed 2026-12-08, accepted with 200)
      `https://api.indexnow.org/indexnow?url=<changed url>&key=<key in static/>`.
- [x] App Store version live (1.0.18); the site deliberately keeps `appStoreLive: false` and
      sends people to the dmg (2026-12-04). Badges and `pt=` only if that changes.
- [ ] Rich Results Test on `/`, `/faq/` and `/watchers/dora-metrics/`.

## 5. Off-site

Launch week is **25–29 January 2027**: day-by-day plan in [launch-checklist.md](launch-checklist.md),
copy in [launch-kit.md](launch-kit.md), contacts in [press-contacts.md](press-contacts.md), answers in
[saved-replies.md](saved-replies.md), App Store nomination in
[featuring-nomination.md](featuring-nomination.md).

- **Payments work:** live Paddle checkout checked on 2026-11-29.
- **Listings (P1):** AlternativeTo (as an alternative to Trailer, Gitify, LinearB), Product Hunt,
  MacUpdate, a PR to `jaywcjlove/awesome-mac` (Developer Tools), Indie Hackers, Show HN, Setapp.
- **Communities (ongoing, always disclosed):** r/macapps launch post; answer existing threads in
  r/github, r/devops, r/ExperiencedDevs, r/EngineeringManagers, GitHub Community discussions and
  Stack Overflow where Whoships genuinely answers the question.
- **Newsletters and press (P2):** Console.dev, TLDR, Changelog News, Pointer, MacStories, Michael
  Tsai's blog, Six Colors; local Mac press (Macwelt, iFun, MacGeneration, ITmedia) once the
  locales have had a native read. Angle: "GitHub has no Mac widgets. This app puts your whole
  organization on the desktop, and explains why CI failed."
- **Video (P1):** 60 seconds, "See your whole GitHub organization on your Mac desktop", embedded on
  `/github-dashboard-mac/` with `VideoObject`.
- **Reviews:** an App Store review prompt once the App Store version is live. `aggregateRating`
  only with real reviews.

## 6. App Store optimization

- Current en-US keywords: `PR,review,DevOps,DORA,engineering,lead,dashboard,widget,repository,developer,code,merge,team,GitHub`.
  "GitHub" is in the name and "PR", "review" are in the subtitle, so they're wasted in keywords.
  Consider replacing them with `pull request,menu bar,CI,actions,standup` after checking rank data.
- Per-locale keywords (`app-store/listing/*.json`) should match the site's hub titles in each
  language.
- Screenshot captions can reuse the hub H1s; promotional text (no review needed) mirrors
  `/changelog/` ("New: …").

## 7. Measurement

- **Search Console / Bing:** impressions, clicks and position by folder (`/watchers/`,
  `/guides/`, hubs, each locale).
- **PostHog** ([Whoships overview](https://eu.posthog.com/project/358159/dashboard/1132365)):
  - add an insight of pageviews by referring domain for AI assistants: chatgpt.com,
    chat.openai.com, perplexity.ai, claude.ai, gemini.google.com, copilot.microsoft.com, bing.com;
  - a funnel by landing folder: pageview → `download_clicked` → `dmg_download` → `first_launch`
    → `purchase`.
- **Cloudflare AI Crawl Control:** crawl volume per AI bot.
- **Monthly LLM check.** Ask ChatGPT, Claude, Gemini, Perplexity and Copilot (logged out where
  possible) and log: date, assistant, prompt, mentioned (y/n), facts correct (y/n), cited URL.
  1. Is there a GitHub widget for Mac?
  2. Best GitHub menu bar app for Mac
  3. How do I see all pull requests waiting for my review across an organization?
  4. Mac app to see what my engineering team is working on in GitHub
  5. How can I track DORA metrics from GitHub without a paid platform?
  6. GitHub dashboard for engineering managers on Mac
  7. Trailer alternative for Mac
  8. How do I see why GitHub Actions failed without opening the logs?
  9. One-time purchase alternative to LinearB for a small team
  10. Best Mac apps for developers 2026

| Date | Assistant | Prompt | Mentioned | Facts correct | Cited URL |
|---|---|---|---|---|---|
| | | | | | |

## 8. Localization notes

- All translations (locale files, watcher text, 34 articles per language) were drafted by AI from
  English, using the app's string catalog (`Whoships/Shared/Localizable.xcstrings`) for watcher
  names and UI labels, and the App Store listings for tone. Each language needs a native
  read-through, starting with de, ja, fr and es.
- Not confirmed against a Mac in each language: macOS labels such as System Settings › Desktop &
  Dock › Dim widgets on desktop, Edit Widgets, Notification Center.
- GitHub's own UI labels stay in English (GitHub isn't localized), as do other apps' labels.
- Form of address follows the app and listing (German "du").
- Every new string goes into every locale file, or `node scripts/i18n-check.mjs` fails the build.

## 9. Monthly routine (about 2 hours)

1. Search Console and Bing: pick two new or stronger pages from queries at position 8–20.
2. Update `updated` dates only for real changes.
3. Run the LLM check and log it above.
4. One off-site action (a listing, an answer, a pitch).
5. After each release, `tools/release-direct.sh publish` commits the new `appcast.xml` here;
   the changelog, feed and llms.txt update on deploy. Update the App Store promotional text.
