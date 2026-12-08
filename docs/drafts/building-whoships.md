# Fact sheet for the technical post (write the post yourself)

Use this only as a list of facts for a post you write by hand. It will be linked from Show HN, where
AI-written text gets called out. Working title ideas: "What I learned reading a GitHub org from a Mac
widget", "Explaining CI failures from job logs", "DORA metrics without a server".

All facts are from the Whoships README and code (`Packages/WhoshipsCore`), as of 1.1.2 (30).

## Architecture

- Native macOS app (SwiftUI) plus a WidgetKit extension; a local Swift package `WhoshipsCore`
  (GitHub client, datasets, watchers, CI failure classifier, shared store) and `WhoshipsUI` (cards
  shared by widgets, dashboard and menu bar).
- Only the app talks to GitHub. Each refresh writes one JSON snapshot per watcher into the App Group
  container and reloads widget timelines; the widget and the desktop dashboard only read snapshots.
- The desktop dashboard is a borderless window per display at desktop level, like a live wallpaper,
  above or below the desktop icons.
- `whoships-cli` runs the watchers from the terminal; `WhoshipsRender` draws widget layouts to PNG
  (also used for the website's images in 11 languages).

## Sign-in and access

- GitHub OAuth App with device flow (client ID built in); or a classic token with `repo`, `read:org`,
  `read:user`. Token in the login keychain.
- Organizations that restrict OAuth apps hide private repos without an error, so every watcher would
  read "all quiet". Whoships checks access first (OAuth app approval, SAML SSO, IP allow list, or no
  repos visible), pauses, says why, and re-checks every two minutes.

## API budget

- Everything runs inside GitHub's 5,000 points/requests an hour. One full refresh of all watchers on
  a 5-repo org costs about 75 GraphQL points and 20 REST requests; with refresh tiers of 3, 15 and 60
  minutes that's roughly 400 points an hour.
- REST calls use ETags, so unchanged resources cost nothing. Heavier tiers pause when the remaining
  budget runs low. Repos with no pushes for 60 days are skipped; "all repositories" mode stops at 100.

## CI failure reasons

- From the check's conclusion, then the failed step's name, then the tail of the job log: tests,
  lint, type check, build, security scan, deploy, migrations, timeout, cancelled, out of disk, out of
  memory, network, merge conflict, access denied, invalid workflow, needs approval, runner problem.
- Each job log is downloaded once and the result cached.

## DORA from GitHub data

- Deploys: GitHub Deployments to a production environment when a repo uses them, else releases, else
  merges into a production branch (`main`, `master`, `production`, `prod`, `release/*` by default).
- Lead time: first commit of a PR merged to the default branch → first deploy at or after the merge
  that succeeded.
- A deploy fails when a hotfix or revert lands within 24 hours after it (hotfix branch, label or title
  pattern), or when the deployment itself failed; time to restore runs to the fix or next good deploy.
- Bands: deploys/week ≥7 elite, ≥1 high, ≥0.25 medium; lead time <1 day, <1 week, <30 days; failure
  rate ≤5%, ≤10%, ≤15%; restore <1 hour, <1 day, <1 week. Over the last 30 days.

## Flaky workflows

- Flaky when, within a week, at least two runs passed only after failing: the same commit failed and
  passed, or a re-run attempt succeeded. Five or more is a warning.

## What you could add from your own experience

- Why you built it (the tabs, the missed review).
- What surprised you about GitHub's API (empty lists under OAuth restrictions, GraphQL vs REST costs,
  rate limits).
- What was hard about WidgetKit and a desktop-level window.
- What it doesn't do yet: one organization at a time, no GitHub Enterprise Server.
