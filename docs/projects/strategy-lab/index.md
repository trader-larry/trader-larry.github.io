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
[:material-rocket-launch: Get started](#get-started){ .md-button }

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
account. Then follow [Get started](#get-started).

## At a glance

| | |
|---|---|
| **What it does** | Options trade ideas, a strategy scanner, buy-write and conversion calculators, and a paper idea tracker |
| **Runs on** | Windows, Mac or Linux, with [Node.js](https://nodejs.org){ target=_blank rel=noopener } 18 or newer. No npm packages to install |
| **Market data** | tastytrade (live) with your own API login, or free delayed Yahoo Finance prices with model option prices |
| **Your data** | Strategies, watchlists, tracked ideas and notes are JSON files in a `data` folder next to the app |
| **Latest version** | [v0.2.0](https://github.com/trader-larry/strategy-lab/releases/tag/v0.2.0){ target=_blank rel=noopener }, December 11, 2026 |
| **License** | MIT |

## What's in it

### Quick Ideas

Type a symbol, pick an expiration and choose **Bullish**, **Neutral** or
**Bearish**. Strategy Lab picks strikes from that expiration's expected move and
shows each trade's max loss, max gain, probability of profit (PoP), breakeven
and price. Bullish shows a call, call spread, bull put spread, short put and a
deep in-the-money buy-write. Click any card to see it on a chart, or
**Track idea** to start keeping score.

### Watchlist sidebar

A watchlist sits on the left of every tab: your own lists, plus tastytrade's
public lists such as **Tasty Hourly Top Equities**, **tasty IVR** and
**52 Week Near High** (these need a tastytrade login). It shows each symbol's
last price, change, IV rank and IVX, sorts by any column, and filters by
liquidity, volume, price and market cap. Click a symbol to load it into the tab
you're on. Drag its edge to resize it, or press **Ctrl+B** to hide it.

### Overview

One symbol at a glance: a daily chart with the 50- and 200-day averages,
volume, MACD, RSI and a volume profile, the next earnings date and dividend, IV
and the expected move for each expiration, volatility, price and 52-week range,
company data, headlines, and any open ideas you're tracking on it. **Scan with**
runs any of your strategies on the symbol.

![The Overview tab for AAPL: Scan with buttons for each strategy, a one-year daily candlestick chart with 50- and 200-day averages and volume, next earnings and dividend boxes, your two open AAPL ideas, and the volatility and price panels](../../assets/images/strategy-lab/7-overview.webp){ .screenshot loading=lazy }

### The idea chart

Every idea, from a Quick Ideas card, a scanner row or the tracker, opens on a
chart: price history, the expected-move cone out to expiration, green and red
zones where the trade makes or loses money at expiration, breakevens, strikes
and earnings. Move the mouse over the right side, or drag the point, to read the
estimated profit or loss at any price on any day up to expiration.

![The idea chart for an AAPL 237.5/255 call spread: six months of price history, a breakeven line at 242.93, green profit and red loss zones to the right of today, and a dotted expected-move cone to Jan 8 with the estimated P&L at a chosen price](../../assets/images/strategy-lab/2-idea-chart.webp){ .screenshot loading=lazy }

### Strategies and the Scanner

A strategy is a saved set of rules: the trade (call, call spread, bull put
spread, put, put spread, bear call spread, iron condor, iron butterfly, long
straddle, short put, DITM buy-write, conversion or a Ratio Super Bull), the
days-to-expiration range, where to put the short strike (a multiple of the
expected move, a percentage in or out of the money, or a delta range), the wing
width, and filters such as IV rank, delta, minimum PoP, credit, reward/risk, max
loss, return per year, stock price, skipping leveraged ETFs and earnings.

The **Scanner** runs every enabled strategy over its own watchlist (or one
watchlist, a tastytrade list, or one symbol) and lists the ideas that pass. Pick
one strategy and its rules show above the results, read-only, with a link to
edit them. Tick **Show ideas that missed the filters** to see the near misses
and why they missed. If tastytrade can't price some options during a big scan,
the Scanner retries and tells you which rows fell back to model prices. A
strategy can also track every idea that passes, automatically.

![The Scanner tab: Strategy and Symbols choices across the top, the "Bull put at the expected move" rules shown read-only, and six ideas that passed on the Main watchlist, with legs, credit, max loss, max gain, PoP, reward/risk, return per year and breakeven](../../assets/images/strategy-lab/3-scanner.webp){ .screenshot loading=lazy }

![The Strategies tab with two saved strategies side by side, each with its trade, price, watchlist, DTE range, short strike set by the expected move, wing width and filters such as minimum PoP, minimum credit, minimum stock price and skip leveraged ETFs](../../assets/images/strategy-lab/4-strategies.webp){ .screenshot loading=lazy }

**Add the starter strategies** on the Strategies tab loads eight ready-made
strategies:

| Starter strategy | Trade | Rules |
|---|---|---|
| **Bull put at the expected move** | Bull put spread | Short put at the lower edge of the expected move, long put one strike below, 20 to 45 days out, PoP 70%+, credit $0.50+ |
| **Bear call at the expected move** | Bear call spread | Short call at the upper edge of the expected move, 20 to 45 days out, PoP 70%+, credit $0.50+ |
| **Iron condor, high IV** | Iron condor | 30 to 50 days out, wings two strikes wide, IV rank 30%+, PoP 50%+, skips earnings |
| **Call spread to the upper edge** | Call debit spread | Buys the at-the-money call, sells the call at the upper edge, 20 to 45 days out, reward/risk 1.2+, IV rank under 50% |
| **DITM Buy-Write** | 100 shares + short call | Calls 10 to 30% in the money, 20 to 60 days out, return 12%+ a year, ranked by return per year |
| **Cash-Secured Put** | Short put | Puts 10 to 30% out of the money, 20 to 60 days out, delta 0.50 or less, return 12%+ a year |
| **Conversion** | Shares + long put + short call | Same strike within 15% of the price, 7 to 60 days out, a locked-in return of 12%+ a year and above the risk-free rate, counting dividends and flagging early assignment risk |
| **RSB (Ratio Super Bull)** | +1 call, −1 call, −2 puts | Screens for stocks 3 to 30% off their 52-week high that have turned up, then prices a LEAP: long call at a delta of 0.50 to 0.60, short call at the 52-week high, two short puts for a credit of about 20% of the max profit |

Every number in every strategy can be edited.

### Calculator

Buy-write and conversion calculators. Load a ticker and pick an expiration and
strike, or type the numbers from your order ticket, to see the return if
called, the annualized return, downside protection, the most you can pay to hit
your target return, a comparison with selling the put instead, and (with an
entry date) what closing early earns. **Track idea** sends it to the tracker.

![The Buy-Write calculator for KO with a 62 call 41 days out: 16.08% annualized if called, return if called, downside protection, breakeven, and a comparison with selling the 62 put](../../assets/images/strategy-lab/5-calculator.webp){ .screenshot loading=lazy }

### Idea Tracker

Every idea you track is logged with its entry prices, re-priced when you update
marks (automatically once a day when the app opens) and settled at the close on
expiration day. The summary at the top shows each strategy's number of ideas,
win rate, P&L and average PoP at entry. **Open**, **Closed** and **All**
switch the list. **Close** marks an idea at today's prices and moves it to
Closed, and **Reopen** undoes that, so nothing has to be deleted. You can
export it all to CSV.

![The Idea Tracker showing its five open ideas: a By strategy summary and a list of tracked AAPL, SPY, MSFT and NVDA spreads and an iron condor, each with its entry price, max loss and max gain](../../assets/images/strategy-lab/6-idea-tracker.webp){ .screenshot loading=lazy }

### Optimization Notes

A place to write down why you changed a strategy and what you expect to see.
Notes use Markdown (headings, bold, lists and tables), can be tagged with a
strategy, carry attached files, and can be imported from a Markdown or text
document. They're saved with the rest of your data.

![The Optimization Notes tab: a list of three notes on the left, and a note tagged DITM Buy-Write with Why, Change and Check after a month sections, including a small table](../../assets/images/strategy-lab/8-optimization-notes.webp){ .screenshot loading=lazy }

## How the numbers are worked out

- **Expected move** = price × the expiration's IV × √(calendar days ÷ 365), one
  standard deviation. It's the same formula as the
  [Expected Move Indicator](../expected-move/index.md) in Desktop Charts.
- **Strikes:** the at-the-money strike is the one nearest the price. The upper
  and lower strikes are the ones nearest price ± expected move × the strategy's
  multiplier, and wings are a set number of strikes further out.
- **Max loss and max gain** are per contract (×100), held to expiration.
- **PoP** is the chance the stock finishes where the trade makes money at
  expiration, from a lognormal model with the expiration's IV.

## Where the data comes from

| | With a tastytrade login | Without one |
|---|---|---|
| **Stock price** | Real time (DXLink) | Yahoo Finance, delayed |
| **Option chain** | Real strikes and expirations | Generated Friday expirations and strikes |
| **Option prices** | Mid of the live bid and ask | Model (Black-Scholes) estimates |
| **IV** | Each expiration's at-the-money IV | Cboe volatility indexes or 20-day historical volatility |
| **IV rank, earnings, delta** | Yes | IV rank and earnings not available; delta from the model |
| **tastytrade public lists** | Yes | Not available |

Every idea is tagged with where its prices came from: `live`, `theo`,
`partial` or `model`. Your tastytrade login (an OAuth client secret and refresh
token) is saved only in `config.json` next to the app and used only to read
market data.

## Get started

1. Install [Node.js](https://nodejs.org){ target=_blank rel=noopener } 18 or
   newer (the LTS version).
2. Go to the [latest release](https://github.com/trader-larry/strategy-lab/releases/latest){ target=_blank rel=noopener }
   and, under **Assets**, download **Source code (zip)**.
3. Unzip it and start it:
    - **Windows:** before you unzip, right-click the ZIP → **Properties** →
      tick **Unblock** → **OK**, otherwise Smart App Control may block the
      start file. Then unzip it and double-click `start-windows.bat`.
    - **Mac:** right-click `start-mac.command` → **Open** the first time, then
      double-click it after that.
    - **Anything else:** run `node server.js` in the folder, then open
      <http://localhost:8790>.
4. Optional: add your tastytrade login under **Settings** for live prices,
   real option chains and IV rank.

It runs on port 8790 and only listens on your own computer. Keep the window
that opens alongside it running while you use the app.

## FAQ

??? question "Does it place trades?"
    No. Strategy Lab only reads market data. "Tracking" an idea is paper
    tracking inside the app, nothing is sent to your broker.

??? question "Do I need a tastytrade account?"
    No. Without one it uses free delayed prices and model option prices, and
    every idea is marked `model`. IV rank filters and earnings dates need a
    tastytrade login.

??? question "Where are my strategies and tracked ideas saved?"
    In JSON files in the `data` folder next to the app. Back that folder up if
    you want to keep your idea history.

??? question "How do I update to a new version?"
    Download the new release, unzip it, and copy the `data` folder (and
    `config.json`, if you added a tastytrade login) from your old Strategy Lab
    folder into the new one. The window that opens when you start the app
    shows which version you're running.

??? question "Where did these screenshots come from?"
    Strategy Lab running without a tastytrade login, on made-up prices, so the
    option prices are model estimates and the tickers' prices aren't real. That's
    also why the IV rank, earnings and volatility fields show dashes, and the
    notes are examples.

!!! warning "Not financial advice"
    Strategy Lab is a personal research tool. Its ideas, prices and
    probabilities can be wrong or out of date. Check everything yourself before
    you trade.
