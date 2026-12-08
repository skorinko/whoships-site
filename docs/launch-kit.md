# Whoships launch kit

Ready-to-paste copy for listings, launch posts, pitches and video. The day-by-day plan is
[launch-checklist.md](launch-checklist.md); contacts and pitches are in
[press-contacts.md](press-contacts.md); answers in [saved-replies.md](saved-replies.md). Keep the facts identical everywhere; if a fact
changes (price, trial, App Store availability), update `src/_data/site.js`, `src/_data/i18n/en.json`
and this file together.

## Before you launch anything

- [x] **People can pay.** `assets/buy.js` has the live Paddle token and price; Paddle has approved
      whoships.app, the default payment link is `https://whoships.app/buy/` (Checkout settings,
      required for any live checkout), and a live checkout opens there (checked 2026-11-29). A launch sends one burst of visitors: if they can't buy
      after the trial, it's wasted. Still worth one real purchase and refund before launch.
- [x] The site is deployed, Search Console and Bing are set up, sitemap submitted (2026-11-20).
- [ ] 60-second demo video uploaded, unlisted until 25 Jan (script below), plus a 30 s cut and a
      10 s loop.
- [ ] Press kit with the video and a ZIP; Product Hunt gallery (1270×760) and thumbnail (240×240).
- [ ] Maker story written into the Product Hunt first comment.
- [ ] Technical post written by hand (`docs/drafts/building-whoships.md` is the fact sheet) and on
      the site.
- [ ] App Store Featuring Nomination submitted for 26 Jan (featuring-nomination.md).
- [x] Launch week chosen: **25–29 January 2027**, after Mailkin's launch (14–19 Dec) and its second
      wave (5–10 Jan).

**Always:** say you're the developer, answer quickly and plainly, never ask friends to upvote
(Product Hunt, HN and Reddit penalize it), and use a tracked link from the table below so PostHog
shows where people came from.

## Launch runbook (25–29 January 2027)

One big channel a day, so every comment gets an answer within minutes. Hacker News matters most for
a developer tool.

| Day | Channel | What to do |
|---|---|---|
| December | Long queues | Featuring nomination, AlternativeTo, Peerlist verification, DevHunt week, SaaSHub (needs a whoships.app address). |
| 11–24 Jan | Prep | Daily routine in HN and developer subreddits; video, images, technical post; Console.dev pitch (18 Jan); PH scheduled (18 Jan); dry run (21–22 Jan). |
| Mon 25 Jan | Social, Peerlist, DevHunt, r/macapps | Social posts with the 10 s clip, pinned; Peerlist launch; January App Pile entry. |
| Tue 26 Jan | Product Hunt | Live 00:01 PT (09:01 CET). Stay online all day. |
| Wed 27 Jan | Show HN | Post 14:00–16:00 CET, hand-written. Link the technical post in the first comment. |
| Thu 28 Jan | Newsletters and threads | Console.dev issue, Uneed day, answer existing questions Whoships solves. |
| Fri 29 Jan | Lists and wrap-up | awesome-mac and awesome-macOS PRs, iOS Dev Weekly suggestion, thank-you post with one number. |
| Sat 30 Jan | r/MacOS | Saturday self-promotion, App Store link (if the rules still require it). |
| February | Second wave | Technical article on DEV.to/Hashnode, Changelog News, SRE Weekly, Michael Tsai; r/macapps main feed from about 4 Mar. |

### Tracked links

Campaign for all launch links: `utm_campaign=launch-jan27`.

