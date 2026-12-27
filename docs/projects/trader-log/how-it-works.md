# How it works

Once the app is [installed](getting-started.md), getting trades in takes a few clicks: add an account, upload the broker's CSV,
and the journal rebuilds each trade from its fills. Everything after that is
review.

## 1. Add your accounts

Each broker account gets its own row, with how many executions it holds and
when it was last updated. The **Actions** menu uploads a CSV, adds a single
execution by hand, shows the upload history, or renames or deletes the account.

![Account Management in dark mode: two Schwab demo accounts with the Actions menu open](../../assets/images/trader-log/accounts.webp){ .screenshot loading=lazy }

## 2. Import a broker CSV

Pick the account, choose the CSV you exported from the broker, and click
**Analyze & Save Trades**. The import reads Fidelity, Schwab, tastytrade and
E\*Trade exports and groups the fills into
trades.

![Import Trades: file picker for the Demo Brokerage account](../../assets/images/trader-log/import-trades.webp){ .screenshot loading=lazy }

## 3. Review the dashboard

The dashboard lists every trade for the dates and filters you pick: date range,
symbol, strategy and status (open, win or loss). Closed spreads show their net
P&L; open legs wait until they're closed.

![Trade Journal Dashboard: one day of trades with merged spreads marked WIN and open legs marked OPEN](../../assets/images/trader-log/dashboard.webp){ .screenshot loading=lazy }

## 4. Merge the legs into one trade

A credit spread arrives from the broker as four executions: sell to open, buy
to open, then the two closing fills. The journal merges them into one row with
both strikes and the net result. Click **+** to see the legs underneath.

![A merged AMD put credit spread expanded to show its four child executions](../../assets/images/trader-log/merged-spread.webp){ .screenshot loading=lazy }

## 5. Check or fix a single trade

Open a trade to see its entry, exit, days held and net P&L in one card, with
every execution underneath. You can correct an execution's date, quantity or
price, move the trade to another account, assign a strategy and add tags. The
date is handy for Fidelity, which books Friday expirations and assignments on
the following Monday: change it back to Friday and the P&L moves to the right
day.

![Trade Detail for a closed AMD put credit spread: a summary card with entry, exit, days held and net P&L, the four executions with editable dates, and a Rolled tag](../../assets/images/trader-log/trade-detail.webp){ .screenshot loading=lazy }

## 6. Clean up in bulk

Tick any rows and use **Bulk Actions** to merge or unmerge them, set or clear a
strategy, move them to another account, or delete them. The **Active Account**
picker at the bottom of the side menu shows one account, several, or all of them combined, and every
report follows it.

=== "Bulk actions"

    ![Bulk Actions with two AMZN legs ticked and Assign Strategy chosen, ready to set them to Put Credit Spread](../../assets/images/trader-log/bulk-actions.webp){ .screenshot loading=lazy }

=== "Account picker"

    ![Active Account picker at the bottom of the side menu with All Accounts, Demo Brokerage and Demo IRA ticked](../../assets/images/trader-log/account-picker.webp){ .screenshot loading=lazy }

Next: [Calendar and daily review](calendar.md).
