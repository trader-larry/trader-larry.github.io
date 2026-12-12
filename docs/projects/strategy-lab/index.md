# Strategy Lab

An options **trade idea generator** and **paper idea tracker** that runs on your
own computer and opens in your web browser. Pick a symbol and a direction and it
suggests trades sized to the expected move, scans a watchlist with your own saved
strategies, and keeps score of every idea you track, so you can see which
strategies actually hold up. A watchlist sidebar and a one-page Overview of
any symbol sit alongside. It only reads market data. It never places or tracks
real trades.

[:material-download: Download](https://github.com/trader-larry/strategy-lab/releases/latest){ .md-button .md-button--primary target=_blank rel=noopener }
[:fontawesome-brands-github: View on GitHub](https://github.com/trader-larry/strategy-lab){ .md-button target=_blank rel=noopener }
[:material-rocket-launch: Get started](getting-started.md){ .md-button }

![Strategy Lab's Quick Ideas tab for AAPL, with the watchlist sidebar on the left: the price, an expected move bar to Jan 8 from 221.26 to 254.74, Bullish selected, and cards for a call, call spread, bull put spread and short put, each with max loss, max gain and PoP](../../assets/images/strategy-lab/1-quick-ideas.webp){ .screenshot }

## Latest release

**[v0.2.0](https://github.com/trader-larry/strategy-lab/releases/tag/v0.2.0){ target=_blank rel=noopener }**, released December 11, 2026.

- **Watchlist sidebar** on every tab, with your own lists and tastytrade's
  public lists, IV rank and IVX columns, and a filter. Click a symbol to load
  it into the tab you're on.
- **Overview tab**: a chart, expected move by expiration, volatility, price,
  company data, headlines and your open ideas for one symbol, with
  **Scan with** buttons for every strategy.
- **Optimization Notes tab** for notes on why you changed a strategy's rules.
- **Strikes by delta**: a strategy can pick its short strike by a delta range,
  and the RSB picks its long call by delta.
- **Scanner** controls across the top, the strategy's criteria shown above the
  results, retries for failed quotes, and new filters such as min stock price
  and skip leveraged ETFs.
- **Idea Tracker** Open, Closed and All views, with Close and Reopen.

See the [release notes](https://github.com/trader-larry/strategy-lab/releases/tag/v0.2.0){ target=_blank rel=noopener } for the full list.

??? note "Older releases"
    - **[v0.1.0](https://github.com/trader-larry/strategy-lab/releases/tag/v0.1.0){ target=_blank rel=noopener }**, December 9, 2026: the first public version.

To download it, open the [latest release](https://github.com/trader-larry/strategy-lab/releases/latest){ target=_blank rel=noopener } page,
under **Assets**, choose **Source code (zip)**. You don't need git or a GitHub
account. Then follow [Getting started](getting-started.md).

## At a glance

| | |
|---|---|
| **Runs on** | Windows, macOS, Linux ([Node.js](https://nodejs.org){ target=_blank rel=noopener } 18 or newer) |
| **Latest version** | [v0.2.0](https://github.com/trader-larry/strategy-lab/releases/tag/v0.2.0){ target=_blank rel=noopener }, December 11, 2026 ([download](https://github.com/trader-larry/strategy-lab/releases/latest){ target=_blank rel=noopener }) |
| **Data** | tastytrade (live) with your own API login, or free delayed Yahoo Finance prices with model option prices |
| **Privacy** | Runs at `http://localhost:8790`; your tastytrade login stays in a local `config.json` |
| **Account access** | Market data only: it never places trades or reads your positions |
| **Your data** | Strategies, watchlists, tracked ideas and notes are JSON files in a `data` folder next to the app |
| **Dependencies** | None to install beyond Node.js |
| **License** | MIT (the Overview chart uses Lightweight Charts™, Apache 2.0) |

## Highlights

- **Quick Ideas:** pick a symbol and a direction and get trades sized to the
  expected move, each with max loss, max gain, PoP and breakeven.
- **Idea chart:** every idea on a chart with profit and loss zones, breakevens
  and the expected-move cone. Read the estimated P&L at any price and date.
- **Watchlist sidebar:** your own lists and tastytrade's public lists, with IV
  rank and IVX, on every tab.
- **Overview:** one symbol at a glance, with a chart, expected move by
  expiration, volatility, company data, headlines and your open ideas.
- **Strategies and Scanner:** saved rules for 13 kinds of trade, with strikes
  by expected move, percentage or delta, scanned over any watchlist. Eight
  starter strategies to begin with.
- **Calculators:** buy-write and conversion returns from a ticker or your order
  ticket.
- **Idea Tracker:** paper-track ideas and see each strategy's win rate, P&L and
  average PoP, so you know which ones hold up.
- **Optimization Notes:** write down why you changed a strategy and what you
  expect.

See the full [feature tour](features.md) or the [screenshots](screenshots.md).

!!! note
    Strategy Lab is a personal research tool, not financial advice. Its ideas,
    prices and probabilities can be wrong or out of date. It is not affiliated
    with tastytrade or Yahoo.
