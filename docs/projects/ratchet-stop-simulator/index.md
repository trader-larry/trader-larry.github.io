# Ratchet Stop Simulator

A browser game for practicing stop-loss management. Each round drops you into a
long position on a randomly generated daily chart. You set the initial stop,
print one candle at a time without seeing the future, and trail the stop higher
as the trade works. Like a ratchet, the stop can only click up, never back down.
When you're stopped out, a scorecard shows what you banked and what you left on
the table.

[:material-play-circle: Try it live](/stop-simulator.html){ .md-button .md-button--primary target=_blank rel=noopener }

!!! info "A private project"
    The source code for this project is private, so there's no repo or download
    to share. You can still play the simulator in your browser with the
    **Try it live** button. The screenshots on this page come from the same
    demo, where every ticker and price is randomly generated.

    **Credit:** the idea for this project came from
    [@Tradr_G](https://x.com/Tradr_G){ target=_blank rel=noopener } on X.

![Ratchet at the start of a round: a random daily chart with the entry line, a red stop line to drag, and the position and risk panel](../../assets/images/ratchet-stop-simulator/1-set-initial-stop.webp){ .screenshot }

## At a glance

| | |
|---|---|
| **Status** | Private source code. The simulator is free to play on this site. |
| **Runs on** | Any modern browser, desktop or phone. Nothing to install. |
| **Data** | Randomly generated tickers, prices and volume. Not market data. |
| **Scenarios** | Bullish breakout, slow grind uptrend, parabolic run and reversal, choppy consolidation, high volatility with gaps, or a random mystery regime |
| **Risk per trade** | Share size adjusts so 1R is about $300 |
| **Your data** | The practice trade log stays in your browser's local storage |
| **Built with** | One self-contained HTML file with plain JavaScript and a canvas chart |

## How a round works

1. **Set the initial stop.** Drag the red line, click a price on the chart, or
   use a preset. Share size adjusts so 1R stays near $300.
2. **Print candles.** <kbd>Space</kbd> advances one bar, or **Auto** plays at
   1x, 2x or 4x speed.
3. **Trail the stop.** Raise it by dragging, clicking, nudging, using the
   slider, or with a preset: breakeven (<kbd>B</kbd>), 1.5x ATR
   (<kbd>T</kbd>) or below the 3-bar low (<kbd>L</kbd>). Once the trade is
   live, the stop can only go up.
4. **Review.** When you're stopped out, read the scorecard, peek at the next 10
   candles (<kbd>F</kbd>) to see what you missed, then move to the next chart.

![Mid-trade: the stop has been trailed up in steps behind a breakout, with profit already locked in](../../assets/images/ratchet-stop-simulator/2-trail-the-stop.webp){ .screenshot loading=lazy }

## Execution rules

- If a candle trades through your stop, you're filled at the stop price.
- If a candle opens below your stop (a gap), you're filled at the open, which is
  worse than your stop.
- If you reach bar 110 still in the trade, it closes at market.

## The scorecard

After each trade, the review shows your stop path as a dashed line and scores
the trade in R:

- **1R:** entry minus the initial stop, per share.
- **Peak potential (MFE):** the best high reached while you were in the trade.
- **Left on table:** the peak minus what you actually banked.
- **Saved vs. initial stop:** your result minus what you'd have got by never
  moving the stop.

The header keeps a running session tally of trades, win rate, average R, P&L and
streak, and the trade log can be copied as CSV.

![Post-trade review: the stepped stop path, the exit, the peak, and a scorecard with realized R, MFE and R left on the table](../../assets/images/ratchet-stop-simulator/3-post-trade-review.webp){ .screenshot loading=lazy }

![The built-in help: one round, execution rules, scorecard terms and scenarios](../../assets/images/ratchet-stop-simulator/4-how-it-works.webp){ .screenshot loading=lazy }

## FAQ

??? question "Is this real market data?"
    No. Every ticker, price and volume bar is randomly generated in your
    browser. Nothing is sent anywhere.

??? question "Can I download the code?"
    Not right now. The source is private, but the whole simulator is free to
    play on this site.

??? question "Where did the idea come from?"
    The project idea came from
    [@Tradr_G](https://x.com/Tradr_G){ target=_blank rel=noopener } on X.

!!! note
    This is a practice tool, not investment advice.
