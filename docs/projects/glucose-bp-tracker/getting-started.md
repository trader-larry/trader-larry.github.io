# Getting started

About five minutes. You need a free Google account and nothing else.

## 1. Make your own copy

Open the [Make a copy](https://docs.google.com/spreadsheets/d/1J_bY75l3lpX58nFIZ6s7qPdWlIvQP-N6-yO-DtF-Wfg/copy){ target=_blank rel=noopener } link and click
**Make a copy**. Google saves it in your own Drive. Your copy, its Form and your
readings stay in your Google account; I can't see any of them.

## 2. Choose your settings

On the **Settings** tab, the blue cells are the ones you can change:

| Setting | What it does |
|---|---|
| **Glucose units** | `mg/dL` (US) or `mmol/L`. Type your readings in this unit. |
| **Normal fasting range, low and high** | 70 to 99 mg/dL by default. Readings in this range count as normal. |
| **Elevated range, high** | 125 mg/dL by default. 100 to 125 is the prediabetes range; 126 and above is in the diabetes range. |
| **Track blood pressure** | `Yes` or `No`. `No` hides blood pressure on the Dashboard. |
| **Responses tab** | The tab your Form writes to. The setup script fills this in. |

The ranges are always in mg/dL, even if you log in mmol/L. If your doctor gave
you different targets, use theirs.

## 3. Create your Google Form

=== "Automatic (recommended)"

    1. Reload the Sheet. A **Glucose tracker** menu appears at the top.
    2. Choose **Glucose tracker > Create my Google Form**.
    3. The first time, Google asks you to approve the script. Choose your account,
       then **Advanced > Go to project**, then **Allow**. The script only works
       inside your own copy.

    The script builds the Form, links it to the Sheet, points the Dashboard at
    the new **Form Responses** tab and puts the Form's link on the Settings tab.

    !!! tip "No Glucose tracker menu?"
        Open **Extensions > Apps Script**, paste in the
        [setup script](#the-setup-script), click **Save**, then reload the Sheet.

=== "By hand"

    1. Go to [forms.google.com](https://forms.google.com){ target=_blank rel=noopener }
       and start a blank form.
    2. Add these questions in this order, with these titles:

        | Title | Type |
        |---|---|
        | Date | Date, required |
        | Fasting glucose | Short answer, required, Response validation: Number |
        | Systolic (top number) | Short answer, optional |
        | Diastolic (bottom number) | Short answer, optional |
        | Pulse | Short answer, optional |
        | Notes | Paragraph, optional |

        Leave out the blood pressure questions if you don't track it.
    3. In the Form, open **Responses > Link to Sheets > Select existing
       spreadsheet** and pick your copy. Google adds a tab named
       **Form Responses 1**.
    4. On the Settings tab, type that tab name into **Responses tab**.

    The titles must start with the words above, because the Dashboard finds
    each column by its title.

## 4. Put the Form on your phone

Open the Form's link (it's on the Settings tab) on your phone, then:

=== "Android"

    In Chrome, open the **⋮** menu and choose **Add to Home screen**.

=== "iPhone"

    In Safari, tap **Share**, then **Add to Home Screen**.

Each morning, tap the icon, enter your reading and press **Submit**. The
Dashboard updates within a few seconds.

## 5. Clear the demo data

Your copy starts with about 90 days of made-up readings (September 1 to
November 29, 2026) and one made-up lab result, so the Dashboard and charts
show something. To clear them:

1. Choose **Glucose tracker > Clear sample data**, or select rows 2 and down on
   the **Responses** tab and press ++delete++.
2. On the **Lab A1c** tab, delete row 2.

Once your Form is set up, the Dashboard reads your **Form Responses** tab
instead, and you can delete the **Responses** tab.

!!! note
    The Dashboard's windows count back from today, so the demo numbers thin out
    as time passes.

## Add a lab A1c

When you get a lab A1c result, type its date and value on the **Lab A1c** tab.
The tab shows the estimate from your fasting readings in the 90 days before that
date, the difference, and how many readings it used. The Dashboard shows the
latest lab result next to the current estimate.

## The setup script

The **Glucose tracker** menu comes from a small Google Apps Script that's
already inside the copy. If your copy doesn't show the menu, paste this into
**Extensions > Apps Script**:

<!-- SCRIPT -->