| Where | Link |
|---|---|
| Product Hunt | `https://whoships.app/?utm_source=producthunt&utm_campaign=launch-jan27` |
| DevHunt | `https://whoships.app/?utm_source=devhunt&utm_campaign=launch-jan27` |
| Peerlist | `https://whoships.app/?utm_source=peerlist&utm_campaign=launch-jan27` |
| Uneed | `https://whoships.app/?utm_source=uneed&utm_campaign=launch-jan27` |
| r/macapps | `https://whoships.app/?utm_source=reddit-macapps&utm_campaign=launch-jan27` |
| Other subreddits | `https://whoships.app/?utm_source=reddit-<sub>&utm_campaign=launch-jan27` |
| Mastodon / Bluesky / X / LinkedIn | `https://whoships.app/?utm_source=<network>&utm_campaign=launch-jan27` |
| YouTube | `https://whoships.app/?utm_source=youtube&utm_campaign=launch-jan27` |
| Newsletters and press | `https://whoships.app/?utm_source=<outlet>&utm_campaign=launch-jan27` |
| DEV.to / Hashnode | `https://whoships.app/?utm_source=devto&utm_campaign=launch-jan27` (or `hashnode`) |

Clean `https://whoships.app/` (no parameters) for Show HN (HN readers distrust tracking; PostHog
still sees the `news.ycombinator.com` referrer), AlternativeTo and the awesome lists (their rules
forbid tracking parameters).

## Promotion order for the content (months 1–3)

All pages are live in 11 languages. Launch week (25–29 Jan) promotes the app itself; after it,
promote one theme a month so each push has something new: month 1 = February, 2 = March, 3 = April.
Link with `utm_source`, and the page in the reader's language where it exists (`/de/…`, `/ja/…`).

| Month | Pages | Where |
|---|---|---|
| 1 | `/for/staff-engineers/`, `/for/engineering-managers/`, `/for/startup-ctos/`, `/for/open-source-maintainers/`; guides on standups, review bottlenecks, Dependabot; vs Raycast | r/EngineeringManagers, r/ExperiencedDevs, LinkedIn, Indie Hackers; answer threads on review bottlenecks and standups |
| 2 | Guides on stale PRs, flaky tests, GitHub Deployments; menu bar PR apps compared; DORA glossary | Dev newsletters (Console.dev, TLDR, Changelog News, Pointer), r/devops, r/github, Show HN with the DORA angle |
| 3 | Weekly engineering report, branch protection audit, slow Actions; LinearB alternatives; PR flow glossary | AlternativeTo (alternative to LinearB, Swarmia, Trailer, Gitify), Product Hunt, Mac press; local Mac press in de, fr, ja once a native has read those locales |

## Core facts (copy from here)

- **One-liner:** Whoships is a Mac app that shows your GitHub organization's pull requests, CI,
  reviews and DORA metrics in desktop widgets, the menu bar and a desktop dashboard.
- **Tagline (≤60 chars):** See who ships what, right on your Mac desktop
- **Price:** sample data always free; 14 days free with your own organization; then €19.99 /
  US$19.99 once. No subscription.
- **Requirements:** macOS 26 or later; a GitHub account with access to an organization on github.com.
- **Privacy:** read-only; only the app talks to GitHub; the sign-in stays in the keychain and the
  data on the Mac; no server of ours in between.
- **Links:** https://whoships.app/ · https://whoships.app/press/ (fact sheet, screenshots, icon)

## Short and medium descriptions

**Short (≤160 chars):**
> Whoships puts your GitHub organization on your Mac desktop: PRs waiting for you, red CI with the
> reason, DORA metrics and security alerts. Pay once.

**Medium (directories, ~80 words):**
> Whoships keeps one GitHub organization's pulse on your Mac. Ten watchers show what needs your
> review, what you're waiting on, who is working on what, and what's on fire: red CI on main, force
> pushes, unreviewed merges. Team leads get flow health, DORA metrics, security alerts and flaky
> workflows. It all lives in widgets, the menu bar and a dashboard behind your windows. Read-only,
> no server, data stays on your Mac. Try it with sample data; 14 days free, then a one-time purchase.

**Tags / categories:** GitHub, pull requests, code review, CI, GitHub Actions, DORA metrics,
developer tools, engineering management, macOS, widgets, menu bar.

## Product Hunt

