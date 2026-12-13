# FAQ

??? question "Is it free? Can I use it?"
    Yes. It's free for personal, noncommercial use under the
    [PolyForm Noncommercial License 1.0.0](https://github.com/trader-larry/trader-log/blob/main/LICENSE.md){ target=_blank rel=noopener }.
    Download it from the [latest release](https://github.com/trader-larry/trader-log/releases/latest){ target=_blank rel=noopener }
    and follow [Getting started](getting-started.md). Commercial use, such as
    charging others to use it or offering it as a paid service, needs my
    permission.

??? question "Does it run on a Mac?"
    Yes, from the code. The download is a Windows app, but since v2.2.0 the
    [code on GitHub](https://github.com/trader-larry/trader-log){ target=_blank rel=noopener }
    runs on macOS too: install Python 3.12 and double-click `TraderLog.command`.
    [On a Mac](getting-started.md#on-a-mac) has the steps. The Google Drive
    option on the welcome screen is Windows-only.

??? question "Is this real trading data?"
    No. Every screenshot comes from the app's demo mode, filled with made-up
    trades in two pretend accounts, **Demo Brokerage** and **Demo IRA**. None
    of it is my real trading.

??? question "Can I try it without my own trades?"
    Yes. Click **Try the demo** on the welcome screen (or in **Settings**) to
    open a separate copy full of made-up trades, in its own window and data
    folder. Or import one of the made-up
    [sample Schwab files](https://github.com/trader-larry/trader-log/tree/main/samples){ target=_blank rel=noopener }
    into a test account. Either way, your real data isn't touched.

??? question "Which brokers does it work with?"
    It imports CSV exports from Fidelity, Schwab, tastytrade and E\*Trade.
    Right now the import is set up for the kinds of trades I make (credit
    spreads, iron condors, stock and dividends), so other strategies may not be
    grouped correctly yet. Import each date range once: the import doesn't
    remove duplicates.

??? question "Does it connect to my broker?"
    No. It only reads the CSV files you export from the broker's website. It
    never logs in to a brokerage account or places trades.

??? question "Where does my data live?"
    On your own PC, in `%APPDATA%\TradingJournal`, apart from the app folder, so
    updating never touches it. You can choose your own Google Drive instead, to
    use the same journal on more than one PC. Nothing is sent anywhere; the app
    only goes online for current prices.

??? question "Is my data backed up?"
    Yes. Every time the app starts, and once a day while it's open, it saves a
    dated zip of your database and keeps the newest 30. You can point the
    backups at a synced folder, such as Google Drive, in the settings file.

??? question "I forgot my password."
    Click **Forgot your password?** on the login page. The app asks you to put
    an empty file named `reset-password.txt` in your data folder, which proves
    you own the PC, and then you pick a new password.

??? question "Is it investment advice?"
    No. It's a record-keeping tool for reviewing your own trades.
