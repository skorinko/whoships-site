# Whoships launch contacts

Newsletters, launch platforms, lists and press for the January 2027 launch (see
[launch-checklist.md](launch-checklist.md)). Every route below was read on the outlet's own site on
**8 Dec 2026**; no email address is guessed. The Mac press routes come from Mailkin's verified sheet
(`~/Mailkin/mailkin-site/docs/press-contacts.md`, checked 4 Dec 2026). Nothing has been sent.

**How to use it**

- One personal email at a time, with one line on why this writer. Offer a key up front, link the
  press kit and the video, attach nothing.
- Links: `https://whoships.app/?utm_source=<outlet>&utm_campaign=launch-jan27`. Lists and directories
  that forbid tracking parameters (AlternativeTo, awesome-mac, awesome-macOS, awesome-devops) get the
  clean URL.
- Fill in **Status**: `sent DD.MM`, `replied`, `key sent`, `covered <link>`, `declined`.
- Keys: `node tools/comp-key.mjs --env live --app whoships --outlet "…" --email …` in
  `~/Workers/license-worker`. It's recorded as a press key (`--list` shows them) and reported to
  PostHog as `comp_key_issued`, never as a sale.

## Free routes

| Priority | Channel | Type | Route | Source | Notes | When | Status |
|---|---|---|---|---|---|---|---|
| 1 | Show HN | Community | news.ycombinator.com/submit | https://news.ycombinator.com/showhn.html | Must be tryable without signups (the trial download and sample data count). Hand-written text only. | Wed 27 Jan | |
| 2 | Console.dev | Newsletter | hello@console.dev | https://console.dev/selection-criteria | Weekly (Thursdays), 2–3 tools reviewed against a checklist; must be tryable "without speaking to anyone". No sponsored reviews. Not the beta list (GA products aren't eligible there). Lead time unconfirmed. | Email Mon 18 Jan for 28 Jan | |
| 3 | Product Hunt | Launch | Scheduled post | Mailkin launch-kit.md › Product Hunt (rules read 4 Dec) | Schedule up to 30 days ahead; goes live 00:01 PT. | Tue 26 Jan | |
| 4 | Peerlist Launchpad | Launch | Launch button on Launchpad | https://help.peerlist.io/individual/launchpad/frequently-asked-questions-about-spotlight-by-peerlist | Weeks open Mondays; verified individual profile needed. Cost and backlink rules unconfirmed. | Mon 25 Jan | |
| 5 | awesome-mac | List | Pull request | github.com/jaywcjlove/awesome-mac (docs/CONTRIBUTING.md) | Alphabetical, one sentence, no FREE/OSS badge for paid apps; sync README, README-zh/-ja/-ko. Sections: Developer Utilities or Version Control (Gitbar is there). | Fri 29 Jan | |
| 6 | awesome-macOS | List | Pull request with their template | github.com/iCHAIT/awesome-macOS (.github/contributing.md) | Commercial apps need a free trial; no Electron; no tracking parameters; description ends with a period. Slow merges. | Fri 29 Jan | |
| 7 | AlternativeTo | Directory | "Suggest new application" (signed in) | https://alternativeto.net/faq/ | Commercial license; queue of thousands, paid priority review optional; no UTM, no links in the description. | December | |
| 8 | DEV.to / Hashnode | Article | Your own post | https://dev.to/terms (s. 11), https://hashnode.com/code-of-conduct | Not mainly promotional: the technical article, Whoships mentioned. | Week of 1 Feb | |
| 9 | Changelog News | Newsletter | Form at changelog.com/news/submit (sign-in) | https://changelog.com/news/submit | Own work encouraged, but no commercial products: submit the technical article only. | Week of 1 Feb | |
| 10 | iOS Dev Weekly | Newsletter | suggest.iosdevweekly.com | https://suggest.iosdevweekly.com/ | Apple developers; has a Tools section. Suggest the technical article. | Fri 29 Jan | |
| 11 | SRE Weekly | Newsletter | lex@sreweekly.com (printed on the sponsorship page), or reply to an issue | https://sreweekly.com/about/ | No pre-release content; human-written submissions. Only the post-launch article (CI failures, DORA). | After launch | |
| 12 | Michael Tsai | Blog | mjt@mjtsai.com | https://mjtsai.com/blog/about/ | Mac developer who links to posts, not products: send the technical article. | After launch | |
| 13 | MacStories (John Voorhees) | Press | voorhees@macstories.net | https://www.macstories.net/about/ | Only covers apps they've tested: offer the key first. | Tue 19 Jan | |
| 14 | Six Colors (Jason Snell) | Press | jsnell@sixcolors.com | https://sixcolors.com/jason/ | Optional, low fit. | Tue 19 Jan | |
| 15 | Indie Dev Monday | Newsletter | Subscribe, then reply to an issue | https://www.indiedevmonday.com/about | Irregular lately (last issue 17 Aug 2026). | Any time | |
| — | SaaSHub | Directory | Form at saashub.com/services/submit | https://www.saashub.com/services/submit | Needs an email on whoships.app to verify; list competitors or it goes to the back of the queue. | December, if you set up a whoships.app address | |
| — | The Changelog (podcast) | Podcast | Request form at changelog.com/request | https://changelog.com/request | Long shot; after launch with real numbers. | After launch | |

