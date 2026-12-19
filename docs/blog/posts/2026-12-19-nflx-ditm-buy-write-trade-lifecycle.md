---
title: NFLX DITM Buy-Write Trade Lifecycle Summary - Entry Oct 21, 2026
date: 2026-12-19
slug: nflx-ditm-buy-write-2026-10-21
categories:
  - Trading
  - Options
tags:
  - NFLX
  - Buy-Write
draft: false
authors:
  - larry
---
# NFLX DITM Buy-Write Trade Lifecycle Summary - Entry Oct 21, 2026

>  - **Underlying:** Netflix, Inc. (`NFLX`) 
>  - **Status:** Closed via Assignment                                                        
>  - **Holding Period:** 58 Days (`Oct 21, 2026 – Dec 18, 2026`)

| Net Capital Deployed | Initial Downside Cushion | Total Net P&amp;L (After Fees) | Return on Net Capital | Annualized Return |
| :-------------------- | :------------------------ | :------------------------------ | :--------------------- | :----------------- |
| **$5,940.68** | **9.73%** ($6.40/sh) | **+$238.52** | **+4.02%** | **25.27%** |

((more))

---

## 1. Initial Opening &amp; Trade Thesis (`Oct 21, 2026`)

![NFLX DITMBW](../../assets/images/blog/nflx-buy-write/nflx-2026-12-19-long-term.webp)

- **Execution Legs:**
  - **Long Equity:** Bought `100` shares of `NFLX` @ **$65.81** (`-$6,581.00`)
  - **Short Call:** Sold to Open `1` `NFLX Nov 20 2026 $60.00 Call` @ **$6.41** (`+$640.32` net of `$0.65` commission and `$0.03` fee)
  - **Net Initial Debit:** **$5,940.68** (`$59.41/share` initial breakeven)
- **Strategy Rationale &amp; Risk Profile:**
  - **Capital Preservation &amp; Downside Buffer:** Selecting the `$60.00` strike (`$5.81` in-the-money) captured `$5.81` in intrinsic value plus `$0.60` in extrinsic time value (`$6.41` total premium), insulating the position against up to a **9.73%** drop in `NFLX` before incurring principal loss.
  - **Target Yield:** Designed as a 30-DTE defensive income play targeting a **$59.32** initial net profit (`1.00%` static return over 30 days, or `12.15%` annualized) if `NFLX` remained at or above `$60.00` at November expiration.

---

## 2. Entry, Downside Protection &amp; Strike Map

![NFLX DITMBW](../../assets/images/blog/nflx-buy-write/nflx-2026-12-19-apr-dec.webp)

> *Visual mapping of key price thresholds across the trade lifecycle:*
>
> - **Stock Entry Price:** `$65.81`
> - **Target Short Call Strike:** `$60.00` (`-$5.81` / `-8.83%` ITM buffer)
> - **Initial Breakeven:** `$59.41` (`-$6.40` / `-9.73%` downside cushion)
> - **Post-Roll Breakeven:** `$57.61` (`-$8.20` / `-12.46%` total downside cushion)

---

## 3. Trade Management &amp; Roll Execution (`Nov 20, 2026`)

- **Market Trigger:** By November 20 expiration, `NFLX` pulled back from `$65.81` toward the `$60.00` strike, compressing the `Nov 20 $60.00 Call` extrinsic value down to `$0.02` while leaving the `$60.00` strike intact.
- **Roll Mechanics (Same-Strike Calendar Roll — 28 DTE):**
  - **Buy to Close:** `1` `NFLX Nov 20 2026 $60.00 Call` @ **$0.02** (`-$2.01` net of `$0.01` fee)
  - **Sell to Open:** `1` `NFLX Dec 18 2026 $60.00 Call` @ **$1.82** (`+$181.34` net of `$0.65` commission and `$0.01` fee)
  - **Net Roll Credit:** **+$179.33** (`+$1.79/share`)
- **Impact on Position:**
  - Lowered effective cost basis / breakeven from **$59.41** down to **$57.61** (expanding total downside protection from `9.73%` to **12.46%** from original entry).
  - Quadrupled the position's maximum profit potential from `$59.32` to **$238.52** without adding new capital or lowering the strike price.

---

## 4. Final Close &amp; Ledger Reconciliation (`Dec 18, 2026` / Settled `Dec 21, 2026`)

- **Exit Event:** `NFLX` closed above `$60.00` at December expiration, resulting in automatic assignment of the `Dec 18 $60.00 Call` (`100` shares called away at `$60.00/share`, netting **$5,999.87** after `$0.13` regulatory fee).

| Date | Action | Symbol / Contract | Qty | Fill Price | Comm. &amp; Fees | Net Cash Flow |
| :---------------- | :--------------------- | :------------------------ | :-----: | :----------: | :----------------: | :-------------: |
| **Oct 21, 2026** | Buy Stock | `NFLX` | +100 | $65.81 | $0.00 | -$6,581.00 |
| **Oct 21, 2026** | Sell to Open | `NFLX261120C60` | -1 | $6.41 | $0.68 | +$640.32 |
| **Nov 20, 2026** | Buy to Close (Roll) | `NFLX261120C60` | +1 | $0.02 | $0.01 | -$2.01 |
| **Nov 20, 2026** | Sell to Open (Roll) | `NFLX261218C60` | -1 | $1.82 | $0.66 | +$181.34 |
| **Dec 18, 2026** | Assigned / Sold Stock | `NFLX` (`NFLX261218C60`) | -100 | $60.00 | $0.13 | +$5,999.87 |
| **Totals** | **Closed Lifecycle** | **58 Days Held** | **0** | — | **$1.48** | **+$238.52** |

## 5. Trade Lifecycle Recap

**Underlying:** Netflix, Inc. (`NFLX`) | **Account:** Brokerage | **Status:** Closed via Assignment | **Holding Period:** 58 Days (`Oct 21, 2026 – Dec 18, 2026`)

| Net Capital Deployed | Initial Downside Cushion | Total Net P&amp;L (After Fees) | Return on Net Capital | Annualized Return |
| :-------------------- | :------------------------ | :------------------------------ | :--------------------- | :----------------- |
| **$5,940.68** | **9.73%** ($6.40/sh) | **+$238.52** | **+4.02%** | **25.27%** |