# Desktop Charts

A TradingView-style charting app based on 'Tradingview Lightweight Charts', that runs on your own computer and opens in
your web browser. Up to 24 charts per window, extra windows for more screens, volume profile and TPO,
anchored VWAP, drawing tools, price alerts and watchlists, with live market data from your
tastytrade account. Without an account it runs on demo data, so anyone can try it.

[:material-download: Download](https://github.com/trader-larry/desktop-charts/releases/latest){ .md-button .md-button--primary target=_blank rel=noopener }
[:fontawesome-brands-github: View on GitHub](https://github.com/trader-larry/desktop-charts){ .md-button target=_blank rel=noopener }
[:material-rocket-launch: Get started](getting-started.md){ .md-button }

![Desktop Charts with four 5-minute charts (SPY, QQQ, IWM and AAPL), each with a visible-range volume profile and a ticker watermark, and the watchlist with its Ext column on the right](../../assets/images/desktop-charts/overview.webp){ .screenshot }

## Latest release

**[v1.3.0](https://github.com/trader-larry/desktop-charts/releases/tag/v1.3.0){ target=_blank rel=noopener }**, released December 7, 2026. Under **Assets** on the
[latest release](https://github.com/trader-larry/desktop-charts/releases/latest){ target=_blank rel=noopener } page, Windows users can get
`desktop-charts-windows-v1.3.0.zip` (37 MB, Node.js included, nothing else to install).
Everyone else gets `desktop-charts-v1.3.0.zip` (181 KB). You don't need git or a GitHub
account. Then follow [Getting started](getting-started.md).

What's new since v1.0.0:

- **Expected Move indicator (v1.3.0):** the price range the options market
  expects by each expiration, drawn as a widening range from the last bar, with
  upcoming earnings marked. See the [Expected Move Indicator](../expected-move/index.md) page.
- **Future dates on the time axis (v1.3.0):** dates keep going to the right of
  the last bar, following the symbol's trading hours.
- **Drawing defaults (v1.3.0):** *Save as default* and *Reset to default* in
  drawing settings. SPX Levels now draw from 9:30 AM to 4:00 PM New York.
- **Futures sessions and Time range box (v1.2.0):** shade the Asia, London and
  New York sessions, and box the 7:00 to 9:30 AM high and low with a 50% line.
  The rectangle tool gets an optional 50% line, and stray late prints are hidden
  on intraday charts.
- **Free futures data, light theme and a Windows download (v1.1.0):** delayed
  futures data without a tastytrade login, a light theme, and a Windows zip with
  Node.js included. Key levels get a color, style and thickness per level
  (fixes in v1.1.1 and v1.1.2).
- **Key levels and Windows shortcut (v1.0.1, v1.0.2):** choose the previous
  close and open times, add a Midnight Open, and make a one-click Windows
  shortcut. Every release page now starts with the update steps.

??? note "v1.0.0, the first downloadable release"
    - **Extra chart windows** that reopen at their saved size and position, plus
      12- and 24-chart layouts.
    - **Price alerts**, multiple watchlists sortable by any column, and zoom memory per timeframe.
    - **SPX Levels** indicator for SPX and XSP.
    - **4h timeframe**, and line style, thickness, coordinate editing and a price
      label toggle for drawings.
    - **Update notice:** the status bar tells you when a newer version is out.

See the [full release notes](https://github.com/trader-larry/desktop-charts/releases){ target=_blank rel=noopener } for every change.

## Why I built it

I wanted charts that I can customize myself, create my own multi window layouts, add specific custom indicators, and display futures and/or stocks, driven by the data feed I already have through tastytrade. Web charting sites put the features I use behind a subscription, and my broker's platform doesn't lay charts out the way I like or has limitations that I can overcome by coding myself. This one runs locally, keeps my API keys on my own machine, and only ever reads market data.

## At a glance

| | |
|---|---|
| **Runs on** | Windows, macOS, Linux (Node.js 18 or newer) |
| **Latest version** | [v1.3.0](https://github.com/trader-larry/desktop-charts/releases/tag/v1.3.0){ target=_blank rel=noopener }, December 7, 2026 ([download](https://github.com/trader-larry/desktop-charts/releases/latest){ target=_blank rel=noopener }) |
| **Data** | tastytrade DXLink streaming (stocks, ETFs, futures, crypto), or built-in demo data |
| **Charts** | TradingView's open-source [Lightweight Charts™](https://www.tradingview.com/lightweight-charts/){ target=_blank rel=noopener } library |
| **Privacy** | Runs at `http://localhost:8787`; your tastytrade keys stay in a local `config.json` and never reach the browser |
| **Account access** | Read-only charting: it never touches accounts, positions or orders |
| **Dependencies** | None to install beyond Node.js |
| **License** | MIT (Lightweight Charts is Apache 2.0) |

## Highlights

- **Multi-chart layouts:** 1, 2, 3, 4, 6, 8, 12 or 24 charts, each with its own
  symbol, timeframe and indicators, with optional symbol, interval, crosshair and
  date sync.
- **Extra windows:** open more chart windows, for example one per monitor,
  sharing your watchlists, drawings and alerts.
- **Volume profile and TPO:** visible range, session and fixed range profiles
  with POC, VAH and VAL, plus a TPO (Market Profile) with initial balance.
- **Anchored VWAP:** click any bar to anchor it, with optional bands.
- **SPX Levels:** type in the day's posted SPX levels and see them on SPX or XSP
  charts (divided by 10 on XSP).
- **Drawing tools:** trend lines, rays, horizontal lines, rectangles, fib
  retracements, text and a measure tool, saved per symbol.
- **Price alerts:** right-click a chart or press Alt+A, and get a chime, a pop-up
  and a desktop notification when price crosses your level.
- **Watchlists:** as many named lists as you like, with last, change, volume and
  pre-market / after-hours change for stocks, sortable by any column.
- **Saved layouts:** keep a "Scalping" and a "Swing" setup and switch between them.

See the full [feature tour](features.md) or the [screenshots](screenshots.md).

!!! note
    This is a charting tool for information only, not investment advice. It is
    not affiliated with TradingView or tastytrade. Data can be delayed or wrong.
