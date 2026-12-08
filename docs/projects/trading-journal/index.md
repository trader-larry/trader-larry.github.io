# Trading Journal

A private trading journal I built for my own stock and options trading. It imports trade
history from my brokers' CSV exports, merges the separate option legs into one
spread per trade, and turns them into a P&L calendar, daily to yearly reports,
and breakdowns by symbol, strategy, tag and dividend income. It runs on my own
Windows PC and opens in the browser.

!!! info "A private project, for now"
    This is a private project I use for my own trading, so there's no download
    or source code to share yet. I'm considering a shareable version in 2027.
    Every screenshot on these pages comes from a demo copy filled with made-up
    trades (the **Demo Brokerage** and **Demo IRA** accounts), not my real
    trading.

![Account Performance page: a cumulative net P&L curve for the year, above win, loss, risk and efficiency stats](../../assets/images/trading-journal/overview.webp){ .screenshot }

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
| **Status** | Private, for my own use. A shareable version may come in 2027. |
| **Runs on** | Windows, as a desktop app that opens in your browser at `127.0.0.1` |
| **Brokers** | CSV imports from Fidelity, Schwab, tastytrade and E\*Trade, set up for the strategies I trade |
| **Trades** | Option spreads and iron condors, stock, and dividends |
| **Accounts** | Several accounts, viewed one at a time or combined |
| **Login** | Username and password, with optional two-factor authentication |
| **Built with** | Python, Flask, SQLite, pandas, Bootstrap and Chart.js |

## Explore it

<div class="grid cards" markdown>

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

  Can I use it? Is this real data? What's next?

  [:octicons-arrow-right-24: FAQ](faq.md)

</div>

## Everything in one app

The app's own sitemap gives a sense of its size: trading activity, eleven
reports (two of them for dividends), and account management, all from the
same menu. Indented grey items are the detail pages one level down, such as
a single trade, day, week, month, symbol, strategy or tag, which you reach by
clicking a row in the report above them.

![Application Sitemap in four groups: Trading Activity, Dividends, Analytics and Reports, and Account Management, with detail pages such as Trade Detail and Daily Detail indented under the pages that open them](../../assets/images/trading-journal/sitemap.webp){ .screenshot loading=lazy }

!!! note
    This is a personal record-keeping tool, not investment advice. The numbers
    on these pages are made up for the demo.
