# Scheduled dashboards on GitHub Pages

GitHub Pages only serves static files: it can't run Python. A dashboard can
still show fresh market data there if a **scheduled GitHub Action** does the
Python work on a timer and saves the results as plain files that the page reads.
Instead of a server running all day (as on Render), the computing happens in a
short burst once a day.

The example I looked at is Will Hu's
[market_dashboard](https://github.com/traderwillhu/market_dashboard){ target=_blank rel=noopener }.
I checked its files on November 28, 2026, and the names below match the repo.

## How it works

1. **A scheduled job fetches the data.** The workflow
   `.github/workflows/refresh_data.yml` runs on weekdays. It installs Python,
   runs `scripts/build_data.py --out-dir data`, and fetches prices with
   `yfinance` and an economic calendar with `investpy`. The script writes
   `data/snapshot.json`, `data/events.json`, `data/meta.json` and one chart
   image per ticker in `data/charts/*.png` (about 140 of them).
2. **The repo is the database.** The same job commits the new files in `data/`
   back to the repo as `github-actions[bot]`, but only if something changed.
3. **The page is plain HTML and JavaScript.** `index.html` loads the three JSON
   files with `fetch('data/snapshot.json')` and so on, then draws the tables in
   the browser. The live charts and the economic calendar are TradingView
   embeds.

A second workflow, `static.yml`, publishes the repo to GitHub Pages when
`main` changes.

Here is the heart of the refresh job, trimmed:

```yaml
on:
  schedule:
    - cron: '20 20 * * 1-5'   # 20:20 UTC, Monday to Friday
  workflow_dispatch:          # adds a "Run workflow" button

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: '3.11'
      - run: pip install -r requirements.txt
      - run: python scripts/build_data.py --out-dir data
      - run: |
          git config user.name "github-actions[bot]"
          git config user.email "github-actions[bot]@users.noreply.github.com"
          git add data/
          git diff --staged --quiet || (git commit -m "chore: refresh dashboard data [automated]" && git push)
```

## Why it beats Render for a scheduled dashboard

- **No cold start.** The data is already built and waiting as files, so the
  numbers show up right away. Render's free plan sleeps after a while with no
  visitors, and the first visit after that takes 30 seconds to a minute while
  the Python server wakes up. The page isn't fully instant, though:
  TradingView embeds still take a moment to load their charts.
- **No server to keep running.** For data that only changes once a day, such
  as an end-of-day snapshot, an always-on server is wasted. Actions runs the
  script for a few minutes and stops.
- **Secret API keys stay secret.** If the script needs a key, such as a broker
  or paid data API, store it under **Settings → Secrets and variables →
  Actions** and pass it to the step as `${{ secrets.MY_KEY }}`. Only the job
  sees it; the public page only ever gets the finished JSON. (This repo doesn't
  need any keys, since Yahoo Finance is free.)
- **It costs nothing on a public repo.** Actions minutes are free for public
  repos. Private repos get a monthly quota of free minutes, then pay per
  minute, and GitHub Pages from a private repo needs a paid plan.

## When I'd still need Render

The pattern only fits data that updates on a predictable schedule, such as
hourly or once a day after the close. A live backend like Render is still
needed for:

- **Anything the visitor asks for.** For example, typing any ticker into a
  search box and having Python fetch it on demand. A static site can only show
  what was built ahead of time.
- **Updates more often than every few minutes.** Scheduled Actions can run at
  most every 5 minutes and don't keep that pace reliably, so they're no good
  for streaming or near real-time quotes.
- **Accounts or private data.** Everything the job commits is public on a
  public repo and its Pages site, so anyone can open the JSON files directly.

For my Render apps, such as [Market Theme Map](../projects/market-theme-map/index.md),
this would work if a once-a-day or hourly snapshot is enough. I'd lose the
"look up anything" part but drop the cold start and the server.

## Catches to plan for

!!! warning "Schedules run late, and they're in UTC"
    Scheduled jobs often start several minutes late, sometimes an hour or more
    at busy times, and a run can be skipped entirely. Avoid the top of the hour,
    which is the busiest. market_dashboard shows this: with its cron set to
    `20 21 * * 1-5` (21:20 UTC), its data commits on March 3 to 5, 2026 landed
    between 21:50 and 21:54 UTC, about half an hour late.

    The cron time is always UTC, so it shifts against New York time when
    daylight saving starts and ends. The repo's history shows the cron being
    changed four times in ten days, the last one on March 10, 2026, two days
    after daylight saving started: from 21:20 to 20:20 UTC to keep it at
    4:20 PM EDT. Its README still says "16:30 US Eastern". When daylight
    saving ends in November, `20 20 * * 1-5` becomes **3:20 PM EST**, which is
    before the 4:00 PM close, so the "end of day" snapshot is really
    mid-afternoon until someone edits it again.

    Fixes: pick a UTC time that's after the close in both seasons, such as
    `30 21 * * 1-5` (5:30 PM EDT, 4:30 PM EST). Or list two cron times and
    have the script exit early unless it's the right hour in
    `America/New_York`.

!!! warning "Schedules switch off after 60 days without activity"
    On a public repo, GitHub disables scheduled workflows after 60 days with
    no activity in the repo, and the data quietly stops updating while the
    page keeps showing the last snapshot. Don't count on the bot's own data
    commits to keep it alive. You can turn the workflow back on under the
    **Actions** tab.

    Data can also stop for other reasons, so it's worth checking now and
    then. market_dashboard has no data commits after March 10, 2026, the same
    day its workflow was last edited. That's too soon to be the 60-day pause,
    so the job is more likely failing or was turned off. I can't see its
    Actions history to tell which.

    Fixes: show the "last updated" time on the page (the repo writes one as
    `built_at` in `snapshot.json`), turn on email for failed workflow runs, and push a real
    change now and then.

!!! warning "A bot push doesn't start another workflow"
    A push made with the built-in `GITHUB_TOKEN` doesn't trigger other
    workflows, so a separate "deploy to Pages on push" workflow won't run
    after the data commit. Either set **Settings → Pages → Source** to
    **Deploy from a branch** (`main`, `/ (root)`), which publishes every
    commit on its own, or do the build and the Pages deploy in the same
    scheduled workflow.

!!! warning "The repo keeps growing"
    Git keeps every old version, so committing about 140 new PNGs every
    weekday makes the repo bigger and slower to clone over time. Options:
    draw the charts in the browser from JSON instead of saving images, keep
    the generated files on a separate branch that's reset each run, or skip
    git entirely and upload the built site with `actions/upload-pages-artifact`
    and `actions/deploy-pages` straight from the scheduled job.

!!! tip "Handy for testing"
    `workflow_dispatch` adds a **Run workflow** button on the Actions tab, so
    the job can be run by hand without waiting for the schedule. Run it once
    before the first deploy so `data/` isn't empty.
