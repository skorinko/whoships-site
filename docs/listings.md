# Software directory listings

Every site worth listing Whoships on, what each one asks for, and copy that fits its fields. Rules
were read on the sites' own pages on **8 Dec 2026**; "unknown" means the page didn't say or sat
behind a sign-in. Nothing has been submitted. Launch platforms that need launch-day work (Product
Hunt, Show HN, Reddit) stay in [launch-kit.md](launch-kit.md); this file covers the listings.

**Rules for every listing**

- Submit them yourself, from your own accounts. Several sites (SaaSHub, Dock Gallery, MacPip) say
  outright that AI agents must not submit.
- Link `https://whoships.app/?utm_source=<site>&utm_campaign=directory`, except where tracking
  parameters are forbidden (marked **clean URL**). Download link where a direct dmg is asked for:
  `https://whoships.app/download`.
- The site sends people to the dmg: leave App Store fields empty unless the form requires one.
- Mailkin launches 14–19 Dec: submit the December rows before Sun 13 Dec or from Mon 4 Jan.
- Reviewer access: issue a press key (`node tools/comp-key.mjs --env live --app whoships --outlet
  "<site>" --email <reviewer address>` in `~/Workers/license-worker`), or point them to "Try with
  sample data", which shows every feature without a key.
- Fill in **Status** (`submitted DD.MM`, `live <link>`, `rejected`).

## The list

| # | Site | Cost | When | Why | Status |
|---|---|---|---|---|---|
| 1 | AlternativeTo | Free (paid priority review optional) | December | Where people search "alternative to LinearB / Trailer". Queue of thousands. | |
| 2 | MacUpdate | Free | December | Biggest Mac download site; accepts paid apps with a trial. | |
| 3 | MacPip | Free list; $19.99 featured launch | List now; launch Mon 25 Jan | Mac-only, followed link. | |
| 4 | Dock Gallery | Free with badge | December | Curated Mac apps, Developer Tools category, live within 24 h. | |
| 5 | Mac & These | Free | December | Hand-picked; fewer than 1 in 10 get in. | |
| 6 | SaaSHub | Free ($99/month featured) | December, after a whoships.app address exists | Alternatives pages for LinearB, Swarmia. | |
| 7 | G2 (also feeds Capterra, GetApp, Software Advice) | Free profile | December | B2B buyers compare engineering-metrics tools here. | |
| 8 | SourceForge (commercial) | Free | December | Large software directory, category pages rank well. | |
| 9 | StackShare | Free | December | Developer tool catalogue (Code Review, CI categories). | |
| 10 | Indie Hackers product page | Free | December | Your Mailkin page is there already. | |
| 11 | Launching Next | Free ($99 fast review) | January | Startup directory, long description allowed. | |
| 12 | FileHorse (Mac) | Free | January | Download site; mirrors the dmg. | |
| 13 | DevHunt | Free listing; $49 launch week | Launch week of 25 Jan | Developer tools only. Already in launch-kit.md. | |
| 14 | Peerlist Launchpad | Free | Mon 25 Jan | Already in launch-kit.md. | |
| 15 | Uneed | $39.99 skip the line | Thu 28 Jan | Already in launch-kit.md. | |
| 16 | Microlaunch / Fazier / TinyLaunch | Free queues are slow; $29–$49 paid | Optional, launch week | Smaller launch sites; only if you want more backlinks. | |

**Skipped, and why**

- **Softpedia:** the form makes you certify that no code was written with an LLM. Whoships was built
  with Claude, so it can't be ticked honestly. (Mailkin's submission of 7 Dec had the same box.)
- **MacMenuBar:** lists only apps used mainly from the menu bar; Whoships lives in widgets and the
  dashboard, so it would be rejected.
- **Setapp:** no trials, license keys, Sparkle or in-app purchases; needs a separate build.
- **BetaList:** paid only now (refund if not selected); worth it only if you want to pay for it.
- **Slant:** the site is down (SSL error). **Mac Informer:** PAD-file based, little traffic.

## Copy

Facts match `src/_data/site.js` and `Whoships/app-store/metadata.md` (1.1.2). Character counts
include spaces.

**Name:** Whoships · **Developer:** Dmitry Skorinko · **Version:** 1.1.2 · **Requires:** macOS 26
or later · **Architecture:** Universal (Apple silicon and Intel) · **Size:** see the dmg · **Price:**
US$19.99 / €19.99 once, 14-day free trial, sample data free · **License:** Commercial (trial) ·
**Built with:** native (SwiftUI, WidgetKit) · **Languages:** English, German, Spanish, French,
Italian, Japanese, Korean, Portuguese (Brazil), Portuguese (Portugal), Simplified Chinese,
Traditional Chinese · **Support:** macapps.support@icloud.com · **Privacy:**
https://whoships.app/privacy/ · **Press kit:** https://whoships.app/press/

