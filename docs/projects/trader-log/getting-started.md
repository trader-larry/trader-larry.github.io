# Getting started

A five-minute setup on a Windows PC. Python and everything the app uses are
inside the download, so there's nothing else to install. The app needs the
internet for live prices and page styling. On a Mac? Skip to
[On a Mac](#on-a-mac).

## 1. Download the zip

Open the [latest release](https://github.com/trader-larry/trader-log/releases/latest){ target=_blank rel=noopener }
and, under **Assets**, download `TraderLog-vX.Y.Z-windows.zip` (for example
`TraderLog-v2.2.0-windows.zip`). You don't need git or a GitHub account.

!!! warning "Not the green Code button"
    The green **Code** button and the "Source code" files on the release page
    are the app's code, with no app inside. Download the `TraderLog-...-windows.zip`
    from the **Assets** list.

## 2. Unblock and extract it

1. **Unblock it first:** right-click the zip, choose **Properties**, tick
   **Unblock** at the bottom, and click **OK**.
2. Right-click the zip and choose **Extract All**. Put the `TraderLog` folder
   somewhere in your own user folder, such as `Documents` (not `Program Files`).
3. For a desktop icon, open the folder, right-click `TraderLog.exe` and choose
   **Send to > Desktop (create shortcut)**.

## 3. Start it

Double-click the desktop shortcut, or `TraderLog.exe` in the folder. A small
black window opens: that's the app itself, so keep it open (you can minimize
it) while you use the app, and close it to quit. Your browser opens on the app.

The first time, the welcome screen asks where to keep your data:

- **On this PC**, in `%APPDATA%\TradingJournal`, apart from the app folder.
- **In Google Drive**, to use the same journal on more than one PC. You need
  Google Drive for desktop signed in on each PC, and the app open on one PC at
  a time.

Then you create your account. Each copy of the app has one owner.

## Try the demo (optional)

Want to look around before importing your own trades? The demo opens a
separate copy of the app filled with about eight months of made-up option
spreads, iron condors and dividends, the same ones you see in these
screenshots. It has its own window and its own data folder
(`%APPDATA%\TradingJournal-demo`), so it never mixes with your real trades.

**On first start:** click **Try the demo** under **Just looking?** at the
bottom of the welcome screen. You can still create your own account there
afterwards.

![Trader-Log welcome screen: choose where to keep your data, then a Just looking? section with a Try the demo button and links to sample Schwab files](../../assets/images/trader-log/welcome-try-demo.webp){ .screenshot }

**Any time later:** open **Settings** (the gear button next to **Light** at the bottom of the
side menu) and click **Open the demo** in the **Demo** box.

![Trader-Log Settings page with the Change password, Two-factor login, Your data and Demo boxes; the Demo box has an Open the demo button](../../assets/images/trader-log/settings-open-demo.webp){ .screenshot }

A second black window marked DEMO opens, and the demo opens in a new browser
tab, already logged in. A purple **Trader-Log DEMO** badge in the top corner
shows you're in the demo. The first start takes about 15 seconds while it
makes the trades.

![The demo copy of Trader-Log: the dashboard full of made-up trades in the Demo Brokerage and Demo IRA accounts, with a purple Trader-Log DEMO badge in the top right corner](../../assets/images/trader-log/demo-window.webp){ .screenshot }

To quit the demo, close its DEMO window. Your own app keeps running. To start
over with a fresh set of made-up trades, delete the `TradingJournal-demo`
folder before you open the demo again.

## If Windows warns you

The app is free and not code-signed (signing costs money every year), so
Windows may be cautious the first time:

- **"Windows protected your PC"**: click **More info**, then **Run anyway**.
- **"Smart App Control blocked an app"**: Unblock doesn't help with this one.
  The user guide has
  [a free way to run it](https://github.com/trader-larry/trader-log/blob/main/docs/USER_GUIDE.md#when-smart-app-control-blocks-the-app){ target=_blank rel=noopener }
  from the code with Python instead, with the same data and settings.

Each release also lists a `.sha256` file, the zip's fingerprint, if you want
to check your download wasn't altered.

## 4. Import your trades

Go to **Accounts/Upload**, add an account for each broker account, and upload
the CSV you exported from your broker. [How it works](how-it-works.md) walks
through it.

Want to see an import before using your own file? Download a made-up Schwab
file, either the
[brokerage](https://github.com/trader-larry/trader-log/raw/main/samples/demo-schwab-brokerage.csv){ target=_blank rel=noopener }
or the [IRA](https://github.com/trader-larry/trader-log/raw/main/samples/demo-schwab-ira.csv){ target=_blank rel=noopener }
one (the welcome screen and the Upload page link to them too). Add an account
with broker **Schwab** and upload it. Delete that account again before you
import your real trades.

## On a Mac

There's no packaged Mac app, but the code runs as-is on macOS:

1. Install Python 3.12 from [python.org](https://www.python.org/downloads/macos/){ target=_blank rel=noopener }
   (or `brew install python@3.12`). The Python that comes with macOS is too old.
2. Download the code from [GitHub](https://github.com/trader-larry/trader-log){ target=_blank rel=noopener }
   (green **Code** button, then **Download ZIP**, or `git clone`) and put the
   folder somewhere in your own home folder.
3. Double-click **`TraderLog.command`**. The first start sets up a private
   Python folder and installs what the app needs, which takes a few minutes,
   once. A Terminal window opens (keep it open, and close it to quit) and your
   browser opens on `http://127.0.0.1:5050`.
4. Optional: run `bash tools/make_mac_app.sh` once to get a **Trader-Log** app
   in `~/Applications` that you can open from Launchpad, Spotlight or the Dock.

If macOS says the file "can't be opened because it is from an unidentified
developer", right-click `TraderLog.command`, choose **Open**, then click
**Open** again.

On a Mac, your data lives in `~/Library/Application Support/TradingJournal`
(the demo in `TradingJournal-demo` next to it), and **Try the demo** opens in
its own Terminal window. The welcome screen's Google Drive option is
Windows-only, and to update you run `git pull` in the code folder (or download
the code again) and start the app again. The
[README](https://github.com/trader-larry/trader-log#running-on-a-mac){ target=_blank rel=noopener }
has the details.

## Updating to a new version

On Windows, when a newer version is out, a banner at the top of the app says
so, with a download link.

1. Close the app (close its black window).
2. Download the new zip, **Unblock** it, and extract it.
3. Delete the old `TraderLog` app folder and put the new one in its place.
   Your data isn't in the app folder, so nothing is lost.
4. Start `TraderLog.exe` as before. The version is in the black window's title.

The [user guide](https://github.com/trader-larry/trader-log/blob/main/docs/USER_GUIDE.md){ target=_blank rel=noopener }
covers backups, Google Drive, password reset, two-factor login and the
optional settings file.

Next: [How it works](how-it-works.md).
