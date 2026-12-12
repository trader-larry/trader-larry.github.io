# FAQ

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
    See [Updating](getting-started.md#updating). In short: download the new
    release and copy your `data` folder and `config.json` into it.

??? question "Is my tastytrade login safe?"
    It's saved only in `config.json` next to the app and used only to read
    market data. The app listens only on your own computer (127.0.0.1), so
    nothing is exposed to your network.

??? question "Where did these screenshots come from?"
    Strategy Lab running without a tastytrade login, on made-up prices, so the
    option prices are model estimates and the tickers' prices aren't real. That's
    also why the IV rank, earnings and volatility fields show dashes, and the
    notes are examples.

!!! warning "Not financial advice"
    Strategy Lab is a personal research tool. Its ideas, prices and
    probabilities can be wrong or out of date. Check everything yourself before
    you trade.