### Taglines

| Use | Text | Chars |
|---|---|---|
| ≤40 | Your GitHub org, live on your Mac | 33 |
| ≤60 (main) | See who ships what, right on your Mac desktop | 45 |
| ≤90 | A GitHub organization's PRs, CI and DORA metrics in Mac widgets, menu bar and desktop | 85 |
| ≤75, no product name (BetaList pitch, MacUpdate short description) | Your GitHub org's reviews, red CI and DORA metrics on your Mac desktop | 70 |
| 5–8 words (Launching Next headline) | Your GitHub organization, live on your Mac desktop | 8 words |

### Short (≤160)

> Whoships puts your GitHub organization on your Mac desktop: PRs waiting for you, red CI with the
> reason, DORA metrics and security alerts. Pay once.

### 280 (Dock Gallery "1 or 2 sentences")

> Keep one GitHub organization in view on your Mac: reviews waiting for you, PRs with failed CI and
> the reason, red main branches, DORA metrics and security alerts, in widgets, the menu bar and a
> desktop dashboard. Read-only, no server; 14 days free, then pay once.

### 700, plain text, no links (AlternativeTo, BetaList, DevHunt, Peerlist, SaaSHub, Fazier, StackShare)

> Whoships keeps one GitHub organization in view on your Mac. Ten watchers show what needs your
> review, which of your pull requests failed CI and why (tests, lint, timeout, out of memory and
> more), whether main is green, and force pushes or merges that skipped review. Team leads also get
> flow health, DORA delivery metrics, Dependabot and code scanning alerts, and flaky workflows. It
> all lives in native widgets up to extra large, a count in the menu bar, and a dashboard on the
> desktop behind your windows. It only reads, straight from your Mac with your own GitHub sign-in:
> no server, no account. Sample data is free; your own organization is free for 14 days, then a
> one-time purchase.

### 800, no links (MacPip)

The 700 version plus, at the end:

> Works with organizations on github.com. Requires macOS 26.

### Long (Launching Next ≤2,500, G2, SourceForge, Indie Hackers, FileHorse)

> Whoships shows who ships what across your GitHub organization, right on your Mac: in desktop
> widgets, in the menu bar, and as a dashboard that sits on your wallpaper behind your windows. It's
> for staff engineers, team leads and CTOs who want to know what needs them without twenty browser
> tabs.
>
> What needs you: pull requests waiting for your review (including team requests), your PRs whose
> CI failed with the reason taken from the failed step and the job log, merge conflicts, requested
> changes, and PRs approved and ready to merge.
>
> Across the organization: CI failing on main or production branches, force pushes and direct
> pushes to protected branches, merges that skipped required review, hotfixes and reverts.
>
> For team leads: who is working on what, the most active repositories, flow health (stale PRs,
> review bottlenecks, oversized PRs), the four DORA metrics measured from GitHub data alone,
> Dependabot, code scanning and secret scanning alerts, and CI health including flaky workflows and
> runner queue time.
>
> Private by design: Whoships talks to GitHub directly from your Mac and only reads. Your sign-in
> stays in the keychain and your GitHub data on your Mac; there's no server in between and no
> account to create. Anonymous usage statistics can be turned off.
>
> Try every feature with sample data, no GitHub account needed. Your own organization is free for 14
> days, then US$19.99 / €19.99 once, no subscription. Requires macOS 26 or later; works with
> organizations on github.com, including GitHub Enterprise Cloud.

### MacUpdate description (HTML allowed; no prices or promo wording)

```html
<p>Whoships shows a GitHub organization's pull requests, CI and delivery metrics on your Mac, in desktop widgets, the menu bar and a dashboard behind your windows.</p>
<h5>Features</h5>
<ul>
<li>Pull requests waiting for your review, including team review requests</li>
<li>Your PRs with failed CI and the reason: tests, lint, build, timeout, out of disk, out of memory, network and more</li>
<li>CI failing on main, force pushes, and merges that skipped review</li>
<li>Who is working on what, and flow health: stale PRs, review bottlenecks, oversized PRs</li>
<li>DORA metrics: deploy frequency, lead time, change failure rate, time to restore</li>
<li>Dependabot, code scanning and secret scanning alerts; flaky workflows and runner queue time</li>
<li>Widgets in every size up to extra large, a menu bar count, and a desktop-level dashboard</li>
<li>Read-only: talks to GitHub directly from your Mac, no server, sign-in kept in the keychain</li>
<li>Try it with sample data without a GitHub account</li>
</ul>
```

