# Dividend Dashboard

A small dashboard for your dividend ETFs, funds and stocks that runs on your own
computer and opens in your web browser. It pulls free Yahoo Finance data, needs
no API key or account, and uses only Python's standard library, so there's
nothing extra to install (and nothing for Windows Smart App Control to block).
You can also try a read-only live demo with a sample portfolio, online on Render.

[:material-play-circle: Try it live](https://dividend-dashboard-demo-979i.onrender.com/){ .md-button .md-button--primary target=_blank rel=noopener }
[:material-download: Download](https://github.com/trader-larry/dividend-dashboard/releases/latest){ .md-button target=_blank rel=noopener }
[:fontawesome-brands-github: View on GitHub](https://github.com/trader-larry/dividend-dashboard){ .md-button target=_blank rel=noopener }
[:material-rocket-launch: Get started](getting-started.md){ .md-button }

!!! info "About the live demo"
    The live version uses **demo data**: a sample portfolio of 26 well-known
    dividend ETFs and stocks, not my holdings or yours. It's read-only, so
    editing and importing are turned off. Prices come from Yahoo Finance's free
    data, refreshed every few hours, so they may be delayed or sometimes
    unavailable. Nothing shown is investment advice. It runs on Render's free
    plan, which sleeps when nobody has visited for a while, so the first visit
    after a break takes about a minute while it wakes up and loads prices.

![Dividend Dashboard in dark theme, showing summary cards above the main table of holdings](../../assets/images/dividend-dashboard/overview.webp){ .screenshot }

## Latest release

**[v1.1.0](https://github.com/trader-larry/dividend-dashboard/releases/tag/v1.1.0){ target=_blank rel=noopener }**, released December 27, 2026. Get
`dividend-dashboard-v1.1.0.zip` (113 KB) under **Assets** on the
[latest release](https://github.com/trader-larry/dividend-dashboard/releases/latest){ target=_blank rel=noopener } page. You don't need git or a GitHub account.
Then follow [Getting started](getting-started.md), or [Updating](getting-started.md#updating) if you already have it.

What's new in v1.1.0:

- **Calendar tab:** ex-dividend and pay dates now have their own tab, with a
  full-size month calendar that shows the estimated cash for each holding and
  each pay day. Switch between all dates, ex-dividend dates or pay dates.
- **Table of every date:** below the calendar, for the month you're viewing, the
  next 30 or 90 days, or the next 12 months. You can export it to CSV.
- **More room for your holdings:** the income chart and small dates panel that sat
  above the tabs are gone, so the main table starts near the top of the page.
  Income by month is still on the Monthly projections and Summary tabs.

??? note "v1.0.1, easier start on Windows"
    - **Easier start on Windows:** double-click `server.py`. Windows Smart App
      Control doesn't block it the way it can block `run_windows.bat` from a
      downloaded zip, and the window stays open if something goes wrong at startup
      so you can read the message.
    - **Update steps on every release page:** the update notice now links to a
      release page that starts with five numbered steps for updating.

??? note "v1.0.0, the first downloadable release"
    - **Planning tab:** try what-if allocations, lock a position's dollar amount
      and spread the rest over the other rows.
    - **Summary tab:** a one-page snapshot you can save as a PNG or PDF.
    - **Holdings by size** panel on the Holdings & performance tab.
    - **Money market funds** (e.g. FDRXX) counted as interest, with Yahoo's 7-day yield.
    - **Research:** clickable holdings badges below the symbol field.
    - **Read-only demo mode** for hosting on Render.
    - **Update notice:** a banner tells you when a newer version is out.

See the [full release notes](https://github.com/trader-larry/dividend-dashboard/releases){ target=_blank rel=noopener } for every change.

## Why I built it

I wanted one page that I can customize to fit what I am looking for about my dividend
holdings: how much income to expect each month, when the next ex-dividend dates
are, which funds overlap, and whether a high yield is hiding a falling price, etc.
Brokers spread that across many screens, and most tools want an account or a
paid API key. This one keeps my holdings on my own machine.

## At a glance

| | |
|---|---|
| **Runs on** | Windows, macOS, Linux (Python 3.9 or newer), or as a read-only demo on [Render](getting-started.md#host-it-on-render-optional)'s free plan |
| **Latest version** | [v1.1.0](https://github.com/trader-larry/dividend-dashboard/releases/tag/v1.1.0){ target=_blank rel=noopener }, December 27, 2026 ([download](https://github.com/trader-larry/dividend-dashboard/releases/latest){ target=_blank rel=noopener }) |
| **Data** | Yahoo Finance, cached for 15 minutes; optional `yfinance` fallback |
| **Your holdings** | A plain `holdings.csv` you can edit in the page or in Excel |
| **Privacy** | Runs at `http://127.0.0.1:8765`; holdings never leave your computer |
| **Dependencies** | None beyond the Python standard library |
| **License** | MIT |

## Highlights

- **Portfolio tiles:** market value, annual and monthly income, yield, yield on
  cost, unrealized gain, weighted expense ratio and the next ex-dividend date.
- **Calendar:** a month view of upcoming ex-dividend and pay dates with estimated
  cash, plus a table of every date you can export to CSV.
- **Monthly projections:** the next 12 months of income, by month and by holding.
- **Strategy & overlap:** what each fund is exposed to, its options strategy, and
  how much your funds' top holdings overlap.
- **Symbol comparison and Research:** compare up to 10 tickers over 1M to Max,
  or look up any symbol you don't own yet.
- **Planning:** try what-if allocations across taxable and retirement accounts,
  lock exact dollar amounts and spread the rest, see the income they'd pay by
  month, and save them as scenarios to compare against what you own now.
- **Summary:** a one-page snapshot of the whole portfolio you can save as a PNG
  or PDF, with an option to hide dollar amounts before you share it.
- **Warning flags:** very high yield, recent dividend cut, possible NAV decay,
  high expense ratio and erratic payouts.
- **Works across computers:** share one holdings file through a cloud folder, or
  export and import with a preview of every change.

See the full [feature tour](features.md) or the [screenshots](screenshots.md).

!!! note
    This is for information only, not investment advice. Data comes from Yahoo
    Finance and can be delayed, estimated or wrong.