## Paid routes (only if launch numbers justify them)

| Channel | Route | Source | Cost and notes |
|---|---|---|---|
| DevHunt | Submit, then buy the launch week | https://devhunt.org/faq | $49 one-time: choose the week, Tuesday newsletter, dofollow link. Boosts $99–$199. Free listing has no launch week. **Recommended.** |
| Uneed | "Skip the line" at uneed.best/submit-a-tool | https://www.uneed.best/pricing | $39.99, you choose the day; $19.99 fast-track (~14 days). Free line paused until 1 Jan. |
| iOS Dev Weekly sponsorship | newsletter@iosdevweekly.com | https://iosdevweekly.com/sponsorship | €2,500 per issue; 22 and 29 Jan were free on 8 Dec. |
| TLDR Dev / TLDR DevOps | advertise.tldr.tech | https://advertise.tldr.tech/ | Custom quote; 480K / 370K subscribers. No free route found. |
| Pointer | Sponsorship form | https://www.pointer.io/sponsorship | Engineering leaders, 60K+. Sponsorship only. |
| Leadership in Tech | Media kit (bonobopress.com/media-kit) | https://leadershipintech.com/ | Engineering managers, ~28K. Sponsorship only. |

## Not suitable

- **Lobsters:** invite-only; new accounts (first 70 days) can't post self-promotion; commercial
  promotion is flagged as spam.
- **Fosstodon:** forbids commercial promotion. Post from a general Mastodon instance instead.
- **OpenAlternative:** open-source apps only.
- **awesome-devops:** tools without a public repo need a domain at least 6 months old; whoships.app
  isn't until about May 2027.
- **Consumer Apple news** (9to5Mac, MacRumors, AppleInsider, TidBITS): a GitHub dashboard isn't their
  beat. Skip unless Whoships gets HN traction.
- **Engineering Enablement (DX):** DX sells developer-productivity metrics; effectively a competitor.
- **Software Lead Weekly, Hacker Newsletter, DevOps Weekly:** no submission route (Hacker Newsletter
  picks from HN, so a good Show HN is the way in).

## Pitches

### Console.dev (Mon 18 Jan)

**Subject:** Whoships: a GitHub organization dashboard for the Mac desktop

> Hi,
>
> I'm Dmitry, an independent Mac developer. Whoships is a native Mac app that shows one GitHub
> organization's pull requests, CI and delivery numbers in widgets, the menu bar and a dashboard
> behind your windows. It launches on 26 January.
>
> What might interest your readers: it works out why a CI run failed from the failed step and the job
> log, measures the four DORA metrics from GitHub data alone, and does it all from the Mac with the
> user's own sign-in: read-only, no server, no account.
>
> You can try it without talking to anyone: download from https://whoships.app/?utm_source=console&utm_campaign=launch-jan27,
> click "Try with sample data", or sign in with GitHub for a free 14-day trial. After that it's
> €19.99 once. Press kit: https://whoships.app/press/. Happy to send a license key.
>
> Dmitry

### MacStories (Tue 19 Jan)

Write it yourself in your own words: why you built it, the Mac-native parts (extra large widget,
desktop-level dashboard, menu bar), and a license key. One line on why John: their coverage of
developer and productivity apps they've tested themselves.