**Version changes (1.1.2):**

```html
<h5>Added</h5>
<ul><li>Settings › General: Share anonymous usage statistics (never GitHub data; can be turned off)</li></ul>
```

### Mac & These "Why should we pick it?" (≤1,500): rewrite in your own voice

> I lead a small team and kept a dozen GitHub tabs open to answer two questions: what needs my
> review, and is main green? Whoships answers them on the desktop. It's a proper Mac app: SwiftUI
> widgets in every size up to extra large, a count in the menu bar, and a dashboard that sits on the
> wallpaper behind your windows, like a live wallpaper for your organization. When CI fails it tells
> you why from the job log, and it measures DORA metrics from GitHub data alone. It only reads,
> talks to GitHub straight from the Mac, and has no server or account. "Try with sample data" shows
> everything in a minute, without a GitHub account. Pay once, no subscription.

*(Replace the first sentence with your real reason; their editors try each app and write their own
take, so a personal reason matters more than features.)*

### Alternatives / competitors

- **Mac apps:** Trailer, Gitify, PullBar, GitBar
- **Platforms:** LinearB, Swarmia, Raycast GitHub extension
- AlternativeTo and SaaSHub: all of the above. MacPip (≤120): `Trailer, Gitify, PullBar, LinearB,
  Swarmia`. Dock Gallery (≤200): all seven.

### Tags

github, pull-requests, code-review, ci-cd, github-actions, dora-metrics, devops,
engineering-management, developer-tools, menu-bar, widgets, macos

## Site by site

### 1. AlternativeTo: **clean URL**
- **Where:** signed in, top-right menu › Suggest new application. https://alternativeto.net/faq/
- **Fields:** official website `https://whoships.app/`; platform Mac; license Commercial; the 700
  description; tags above; alternatives: all seven; icon square PNG ≥280×280, transparent
  (`src/assets/icon.png` is 512×512).
- **Rules:** English only; no links, emails or UTM anywhere; links are nofollow. Paid priority review
  (1–2 business days, price shown at checkout) doesn't guarantee approval.
- **After approval:** developer access needs an address at whoships.app (see SaaSHub). Then add
  Whoships as an alternative on each competitor's page.

### 2. MacUpdate
- **Where:** https://www.macupdate.com/content/submit (MacUpdate account). Guidelines:
  https://www.macupdate.com/help/submit-app
- **Fields:** App name `Whoships` (no subtitle); download URL `https://whoships.app/download`;
  product page `https://whoships.app/?utm_source=macupdate&utm_campaign=directory`; price 19.99
  (full price); short description: the ≤75 no-name tagline; description and version changes: the
  HTML above; system requirements `macOS 26 or later`.
- **Category:** Developer Tools › Source Code Management.
- **Rules:** the version must match the app (1.1.2); manual review. Images: unknown limits; use the
  2880×1800 screenshots in `Whoships/app-store/screenshots/`.

### 3. MacPip
- **Where:** https://macpip.com/submit
- **Choose:** "Just list it" (free, followed link) now. For launch week either pay $19.99 for a
  featured launch on Mon 25 Jan (no badge needed) or take a free launch day, which needs the MacPip
  badge on whoships.app before and after the day (free days are booked until 14 Jan).
- **Fields:** app link `https://whoships.app/?utm_source=macpip&utm_campaign=directory`; name
  (≤30) `Whoships`; tagline (≤90) the 85-character one; categories Developer Tools + Menu Bar +
  Productivity; price label (≤40) `$19.99 once, 14-day free trial`; amount `19.99`; payment
  one-time; maker Dmitry Skorinko; icon 1024×1024
  (`Whoships/App/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png`); screenshots 3–6 at 2880×1800 (the five App Store ones); requires macOS 26
  Tahoe or later; runs on Apple silicon and Intel; notarized yes; built with Native; languages:
  the 11; description (≤800, no links) the 800 version; buy URL `https://whoships.app/buy/`;
  alternatives (≤120) above; private download link for the reviewer `https://whoships.app/download`
  plus "Try with sample data".
- Ignore the page's "submit with your AI agent" option.

### 4. Dock Gallery
- **Where:** https://dock.gallery/submit (sign in with GitHub or email). Guidelines: /guidelines
- **Needs first:** the "Curated on Dock.Gallery" badge on a public page of whoships.app, followed
  link, kept up (checked daily). Mailkin shows it on the home and press pages; ask Claude to add it
  to Whoships the same way.
