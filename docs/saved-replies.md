# Saved replies

For launch-week comments and support email. Adapt each one to the question; never paste one
unchanged into a thread where it doesn't fit, and never on Hacker News (write HN replies yourself).
Facts must match `src/_data/site.js`, the FAQ and the app's README.

## Why macOS 26 only?

> Whoships needs macOS 26 or later; there's no version for older macOS. [Add the real reason in one
> sentence, e.g. which widget or SwiftUI feature it depends on.]

## It shows nothing / "Waiting for your organization to approve Whoships"

> Your organization restricts OAuth apps, so GitHub hides its private repositories from Whoships
> until an owner approves it (GitHub returns empty lists, not an error, which is why Whoships pauses
> instead of showing "all quiet"). On the waiting screen, click Open Whoships on GitHub to request
> access, and send an owner the message from Copy message for an owner. Or use a classic personal
> access token with `repo`, `read:org` and `read:user`, which the approval doesn't affect.
> Step by step: https://whoships.app/guides/github-org-approve-oauth-app/

## Why does it ask for the `repo` scope? Can it change my code?

> It only reads. `repo` is GitHub's only way to give an OAuth app read access to private
> repositories; there's no read-only version of that scope. Whoships never comments, approves,
> merges, pushes or changes settings, and what it reads stays on your Mac.

## Why not a GitHub App with fine-grained permissions?

> A GitHub App has to be installed on the organization by an owner, and it would see the whole
> organization. Whoships signs in as you instead, so it sees exactly what you can see on GitHub, and
> there's nothing to install in the organization.

## Does it send my data anywhere?

> Your GitHub data and sign-in never leave your Mac: only the app talks to GitHub, and there's no
> server of mine in between. The app sends anonymous usage statistics (a random ID, versions, which
> features are used), never anything from GitHub, and you can turn them off in Settings › General ›
> Share anonymous usage statistics. Details: https://whoships.app/privacy/

## Is this a tool to monitor developers?

> No. It shows the same branches, pull requests and runs anyone in the organization can already see
> on GitHub, gathered in one place. Active people is labelled as activity, not performance, and
> Whoships keeps no history of individuals. Most people use it for their own review queue and for
> spotting stuck pull requests.

## GitHub Enterprise Server? Several organizations? GitLab?

> Not yet. Whoships works with organizations on github.com, including GitHub Enterprise Cloud, one
> organization at a time (you can switch in Settings). Enterprise Server and GitLab aren't supported.
> Which one do you need? It helps me decide what comes next.

## Windows, Linux, iPhone?

> Mac only, macOS 26 or later. The widgets and the desktop dashboard are the whole point, so it's
> built for the Mac.

## How does it measure DORA metrics without access to our deploys?

> From GitHub: Deployments to a production environment when a repository has them, else releases,
> else merges to a production branch. A deploy counts as failed when a hotfix or revert lands within
> 24 hours. Branch, environment and hotfix patterns are in Settings › Rules. It's a good estimate,
> not incident-tracker precision: https://whoships.app/guides/dora-metrics-github/

## Will it eat my API rate limit?

> About 400 of GitHub's 5,000 points an hour for a typical organization. REST calls use ETags, so
> unchanged data costs nothing, and the hourly watchers pause if the remaining budget runs low.

## Why a one-time purchase? Team licenses?

> €19.99 / US$19.99 once after a 14-day trial, because there's no server for me to run. A license is
> per person and covers the Macs you use. There's no team plan yet; if you'd like one for your team,
> email me at macapps.support@icloud.com.

## App Store or direct download?

> Same app and price. The direct version (from whoships.app) updates itself and gets a license key by
> email; the App Store version updates through the App Store. Purchases don't move between the two.

## Refund

> Direct purchases: full refund within 14 days, for any reason, including your organization not
> approving Whoships. Reply with the email you bought with. App Store purchases are refunded by Apple
> at reportaproblem.apple.com.

## Press or creator asking for a key

> Thanks! Here's a license key for the direct version: `<KEY>` (download at
> https://whoships.app/download). Press kit with screenshots and facts: https://whoships.app/press/.
> "Try with sample data" shows everything without connecting a real organization. Happy to answer
> anything.

Issue the key through the license Worker, so it's recorded as a press key and never counts as a
sale: `node tools/comp-key.mjs --env live --app whoships --outlet "…" --email …` in
`~/Workers/license-worker` (add `--send` to email it with the Whoships license email).
