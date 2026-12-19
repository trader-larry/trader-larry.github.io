---
title: MOS Wheel Trade Campaign Summary - Entry Sep 14, 2026
date: 2026-12-19
slug: mos-wheel-2026-09-14
categories:
  - Trading
  - Options
tags:
  - MOS
  - Wheel
draft: false
authors:
  - larry
---
# MOS Wheel Trade Campaign Summary - Entry Sep 14, 2026

- **Underlying:** The Mosaic Company (MOS)
- **Status:** Closed via Assignment (100 shares called away at $21.00)
- **Holding Period:** 95 Days (Sep 14, 2026 – Dec 18, 2026)

| Peak Capital Deployed | Option Premium (Net) | Dividends | Total Net P&L (After Fees) | Return on Peak Capital | Annualized Return |
| ---: | ---: | ---: | ---: | ---: | ---: |
| **$2,100.00** | **$99.01** | **$22.00** | **+$120.96** | **+5.76%** | **22.13%** |

((more))

*This was a separate, smaller campaign that ran alongside the [first MOS wheel (Entry Aug 25, 2026)](2026-12-19-mos-wheel-trade-campaign.md).*

---

## 1. Trade Thesis & Opening Put (Sep 14 – Oct 15, 2026)

![MOS daily chart since 2020 showing the long-term support zone and the initial short put](../../assets/images/blog/mos-wheel/mos-2026-09-14-long-term.webp)

* **Thesis:** As in the first campaign, MOS was trading at an attractive entry price inside its long-term support zone. The plan was to get paid to wait with a cash-secured put, take shares if assigned, then sell covered calls for income until the price stabilized, exiting at an attractive annualized return.
* **Short Put:** Sold to Open 1 MOS Oct 16 2026 $21 Put @ **$0.20** (+$19.34 net of $0.65 commission and $0.01 fee).
* **Assignment:** MOS fell below $21, and the put was assigned on Oct 15, one day before expiration.

---

## 2. Assignment & Cost Basis (Oct 15, 2026)

![MOS daily chart from 2025 showing the short put and exit via assignment at the $21 strike](../../assets/images/blog/mos-wheel/mos-2026-09-14-campaign.webp)

* **Put Assignment:** Bought 100 shares of MOS @ **$21.00** (−$2,100.00), the campaign's peak capital.
* Unlike the first campaign, no shares were added. The call strike later matched the put strike, so the whole profit had to come from premium and the dividend.

> *Cost basis map (per share, 100 shares):*
>
> * **Assigned Share Cost:** $21.00
> * **After Put Premium:** $20.81
> * **After Oct Call Premium:** $20.50
> * **After Call Roll:** $20.01
> * **After Dividend (final breakeven):** $19.79
> * **Exit (Call Strike):** $21.00 (+$1.21 above final breakeven)

---

## 3. Covered Call & Roll (Oct 19 – Nov 20, 2026)

* **First Call:** Sold to Open 1 MOS Nov 20 2026 $21 Call @ **$0.31** (+$30.34 net of $0.65 commission and $0.01 fee).
* **Roll at Expiration (Nov 20):** MOS finished below $21, so the call was nearly worthless.
  * **Buy to Close:** 1 Nov 20 $21 Call @ **$0.03** (−$3.01 including $0.01 fee)
  * **Sell to Open:** 1 MOS Dec 18 2026 $21 Call @ **$0.53** (+$52.34 net)
  * **Net Roll Credit:** **+$49.33**, same strike, 28 days out
* **Dividend:** $0.22/share on 100 shares, **$22.00**, paid Dec 18.

---

## 4. Final Assignment & Ledger Reconciliation (Dec 18, 2026 / Settled Dec 21, 2026)

* **Exit Event:** MOS closed above $21 at December expiration. The call was assigned, and 100 shares were sold at **$21.00** (+$2,099.95 after a $0.05 fee).

| Date | Action | Symbol / Contract | Qty | Fill Price | Comm. & Fees | Net Cash Flow |
| :--- | :--- | :--- | :---: | ---: | ---: | ---: |
| Sep 14, 2026 | Sell to Open | MOS261016P21 | −1 | $0.20 | $0.66 | +$19.34 |
| Oct 15, 2026 | Put Assigned / Bought Stock | MOS (MOS261016P21) | +100 | $21.00 | $0.00 | −$2,100.00 |
| Oct 19, 2026 | Sell to Open | MOS261120C21 | −1 | $0.31 | $0.66 | +$30.34 |
| Nov 20, 2026 | Buy to Close (Roll) | MOS261120C21 | +1 | $0.03 | $0.01 | −$3.01 |
| Nov 20, 2026 | Sell to Open (Roll) | MOS261218C21 | −1 | $0.53 | $0.66 | +$52.34 |
| Dec 18, 2026 | Dividend | MOS | — | $0.22 | $0.00 | +$22.00 |
| Dec 18, 2026 | Call Assigned / Sold Stock | MOS (MOS261218C21) | −100 | $21.00 | $0.05 | +$2,099.95 |
| **Totals** | **Closed Campaign** | **95 Days** | **0** | — | **$2.04** | **+$120.96** |

---

## 5. P&L by Leg

| Leg | P&L |
| :--- | ---: |
| Cash-Secured Put | +$19.34 |
| Covered Calls (incl. roll) | +$79.67 |
| Stock (100 sh, $21.00 → $21.00) | −$0.05 |
| Dividend | +$22.00 |
| **Total** | **+$120.96** |

Bought and sold at the same $21 strike, the shares broke even apart from a $0.05 fee. Every dollar of profit came from option premium and the dividend.

---

## 6. Takeaways