- **Fields:** website `https://whoships.app/?utm_source=dockgallery&utm_campaign=directory`; badge
  page; name `Whoships`; tagline (≤90) the 85-character one; category Developer Tools; pricing
  Free trial (or One-time); minimum macOS 26; Universal; distribution Direct download; download URL
  `https://whoships.app/download`; short description (≤280) the 280 version; alternatives (≤200)
  all seven; launch checkbox: tick it only if you want the weekly vote in launch week.
- **Images:** taken from the site (icon ≥512, two screenshots ≥1200 wide): already true.

### 5. Mac & These
- **Where:** https://macandthese.com/submit
- **Fields:** name; website `https://whoships.app/?utm_source=macandthese&utm_campaign=directory`;
  Mac App Store link: leave empty; tagline (≤120) the 85-character one; price Pay once; "Why should
  we pick it?" the text above in your words; your name and email.
- If they pick it they email you first; silence means no.

### 6. SaaSHub
- **Where:** https://www.saashub.com/submit (sign in). Submit personally: their page forbids agents.
- **Needs first:** an address at whoships.app (Cloudflare Email Routing, e.g. `hello@whoships.app` →
  your iCloud address) to verify, which gives priority; re-verify every 3 months.
- **Fields:** URL `https://whoships.app/`; categories: Developer Tools, Code Review, Engineering
  Analytics, GitHub Tools (pick the closest they offer); competitors: all seven (without them the
  submission goes to the bottom of the queue); then the 700 description and tags.

### 7. G2 (Capterra, GetApp, Software Advice)
- **Where:** https://www.g2.com/products/new, then claim the profile in my.G2. G2 now runs the
  Capterra, GetApp and Software Advice listings from the same profile editor.
- **Rules:** B2B only (fits: engineering teams), no beta, name must match the site (`Whoships`, no
  ™). Verification 3–5 business days, claim 1–3.
- **Fields:** product name; logo (512 PNG); languages: the 11; software type Desktop (Mac);
  licensing One-time; seller Dmitry Skorinko, domain whoships.app, founded 2026, company size 1,
  location; seller description "Independent Mac developer making focused tools for macOS.";
  description: the long version; screenshots: the five; target buyers: software development,
  engineering managers, companies of 1–200 employees. Categories: whatever of "Software Development
  Analytics", "Value Stream Management", "Code Review" lists Whoships' features in its criteria.
- **Unknown:** whether Capterra accepts desktop-only apps; check inside my.G2.

### 8. SourceForge
- **Where:** https://sourceforge.net/software/vendors/new (search first; claim if it exists).
- **Fields:** company Dmitry Skorinko, website, year 2026, location; software title `Whoships`;
  logo; description: the long version; audience "Engineering managers, staff engineers and CTOs of
  teams using GitHub". Phone number: their form asks; skip it if optional.
- Ignore the paid-plan upsell.

### 9. StackShare
- **Where:** https://stackshare.io/tools/new (GitHub or Google sign-in).
- **Fields:** name, website `https://whoships.app/?utm_source=stackshare&utm_campaign=directory`,
  category Code Review (alternatives: Continuous Integration), the 700 description. Form limits
  unknown.

### 10. Indie Hackers
- **Where:** https://www.indiehackers.com/products/new (signed in, same account as Mailkin).
- **Fields:** the 60 tagline, the long description, business model "One-time purchase", type
  "Mac app", for "Developers / engineering teams". Revenue: optional; only connect it if you want
  it public.

### 11. Launching Next
- **Where:** https://www.launchingnext.com/submit/
- **Fields:** name; URL with `utm_source=launchingnext&utm_campaign=directory`; headline (5–8
  words) above; description (≤2,500): the long version; tags (5–10): github, developer tools, code
  review, ci/cd, dora metrics, macos, engineering management; type Bootstrapped; marketing spend: the
  lowest bucket.

### 12. FileHorse (Mac)
- **Where:** https://mac.filehorse.com/submit/ (contact form; say you're the developer).
- **Send:** name and version 1.1.2; website; installer link `https://whoships.app/download`; license
  Trial; icon 256×256; screenshots; the long description. They mirror the installer and scan it
  with VirusTotal; mirrored copies won't update themselves until the app's Sparkle update runs.

### 13–16. Launch-week sites

DevHunt, Peerlist, Uneed: details and links in [launch-kit.md](launch-kit.md) › Developer launch
platforms; use the 60 tagline and the 700 description. Microlaunch ($39 Launch Pro), Fazier ($29 Lite
or the free 30-day queue with a backlink) and TinyLaunch ($39 premium or the free queue) are optional
extras for the same week; same copy.