- **Name:** Whoships
- **Tagline:** See who ships what, right on your Mac desktop
- **Launch tags (max 3):** Developer Tools, GitHub, Mac
- **Pricing:** Free options (Product Hunt's term for paid with a free trial or free version)
- **Logo:** 240×240 PNG. **Gallery:** 1270×760, at least 3 images plus the video.
- **Rules (Product Hunt launch guide, read by the Mailkin launch on 4 Dec 2026):** live 00:01 PT
  until midnight PT; schedule up to 30 days ahead; name ≤40, tagline ≤60, description ≤500
  characters. Never ask for upvotes; ask people to try it and comment. No vote-tied giveaways, paid
  engagement, mass DMs or extra accounts. The first comment is pinned automatically at launch.
- **Description (≤260 chars):**
  > Your GitHub organization on your Mac desktop: reviews waiting for you, your PRs with failed CI
  > and why, red main branches, DORA metrics, security alerts. Widgets, menu bar and a dashboard
  > behind your windows. Read-only, no server. 14 days free, then pay once.
- **Gallery:** demo video first, then the desktop dashboard, widgets, a full list, Settings › Rules,
  the Welcome window with "Try with sample data".
- **Maker's first comment:**
  > Hi Product Hunt! I'm Dmitry, the developer of Whoships.
  >
  > [Your real reason for building it, in 1–2 sentences: which tabs you kept open, which review you
  > missed.] GitHub is great at showing one repo; it's bad at telling you what needs you across an
  > organization.
  >
  > Whoships watches one GitHub org and shows ten things on your desktop: reviews requested from you
  > and your team, your PRs with failed CI (with the reason from the job log), red CI on main,
  > force pushes, stale PRs, DORA metrics, Dependabot alerts and flaky workflows.
  >
  > It only reads, and it talks to GitHub straight from your Mac: no server, no account with me.
  > "Try with sample data" shows everything without signing in.
  >
  > What it doesn't do yet: watch more than one org at once, or GitHub Enterprise Server. I'd love
  > to hear what you'd want on your desktop next.

  *(Fill in the bracketed part with your own story; a real reason beats a polished one.)*

## Hacker News (Show HN)

**Rules (showhn.html, read 8 Dec 2026, and the moderators' tips):** something people can try now
without signups (the download, sample data and trial qualify; say up front it needs macOS 26); no
landing pages; backstory and what's different, plainly; no booster comments or vote requests. Put
your email in your HN profile. **Write the title and first comment yourself, by hand:** the
moderators ask that no LLM writes or edits HN text. What follows is a fact sheet, not text to paste.

- **Title (facts to cover):** Show HN, Whoships, a GitHub organization's PRs, CI and DORA metrics in
  Mac widgets / on the desktop.
- **URL:** `https://whoships.app/` (clean)
- **First comment (facts to cover, in your own words):**
  > I built Whoships because I had a dozen GitHub tabs open to answer "what needs me?" and "is main
  > green?" across our org.
  >
  > How it works: a native macOS app (SwiftUI, WidgetKit) that signs in with GitHub's OAuth device
  > flow or a classic token and reads one organization through GraphQL and REST. There is no server:
  > each refresh writes one JSON snapshot per watcher into the app group container, and the widget
  > and desktop dashboard only read snapshots. Refresh tiers are 3, 15 and 60 minutes; REST calls
  > use ETags, so a typical org costs about 400 of GitHub's 5,000 points an hour.
  >
  > Parts I found interesting:
  > - CI failure reasons: from the check conclusion, then the failed step's name, then the tail of
  >   the job log (tests, lint, timeout, out of disk, OOM, network, access denied, …). Each log is
  >   fetched once and cached.
  > - DORA without instrumentation: deploys come from Deployments to a production environment, else
  >   releases, else merges to production branches; a deploy "failed" if a hotfix or revert lands
  >   within 24 hours.
  > - Orgs with OAuth app restrictions return empty lists, not errors, so the app checks access
  >   first and pauses instead of showing "all quiet".
  >
  > It's read-only. Sample data needs no account; 14 days free with your own org, then €19.99 once.
  > Happy to answer questions.

## Reddit

**Rules to re-read yourself on Mon 11 Jan** (the 8 Dec research couldn't load Reddit): r/macapps,
r/MacOS, r/github, r/ExperiencedDevs, r/EngineeringManagers, r/devops, r/SideProject. Treat
developer subs as "no promotion" until their rules say otherwise; answer questions there instead.

**r/macapps (from the Mailkin launch, rules read 4 Dec 2026).** u/skorinko's main-feed posts need a
60-day-old account with 200+ karma (about 2 Feb 2027), and a developer gets one app post per 30 days.
Mailkin takes the main feed first (about 2 Feb), so Whoships uses the **January App Pile** megathread
(one entry per developer per month; labels Problem, Comparison, Pricing) on Mon 25 Jan, and its
main-feed post no earlier than about **4 March** (flair Lifetime; Trust: Website, your LinkedIn,
`https://whoships.app/privacy/`). A top-3 App Pile finish also unlocks the main feed. Mods remove
AI-sounding text: rewrite in your own words.

**January App Pile entry (Mon 25 Jan),** rewrite in your own words:
  > **Whoships**: one GitHub organization's PRs, CI and alerts in Mac widgets, the menu bar and a
  > desktop dashboard.
  >
  > **Problem:** knowing what needs your review, whether main is green and how delivery is going
  > across an org means a dozen GitHub tabs.
  >
  > **Comparison:** vs Trailer and Gitify (free, great for your own PRs and notifications) and
  > LinearB/Swarmia (web platforms priced per developer). Whoships shows the whole organization on
  > the desktop, explains why CI failed, and measures DORA metrics, read-only from your Mac. It
  > watches one org at a time and doesn't support GitHub Enterprise Server.
  >
  > **Pricing:** sample data free, 14-day trial, then €19.99 / US$19.99 once.
  > https://whoships.app/?utm_source=reddit-macapps&utm_campaign=launch-jan27
  >
  > Developer here, happy to answer anything.

**r/MacOS (Sat 30 Jan, if its rules still allow Saturday promotion of App Store apps):** link the
Mac App Store page (https://apps.apple.com/app/id6835878917), not the dmg. Your own words:

- **Title:** Whoships: your GitHub organization's PRs and CI in widgets and on the desktop
- **Body:**
  > Hi r/macapps, I'm the developer. Whoships shows one GitHub organization on your Mac: a menu bar
  > count of what needs you, widgets from small to extra large, and a dashboard that sits on the
  > wallpaper behind your windows. Ten watchers: reviews waiting for you, your PRs with failed CI
  > and why, red main branches, stale PRs, DORA metrics, Dependabot alerts, flaky workflows.
  >
  > Read-only, no server: it talks to GitHub straight from your Mac. "Try with sample data" works
  > without an account. 14 days free with your org, then €19.99 once, no subscription.
  > macOS 26+. Feedback very welcome.

**Answering existing threads** (only when it genuinely answers the question; say you made it):

> Disclosure: I make a Mac app for this, Whoships. It shows [the specific thing they asked about]
> for one GitHub org in a widget/menu bar, read-only. Without an app: [give the free answer too,
> e.g. the `review-requested:@me org:…` search].

## Developer launch platforms

- **DevHunt** (developer tools only): submit with GitHub sign-in; $49 buys the launch week of 25 Jan,
  their Tuesday newsletter and a dofollow link. Medium description, tags GitHub, DevOps, Mac.
- **Peerlist Launchpad:** launch Mon 25 Jan from a verified individual profile; the week runs to
  Sunday.
- **Uneed:** "Skip the line" ($39.99) for Thu 28 Jan.
- **SaaSHub:** needs a whoships.app email to verify; list competitors (Trailer, Gitify, LinearB,
  Swarmia, Raycast GitHub extension).

## AlternativeTo

- **Alternative to:** Trailer, Gitify, LinearB, Swarmia, PullBar
- **URL:** `https://whoships.app/` (no tracking parameters; no links in the description)
- **License:** Commercial (one-time purchase, free trial)
- **Platforms:** Mac
- **Tags:** github, pull-requests, code-review, dora-metrics, ci-cd, menu-bar, widgets

## Mac directories and lists

- **MacUpdate / Softpedia:** use the medium description and the press-kit images.
- **awesome-mac** (`jaywcjlove/awesome-mac`, Developer Utilities or Version Control, alphabetical,
  no FREE/OSS badge; also README-zh, -ja, -ko), one line in their style:
  `[Whoships](https://whoships.app/) - A GitHub organization's PRs, CI and DORA metrics in widgets, the menu bar and a desktop dashboard.`
- **awesome-macOS** (`iCHAIT/awesome-macOS`, Developers, use their PR template; commercial apps need a
  free trial): same sentence, ending with a period.
- **Setapp:** apply through the developer portal; one-time pricing may need a Setapp-specific build.

## Newsletter and press pitch

Per-outlet routes and the Console.dev pitch are in [press-contacts.md](press-contacts.md). The
generic version:

**Subject:** GitHub has no Mac widgets. Whoships puts your whole org on the desktop

> Hi [name],
>
> I'm Dmitry, an independent Mac developer. Whoships is a new Mac app that shows a GitHub
> organization's pull requests, CI and delivery metrics in widgets, the menu bar and a dashboard
> behind your windows.
>
> Two things set it apart: it explains why CI failed (tests, lint, timeout, out of disk…) right in
> the widget, from the job log, and it measures the four DORA metrics from GitHub data alone, with
> no server. It's read-only and keeps everything on the Mac.
>
> 14 days free, then €19.99 once. Press kit with screenshots: https://whoships.app/press/
> Happy to send a license or answer anything.
>
> Dmitry

## Demo video (60 seconds)

| Time | Picture | Voice / caption |
|---|---|---|
| 0–6 s | A desktop with twelve GitHub tabs | "What needs you across your GitHub org? Usually: twelve tabs." |
| 6–16 s | Whoships dashboard fades in behind the windows | "Whoships puts your organization on your desktop." |
| 16–28 s | Needs me widget: a failed check says "Tests failed"; click opens the PR | "Reviews waiting for you. Your PRs with failed CI, and why." |
| 28–40 s | Attention and Flow health cards | "Red CI on main, force pushes, stale PRs, review bottlenecks." |
| 40–52 s | Delivery (DORA), Security and CI health cards | "DORA metrics, security alerts, flaky workflows. No server, read-only." |
| 52–60 s | Menu bar count, then logo and whoships.app | "Try it with sample data. 14 days free, then pay once." |

- **YouTube title:** See your whole GitHub organization on your Mac desktop (Whoships)
- **Description:** the medium description, then `https://whoships.app/?utm_source=youtube&utm_campaign=launch-jan27`.
- Only sample data on screen: no real organization, logins or repository names.
- Then embed it on `/github-dashboard-mac/` and add `VideoObject` to its JSON-LD.

## Social posts

**Mastodon / Bluesky / X:**
> I made Whoships: your GitHub org on your Mac desktop. Reviews waiting for you, PRs with failed CI
> (and why), red main, DORA metrics, Dependabot alerts. Widgets, menu bar, dashboard. Read-only, no
> server. https://whoships.app/?utm_source=mastodon&utm_campaign=launch-jan27

**LinkedIn:**
> Engineering leads keep a dozen GitHub tabs open to know what's going on. I built Whoships to
> replace them: a Mac app that shows one GitHub organization's reviews, failing CI, delivery (DORA)
> metrics and security alerts in widgets and on the desktop. It reads GitHub directly from your Mac,
> with no server in between. Free for 14 days, then a one-time purchase.
> https://whoships.app/?utm_source=linkedin&utm_campaign=launch-jan27
