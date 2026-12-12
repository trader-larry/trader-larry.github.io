# Trader-Log

A free Windows app for options and stock traders, and the journal I use for my
own trading. It imports trade history from your broker's CSV exports, merges
the separate option legs into one spread per trade, and turns them into a P&L
calendar, daily to yearly reports and recaps, and breakdowns by symbol,
strategy, tag and dividend income. Everything runs on your own PC and opens in
your browser.

[:material-download: Download](https://github.com/trader-larry/trader-log/releases/latest){ .md-button .md-button--primary target=_blank rel=noopener }
[:fontawesome-brands-github: View on GitHub](https://github.com/trader-larry/trader-log){ .md-button target=_blank rel=noopener }
[:material-rocket-launch: Get started](getting-started.md){ .md-button }

!!! info "Demo data only"
    Every screenshot on these pages comes from the app's demo mode, filled with
    made-up trades in two pretend accounts (**Demo Brokerage** and **Demo IRA**),
    not my real trading.

![Account Performance page: the Trader-Log side menu, a cumulative net P&L curve for the year, win, loss, risk and efficiency stats, and the top strategies and symbols](../../assets/images/trader-log/overview.webp){ .screenshot }

## Latest release

**[v2.0.0](https://github.com/trader-larry/trader-log/releases/tag/v2.0.0){ target=_blank rel=noopener }**, released December 12, 2026, the first public release.
Under **Assets** on the [latest release](https://github.com/trader-larry/trader-log/releases/latest){ target=_blank rel=noopener } page,
download `TraderLog-v2.0.0-windows.zip` (62 MB). Python and everything the app
uses are inside it, so there's nothing else to install, and you don't need git
or a GitHub account. Then follow [Getting started](getting-started.md).

What's in it:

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

Broker statements show fills, not
trades. A single credit spread shows up as four separate executions, and none of
the broker screens told me what I actually wanted to know: which setups,
tickers and habits make me money and which ones cost me. I wanted one place
that rebuilds each trade, keeps my notes and tags with it, and shows the
results by day, week, month and year.

## At a glance

| | |
|---|---|
| **Runs on** | Windows, as a desktop app that opens in your browser at `127.0.0.1` |
| **Latest version** | [v2.0.0](https://github.com/trader-larry/trader-log/releases/tag/v2.0.0){ target=_blank rel=noopener }, December 12, 2026 ([download](https://github.com/trader-larry/trader-log/releases/latest){ target=_blank rel=noopener }) |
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

  Download, unblock, extract and start the app, and what to do if Windows warns you.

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

The app's own sitemap gives a sense of its size: trading activity, twelve
reports (two of them for dividends), and account management, all from the
same menu. Indented grey items are the detail pages one level down, such as
a single trade, day, week, month, symbol, strategy or tag, which you reach by
clicking a row in the report above them.

![Application Sitemap in four groups: Trading Activity, Dividends, Analytics and Reports, and Account Management, with detail pages such as Trade Detail and Daily Detail indented under the pages that open them](../../assets/images/trader-log/sitemap.webp){ .screenshot loading=lazy }

!!! note
    This is a personal record-keeping tool, not investment advice. The numbers
    on these pages are made up for the demo.
