# Expected Move Indicator

An indicator for [Desktop Charts](../desktop-charts/index.md) that draws the
price range the options market expects a stock, ETF or future to stay inside by
each option expiration. It starts at the last bar and widens to the right like a
cone, with a dot and a date at every expiration, so you can see at a glance how
far price "should" travel by next Friday, by month end or a year out.

[:material-download: Get Desktop Charts](https://github.com/trader-larry/desktop-charts/releases/latest){ .md-button .md-button--primary target=_blank rel=noopener }
[:fontawesome-brands-github: View the code](https://github.com/trader-larry/desktop-charts/blob/main/public/js/indicators.js){ .md-button target=_blank rel=noopener }
[:material-rocket-launch: Desktop Charts setup](../desktop-charts/getting-started.md){ .md-button }

![SPY daily chart with the Expected Move indicator: a green upper bound and red lower bound fan out from the last bar, with dots at Dec 8, Dec 31, Jan 29 and Feb 26 and the bounds ($793.69 and $646.49) on the price axis](../../assets/images/expected-move/1-spy-daily.webp){ .screenshot }

## At a glance

| | |
|---|---|
| **Part of** | [Desktop Charts](../desktop-charts/index.md), added in [v1.3.0](https://github.com/trader-larry/desktop-charts/releases/tag/v1.3.0){ target=_blank rel=noopener } |
| **Where to find it** | **Indicators** → *Expected Move (options implied range)* |
| **Volatility source** | tastytrade at-the-money IV per expiration, or Cboe volatility indexes, or historical volatility |
| **Timeframes** | Intraday, daily and weekly charts (not monthly) |
| **Earnings** | Marks a stock's next earnings report inside the range (with a tastytrade login) |
| **License** | MIT, like the rest of Desktop Charts |

## How it's calculated

The expected move is the standard options-market rule of thumb:

```
expected move = price × IV × √(days to expiration ÷ 365) × Std Dev
upper bound   = price + expected move
lower bound   = price − expected move
```

**IV** is the annualized implied volatility of that expiration's at-the-money
options. At 1 standard deviation, the market is pricing roughly a 68% chance
that price finishes inside the range. 2 and 3 standard deviations cover about
95% and 99.7%.

For example, with SPY at 580 and a 30-day IV of 16%, the one-month 1σ move is
580 × 0.16 × √(30 ÷ 365) ≈ **±26.6**, so a range of about 553 to 607.

Between expirations the cone grows with the square root of time, spread over
trading days, so it doesn't jump over nights and weekends on intraday charts.

## Where the volatility comes from

The legend always says which source it's using.

1. **tastytrade login:** the at-the-money implied volatility of every listed
   expiration, from tastytrade's market metrics. Futures use their own options,
   or a matching ETF when tastytrade has none (for example SPY for /ES, QQQ for
   /NQ, GLD for /GC).
2. **No login:** Cboe volatility indexes from Yahoo. The S&P 500 (/ES, SPY,
   SPX, XSP) gets a full term structure from VIX1D, VIX9D, VIX, VIX3M, VIX6M
   and VIX1Y. The Nasdaq uses VXN, the Russell RVX, the Dow VXD, gold GVZ and
   oil OVX.
3. **Anything else:** the symbol's 20-day historical volatility, as a fallback
   when there's no options data.

You can also pick **Manual IV** and type your own number.

![/ES weekly chart with a one-year expected move: the range widens from the last bar through Feb, Jun and Sep to Dec 7, with the bounds shown on the price axis](../../assets/images/expected-move/2-es-weekly-one-year.webp){ .screenshot loading=lazy }

## Settings

- **Mode:** *Listed expirations* puts a point on every real option expiration.
  *Fixed terms* uses 7, 14, 30, 60, 90, 180, 270 and 365 days.
- **Horizon:** how far out to draw, from *Nearest* expiration through 1 week,
  1 month (the default), 3 months, 1 year or *All*.
- **Std Dev:** 1, 2 or 3.
- **Colors, fill strength, expiration dates** and **bounds on the price axis**.
- **Mark upcoming earnings:** with a tastytrade login, a stock's next earnings
  report shows as a dashed line with an **E** badge when it falls inside the
  range. The legend says whether it's before the open or after the close.
  Expirations after earnings usually show a jump in the range, because the
  earnings move is priced in.

On intraday charts, pick *Nearest* or *1 week* so the range fits on screen.

![AAPL hourly chart with a one-week expected move: the range starts at the last bar and spreads over the next five trading days](../../assets/images/expected-move/3-aapl-hourly-one-week.webp){ .screenshot loading=lazy }

![AAPL hourly chart with a one-week expected move: the range starts at the last bar and spreads over the next five trading days](../../assets/images/aapl_intraday_chart_expected_move.png)

## FAQ

??? question "Will price stay inside the range?"
    Not necessarily. It's what options are pricing, not a forecast. At 1σ,
    price is expected to finish outside the range about one time in three.

??? question "Why does the range jump after an earnings date?"
    Options that expire after earnings include the size of the expected
    earnings move, so their implied volatility is higher. The indicator uses
    each expiration's own IV, so you see that jump.

??? question "Do I need a tastytrade account?"
    No. Without one it uses Cboe volatility indexes or historical volatility,
    and the legend says so. Per-expiration IV and earnings markers need a
    tastytrade login.

??? question "Where did these screenshots come from?"
    Desktop Charts' demo mode, so the prices are generated and the range uses
    the chart's own historical volatility.

!!! note
    This is a charting tool for information only, not investment advice. Data
    can be delayed or wrong.
