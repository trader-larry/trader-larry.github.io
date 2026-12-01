# How it works

Getting trades in takes a few clicks: add an account, upload the broker's CSV,
and the journal rebuilds each trade from its fills. Everything after that is
review.

## 1. Add your accounts

Each broker account gets its own row, with how many executions it holds and
when it was last updated. The **Actions** menu uploads a CSV, adds a single
execution by hand, shows the upload history, or renames or deletes the account.

![Account Management: two Schwab demo accounts with the Actions menu open](../../assets/images/trading-journal/accounts.webp){ .screenshot loading=lazy }

## 2. Import a broker CSV

Pick the account, choose the CSV you exported from the broker, and click
**Analyze & Save Trades**. The import reads Fidelity, Schwab, tastytrade and
E\*Trade exports and groups the fills into
trades.

![Import Trades: file picker for the Demo Brokerage account](../../assets/images/trading-journal/import-trades.webp){ .screenshot loading=lazy }

## 3. Review the dashboard

The dashboard lists every trade for the dates and filters you pick: date range,
symbol, strategy and status (open, win or loss). Closed spreads show their net
P&L; open legs wait until they're closed.

![Trade Journal Dashboard: one day of trades with merged spreads marked WIN and open legs marked OPEN](../../assets/images/trading-journal/dashboard.webp){ .screenshot loading=lazy }

## 4. Merge the legs into one trade

A credit spread arrives from the broker as four executions: sell to open, buy
to open, then the two closing fills. The journal merges them into one row with
both strikes and the net result. Click **+** to see the legs underneath.

![A merged AMD put credit spread expanded to show its four child executions](../../assets/images/trading-journal/merged-spread.webp){ .screenshot loading=lazy }

## 5. Clean up in bulk

Tick any rows and use **Bulk Actions** to merge or unmerge them, set or clear a
strategy, move them to another account, or delete them. The **Active Account**
picker at the top shows one account, several, or all of them combined, and every
report follows it.

=== "Bulk actions"

    ![Bulk Actions menu: Merge, Unmerge, Assign Strategy, Clear Strategy, Assign Account and Delete](../../assets/images/trading-journal/bulk-actions.webp){ .screenshot loading=lazy }

=== "Account picker"

    ![Active Account picker with All Accounts, Demo Brokerage and Demo IRA ticked](../../assets/images/trading-journal/account-picker.webp){ .screenshot loading=lazy }

Next: [Calendar and daily review](calendar.md).
