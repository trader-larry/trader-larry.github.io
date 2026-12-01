# FAQ

??? question "Can I download or use it?"
    Not yet. It's a private project that I built for my own trading, so there's
    no download or source code to share. I'm considering a shareable version in
    2027, and I'll post about it on the [blog](../../blog/index.md) if I make one.

??? question "Is this real trading data?"
    No. Every screenshot comes from a demo copy filled with made-up trades in
    two pretend accounts, **Demo Brokerage** and **Demo IRA**. None of it is my
    real trading.

??? question "Which brokers does it work with?"
    It imports CSV exports from Fidelity, Schwab, tastytrade and E\*Trade.
    Right now the import is set up for the kinds of trades I make (credit
    spreads, iron condors, stock and dividends), so other strategies may not be
    grouped correctly yet.

??? question "Does it connect to my broker?"
    No. It only reads the CSV files you export from the broker's website. It
    never logs in to a brokerage account or places trades.

??? question "Where does the data live?"
    On the computer it runs on. It's a desktop app for Windows that opens in the
    browser at `127.0.0.1`, and the trades are stored in a local database file.
    It goes online for current prices.

??? question "Is it investment advice?"
    No. It's a record-keeping tool for reviewing my own trades.
