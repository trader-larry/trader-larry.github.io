---
title: MOS Wheel Trade Campaign Summary - Entry Aug 25, 2026
date: 2026-12-19
slug: mos-wheel-2026-08-25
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
# MOS Wheel Trade Campaign Summary - Entry Aug 25, 2026

- **Underlying:** The Mosaic Company (MOS)
- **Status:** Closed via Assignment (200 shares called away at $21.00)
- **Holding Period:** 115 Days (Aug 25, 2026 – Dec 18, 2026)

| Peak Capital Deployed | Option Premium (Net) | Dividends | Total Net P&L (After Fees) | Return on Peak Capital | Annualized Return |
| ---: | ---: | ---: | ---: | ---: | ---: |
| **$4,091.50** | **$279.01** | **$44.00** | **+$431.42** | **+10.54%** | **33.47%** |

((more))

*A second, smaller MOS campaign ran alongside this one: [MOS Wheel (Entry Sep 14, 2026)](2026-12-19-mos-wheel-trade-campaign-sep-14.md).*

---

## 1. Trade Thesis & Opening Puts (Aug 25 – Oct 12, 2026)

![MOS daily chart since 2020 showing the long-term support zone and the initial short put](../../assets/images/blog/mos-wheel/mos-2026-12-19-long-term.webp)

* **Thesis:** MOS was trading at an attractive entry price. The plan was to get paid to wait with cash-secured puts, take shares if assigned, then sell covered calls for income until the price stabilized, exiting at an attractive annualized return.
* **Position Sizing Plan:** If the short put was assigned, the plan was to increase the position size near entry, based on the long-term support zone that has held since 2020 (see chart), unless significant adverse headlines changed the picture.
* **Put Leg 1:** Sold to Open 1 MOS Sep 18 2026 $21 Put @ **$0.22** (+$21.34 net of $0.65 commission and $0.01 fee). It **expired worthless** on Sep 18, keeping the full premium.
* **Put Leg 2:** Sold to Open 1 MOS Oct 16 2026 $22 Put @ **$0.28** (+$27.34 net). MOS fell well below $22, and the put was **assigned early** on Oct 12, four days before expiration.
* **Put Premium Total:** **$48.68**

---

## 2. Assignment & Averaging Down (Oct 12 – 13, 2026)

![MOS daily chart from 2025 showing the short put, assignment and second share purchase, and exit via assignment at the $21 strike](../../assets/images/blog/mos-wheel/mos-2026-12-19-campaign.webp)

* **Put Assignment:** Bought 100 shares of MOS @ **$22.00** (−$2,200.00). With MOS near $18.92, these shares were about $308 under water on arrival.
* **Added Shares:** As planned, with the support zone holding and no major adverse headlines, bought 100 more shares @ **$18.915** (−$1,891.50) to average down.
* **Average Cost:** **$20.46/share** on 200 shares ($4,091.50 total), the campaign's peak capital.

> *Cost basis map (per share, 200 shares):*
>
> * **Average Share Cost:** $20.46
> * **After Put Premiums:** $20.21
> * **After Oct Call Premium:** $19.59
> * **After Call Roll:** $19.06
> * **After Dividend (final breakeven):** $18.84
> * **Exit (Call Strike):** $21.00 (+$2.16 above final breakeven)

---

## 3. Covered Calls & Roll (Oct 13 – Nov 20, 2026)

* **First Calls:** Sold to Open 2 MOS Nov 20 2026 $21 Calls @ **$0.63** (+$124.67 net of $1.30 commission and $0.03 fees). The $21 strike sat above the $20.46 average cost, so assignment would lock in a gain.
* **Roll at Expiration (Nov 20):** MOS finished below $21, so the calls were nearly worthless.
  * **Buy to Close:** 2 Nov 20 $21 Calls @ **$0.03** (−$6.02 total, $0.01 fee each)
  * **Sell to Open:** 2 MOS Dec 18 2026 $21 Calls @ **$0.56** and **$0.57** (+$111.68 net)
  * **Net Roll Credit:** **+$105.66**, same strike, 28 days out
* **Dividend:** $0.22/share on 200 shares, **$44.00**, paid Dec 18.

---

## 4. Final Assignment & Ledger Reconciliation (Dec 18, 2026 / Settled Dec 21, 2026)

* **Exit Event:** MOS closed above $21 at December expiration. Both calls were assigned, and 200 shares were sold at **$21.00** (+$4,199.91 after a $0.09 fee).

| Date | Action | Symbol / Contract | Qty | Fill Price | Comm. & Fees | Net Cash Flow |
| :--- | :--- | :--- | :---: | ---: | ---: | ---: |
| Aug 25, 2026 | Sell to Open | MOS260918P21 | −1 | $0.22 | $0.66 | +$21.34 |
| Sep 15, 2026 | Sell to Open | MOS261016P22 | −1 | $0.28 | $0.66 | +$27.34 |
| Sep 18, 2026 | Expired | MOS260918P21 | +1 | — | $0.00 | $0.00 |
| Oct 12, 2026 | Put Assigned / Bought Stock | MOS (MOS261016P22) | +100 | $22.00 | $0.00 | −$2,200.00 |
| Oct 13, 2026 | Buy Stock | MOS | +100 | $18.915 | $0.00 | −$1,891.50 |
| Oct 13, 2026 | Sell to Open | MOS261120C21 | −2 | $0.63 | $1.33 | +$124.67 |
| Nov 20, 2026 | Buy to Close (Roll) | MOS261120C21 | +2 | $0.03 | $0.02 | −$6.02 |
| Nov 20, 2026 | Sell to Open (Roll) | MOS261218C21 | −2 | $0.56 / $0.57 | $1.32 | +$111.68 |
| Dec 18, 2026 | Dividend | MOS | — | $0.22 | $0.00 | +$44.00 |
| Dec 18, 2026 | Calls Assigned / Sold Stock | MOS (MOS261218C21) | −200 | $21.00 | $0.09 | +$4,199.91 |
| **Totals** | **Closed Campaign** | **115 Days** | **0** | — | **$4.08** | **+$431.42** |

---

## 5. P&L by Leg

| Leg | P&L |
| :--- | ---: |
| Cash-Secured Puts (2) | +$48.68 |
| Covered Calls (incl. roll) | +$230.33 |
| Stock (200 sh, $20.46 avg → $21.00) | +$108.41 |
| Dividend | +$44.00 |
| **Total** | **+$431.42** |

Option premium and the dividend made up about three quarters of the profit. The stock only needed to recover to $21, $0.54 above the $20.46 average cost.

---

## 6. Takeaways

* The early put assignment at $22 started the share position $308 under water, but buying 100 more near $18.92 brought the average cost under the $21 call strike, which made every assignment outcome profitable.
* Rolling calls on expiration day for $0.03 each kept the income going for 28 more days at the same strike.
* Measured on peak capital over the full 115 days, the campaign returned 10.54%, or 33.47% annualized.
