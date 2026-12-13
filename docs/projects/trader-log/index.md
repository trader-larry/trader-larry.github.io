# Trader-Log

A free Windows app (with the ability to also run on a Mac) for options and stock traders that I also use for my
own trading. No APi needed to run, and it has no live access to any broker accounts for added security reasons.
A user imports their trade history from a broker's CSV exports, auto-merges
separate option legs into one spread per trade, and turns them into a P&L
calendar, daily to yearly reports and recaps, and breakdowns by symbol,
strategy, tag and dividend income. Only some trade types auto-merge, while other 
types are listed on the main Dashboard and in an Open Positions Report that can be merged with a few 
clicks of a mouse. Everything runs on your own PC(Mac) and opens in your browser. 

NOTE: This trade logging/tracking app currently has no note-taking/journaling feature, which is by design. 

[:material-download: Download](https://github.com/trader-larry/trader-log/releases/latest){ .md-button .md-button--primary target=_blank rel=noopener }
[:fontawesome-brands-github: View on GitHub](https://github.com/trader-larry/trader-log){ .md-button target=_blank rel=noopener }
[:material-rocket-launch: Get started](getting-started.md){ .md-button }

!!! info "Demo data only"
    Every screenshot on these pages comes from the app's demo mode, filled with
    made-up trades in two pretend accounts (**Demo Brokerage** and **Demo IRA**),
    not my real trading.

![Account Performance page: the Trader-Log side menu, a cumulative net P&L curve for the year, win, loss, risk and efficiency stats, and the top strategies and symbols](../../assets/images/trader-log/overview.webp){ .screenshot }

## Latest release

**[v2.2.0](https://github.com/trader-larry/trader-log/releases/tag/v2.2.0){ target=_blank rel=noopener }**, released December 13, 2026.
Under **Assets** on the [latest release](https://github.com/trader-larry/trader-log/releases/latest){ target=_blank rel=noopener } page,
download `TraderLog-v2.2.0-windows.zip` (62 MB). Python and everything the app
uses are inside it, so there's nothing else to install, and you don't need git
or a GitHub account. Then follow [Getting started](getting-started.md).

What's new:

- **Runs on a Mac:** there's no packaged Mac app, but the code now runs on
  macOS. Double-click `TraderLog.command` and it sets itself up the first time,
  and an optional shortcut puts **Trader-Log** in Launchpad and the Dock. See
  [On a Mac](getting-started.md#on-a-mac). Thanks to
  [jbooker](https://github.com/jbooker){ target=_blank rel=noopener } for this one.
- **Expand merged trades on more pages:** the **+** on a merged spread now
  shows its legs on a day's page and a month's report page too, like on the
  Dashboard.

??? note "Earlier releases"
    - **v2.1.0** (December 13, 2026): a **Try the demo** button on the welcome
      screen and in Settings that opens a separate copy full of made-up trades,
      and two made-up Schwab CSVs to try an import with.
    - **v2.0.1 to v2.0.3** (December 12 and 13, 2026): a Quit button that saves
      and closes cleanly, a one-month calendar that fills the page, dark mode
      fixes on the Accounts page, and brighter side-menu icons.
    - **v2.0.0** (December 12, 2026), the first public release:
      - **A Windows app you download:** unzip it and double-click `TraderLog.exe`.
        A banner in the app tells you when a newer version is out.
      - **Welcome screen:** on first start, choose where to keep your data: on this
        PC, or in your own Google Drive to use the same journal on more than one PC.
      - **One owner per copy:** a Settings page to change your password, optional
        two-factor login with backup codes, and a password reset that proves you own
        the PC instead of needing an email.
      - **New look:** a side menu that folds down to icons, and on reports, **Download
        image**, **Download PDF** and a **Share view** that hides trade counts and
        your average and biggest wins and losses, so a screenshot is safe to post.

See the [full release notes](https://github.com/trader-larry/trader-log/releases){ target=_blank rel=noopener } for every change.

## Why I built it

<!-- Placeholder written for Larry: replace with your own story. -->

I wanted a place to store my trade executions and view the reports I wanted to see based on my trading strategies. I used commerically available trade tracking/journaling apps in the past, but any time an issue came up with importing a csv file not working, or wanting to see a specific report not available, the only solution was to submit a support request and wait to see what the response was. Once I started working on this app in late 2025, it allowed me to add customized reports to view whatever I wanted, without waiting to see whether it was going to be added or not. I originally hosted the app live on a server, and have since moved it to be run on a local pc/laptop, with the option to store the trade database in a personal Google Drive account so it can be accessed on a personal pc/laptop from anywhere with internet access. 

## At a glance

| | |
|---|---|
| **Runs on** | Windows, as a desktop app that opens in your browser at `127.0.0.1`. Also runs on a Mac from the code, with Python. |
| **Latest version** | [v2.2.0](https://github.com/trader-larry/trader-log/releases/tag/v2.2.0){ target=_blank rel=noopener }, December 13, 2026 ([download](https://github.com/trader-larry/trader-log/releases/latest){ target=_blank rel=noopener }) |
| **Brokers** | CSV imports from Fidelity, Schwab, tastytrade and E\*Trade, set up for the strategies I trade |
| **Trades** | Option spreads and iron condors, stock, and dividends |
| **Accounts** | Several accounts, viewed one at a time or combined |
| **Your data** | A database file on your PC, or in your own Google Drive. Nothing is sent anywhere, and it never logs in to your broker. |
| **Login** | One owner per copy: username and password, with optional two-factor login |
| **Built with** | Python, Flask, SQLite, pandas, Bootstrap and Chart.js |
| **License** | Free for personal, noncommercial use ([PolyForm Noncommercial 1.0.0](https://github.com/trader-larry/trader-log/blob/main/LICENSE.md){ target=_blank rel=noopener }) |

## Explore it

<div class="grid cards" markdown>

- :material-rocket-launch:{ .lg .middle } **Getting started**

  ---

  Download, unblock, extract and start the app, what to do if Windows warns you, and how to run it on a Mac.

  [:octicons-arrow-right-24: Getting started](getting-started.md)

- :material-swap-horizontal:{ .lg .middle } **How it works**

  ---

  Import a broker CSV, merge the legs into spreads, and tag them in bulk.

  [:octicons-arrow-right-24: How it works](how-it-works.md)

- :material-calendar-month:{ .lg .middle } **Calendar and daily review**

  ---

  A green and red P&L calendar, a page for each day, and open positions.

  [:octicons-arrow-right-24: Calendar and daily review](calendar.md)

- :material-chart-bar:{ .lg .middle } **Performance reports**

  ---

  Daily, weekly and monthly summaries, plus monthly and annual recaps.

  [:octicons-arrow-right-24: Performance reports](reports.md)

- :material-tag-multiple:{ .lg .middle } **Symbols, strategies and tags**

  ---

  Which tickers, setups and habits make money, with a drill-down for each.

  [:octicons-arrow-right-24: Symbols, strategies and tags](breakdowns.md)

- :material-cash-multiple:{ .lg .middle } **Dividends and income**

  ---

  Income holdings, monthly dividends against projections, and yield on cost.

  [:octicons-arrow-right-24: Dividends and income](dividends.md)

- :material-frequently-asked-questions:{ .lg .middle } **FAQ**

  ---

  Is it free? Where's my data? Which brokers work?

  [:octicons-arrow-right-24: FAQ](faq.md)

</div>

## Everything in one app

The app's own sitemap gives a sense of its size: trading activity, 10+ reports, including a dividend report and account management features, 
all from the same menu. Indented grey items are the detail pages one level down, such as
a single trade, day, week, month, symbol, strategy or tag reports, which you reach by
clicking a row in the report above them.

![Application Sitemap in four groups: Trading Activity, Dividends, Analytics and Reports, and Account Management, with detail pages such as Trade Detail and Daily Detail indented under the pages that open them](../../assets/images/trader-log/sitemap.webp){ .screenshot loading=lazy }

!!! note
    This is a personal record-keeping tool, not investment advice. The numbers
    on these pages are made up for the demo.
