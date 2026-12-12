# Getting started

A five-minute setup. You need Node.js 18 or newer and nothing else: there are no
npm packages to install. A tastytrade account is optional: without one the app
uses free delayed prices and model option prices.

## 1. Install Node.js (one time)

=== "Windows"

    Download the **LTS** version from [nodejs.org](https://nodejs.org){ target=_blank rel=noopener } and run
    the installer with the default options.

=== "Mac"

    Download the **LTS** version from [nodejs.org](https://nodejs.org){ target=_blank rel=noopener } and run
    the installer.

=== "Linux"

    Install Node.js 18 or newer from your package manager or
    [nodejs.org](https://nodejs.org){ target=_blank rel=noopener }.

Check it in a command prompt or Terminal:

```bash
node --version   # should be v18 or higher
```

## 2. Download and start the app

1. Open the [latest release](https://github.com/trader-larry/strategy-lab/releases/latest){ target=_blank rel=noopener }
   and, under **Assets**, download **Source code (zip)**. You don't need git or
   a GitHub account.
2. Unzip it and start it:

=== "Windows"

    Before you unzip, right-click the ZIP → **Properties** → tick **Unblock** →
    **OK**. Otherwise Smart App Control may block the start file. Then unzip it
    and double-click `start-windows.bat`.

=== "Mac"

    Right-click `start-mac.command` → **Open** the first time. After that,
    double-click it.

=== "Linux / anything else"

    In the folder, run:

    ```bash
    node server.js
    ```

    then open <http://localhost:8790>.

The app opens in your browser at `http://localhost:8790`. It only listens on
your own computer. Keep the window that opens alongside it running while you
use the app; it shows which version you're running.

## 3. Connect tastytrade (optional)

For live prices, real option chains, IV rank, earnings dates and tastytrade's
public watchlists, open **Settings** and enter a tastytrade OAuth **Client
secret** and **Refresh token**. You create these in tastytrade's API access /
OAuth applications settings. They're saved only in `config.json` next to the
app and used only to read market data.

Without a login, everything still works on Yahoo Finance's delayed prices and
model (Black-Scholes) option prices, and every idea is marked `model`. See
[where the data comes from](features.md#where-the-data-comes-from).

## 4. Add the starter strategies

Open the **Strategies** tab and click **Add the starter strategies** to load
eight ready-made strategies, from a bull put at the expected move to a DITM
buy-write and the RSB. Then try:

- **Quick Ideas:** type a symbol, pick Bullish, Neutral or Bearish, and click a
  card to see it on a chart.
- **Scanner:** pick a strategy and a watchlist and click **Run scan**.
- **Track idea** on any idea to start keeping score in the **Idea Tracker**.

## 5. Stop it

Close the window that opened with the app, or press ++ctrl+c++ in it (on
Windows, answer **Y** if it asks "Terminate batch job").

## Options

| Option | What it does |
|---|---|
| `PORT=9000` | Environment variable to use a different port (or set `"port"` in `config.json`) |

## Updating

1. Download **Source code (zip)** from the
   [latest release](https://github.com/trader-larry/strategy-lab/releases/latest){ target=_blank rel=noopener }
   (on Windows, unblock it first as in step 2).
2. Close Strategy Lab if it's running.
3. Unzip the download into a new folder.
4. Copy the `data` folder (your strategies, watchlists, tracked ideas and notes)
   and `config.json` (your tastytrade login) from your old Strategy Lab folder
   into the new one.
5. Start the app from the new folder. Its window shows the new version number.
