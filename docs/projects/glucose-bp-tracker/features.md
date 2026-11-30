# Features

## Dashboard

The **Dashboard** tab is the one you'll look at most. At the top is your
**latest reading**, its date and its range, such as **Elevated**.

Below it, a table of your fasting glucose over the **last 7, 30 and 90 days**:

- **Average**, in your chosen unit
- **Readings**, how many you logged in that window
- **Lowest** and **highest**
- **Share in normal range**, the percentage of readings in your normal range

The windows count back from today, so the table always shows recent readings.

![Dashboard tab with demo data: latest reading, glucose averages for 7, 30 and 90 days, blood pressure averages and estimated A1c](../../assets/images/glucose-bp-tracker/1-dashboard.webp){ .screenshot loading=lazy }

## Color-coded ranges

The latest reading and the averages are colored by range:

| Color | Fasting glucose (default) |
|---|---|
| Green | 70 to 99 mg/dL, the normal range |
| Amber | 100 to 125 mg/dL, the prediabetes range |
| Red | 126 mg/dL and above, the diabetes range on repeated tests |

These are the American Diabetes Association fasting criteria. Change them on the
**Settings** tab to match the targets your doctor gave you.

## Estimated A1c

The Dashboard estimates your A1c from your 90-day fasting average with the
ADAG formula:

```text
estimated A1c = (average mg/dL + 46.7) / 28.7
```

It's an estimate, not a lab result. Fasting readings are usually your lowest of
the day, so an estimate from them alone tends to come in lower than a lab A1c.

## Lab A1c comparison

Type each lab A1c result and its date on the **Lab A1c** tab. For every
result, the tab works out the estimate from your fasting readings in the 90 days
before that date, shows the difference, and counts the readings it used. Over
time you'll see how closely your morning readings track your lab results. The
Dashboard shows your latest lab result next to the current estimate.

![Lab A1c tab with one made-up lab result, the estimate from the 90 days before it, the difference and the number of readings used](../../assets/images/glucose-bp-tracker/3-lab-a1c.webp){ .screenshot loading=lazy }

## Blood pressure and pulse

If you log blood pressure, the Dashboard adds average **systolic**,
**diastolic** and **pulse** for the same 7, 30 and 90-day windows, plus how
many blood pressure readings you logged. Blood pressure is optional on every
entry, so you can log it some mornings and skip it on others. Set **Track
blood pressure** to **No** on the Settings tab to hide it altogether.

## Charts

Two line charts sit under the tables:

- **Fasting Glucose:** every reading, with dashed lines at the top of your
  normal and elevated ranges, so you can see at a glance which days were in range.
- **Morning Blood Pressure:** systolic and diastolic over time. Days without a
  blood pressure reading are skipped rather than drawn as zero.

![Fasting Glucose chart with 90 days of demo readings between dashed Normal limit and Elevated limit lines](../../assets/images/glucose-bp-tracker/2a-glucose-chart.webp){ .screenshot loading=lazy }

![Morning Blood Pressure chart with demo systolic and diastolic lines from September to November](../../assets/images/glucose-bp-tracker/2b-bp-chart.webp){ .screenshot loading=lazy }

## Logging from your phone

Each reading is one Google Form entry: date, fasting glucose, and optionally
systolic, diastolic, pulse and a note (for example "late dinner" or "sick").
Add the Form to your phone's home screen and it opens like an app. The Form
writes straight into your Sheet, so there's nothing to sync.

<div class="image-grid phones" markdown>
<figure markdown="span">
  ![The Google Form on a phone: title, a note to test before eating or drinking, and the required Date and Fasting glucose questions](../../assets/images/glucose-bp-tracker/5-form-phone.webp){ .screenshot loading=lazy }
  <figcaption>Date and glucose</figcaption>
</figure>
<figure markdown="span">
  ![The rest of the Form on a phone: optional Systolic, Diastolic, Pulse and Notes questions and the Submit button](../../assets/images/glucose-bp-tracker/6-form-phone-bottom.webp){ .screenshot loading=lazy }
  <figcaption>Optional blood pressure, pulse and notes</figcaption>
</figure>
</div>

## mg/dL or mmol/L

Choose your unit on the Settings tab and type readings in that unit. The
target ranges stay in mg/dL and the Sheet converts mmol/L readings for you
(1 mmol/L = 18.016 mg/dL).

## Setup script

A small Apps Script inside the copy adds a **Glucose tracker** menu with two items:

- **Create my Google Form** builds the Form with the right questions, links
  it to the Sheet, points the Dashboard at the new responses tab and puts the
  Form's link on the Settings tab.
- **Clear sample data** removes the made-up demo readings.

The script runs only in your own copy, under your own Google account. See
[Getting started](getting-started.md#the-setup-script) for the code.

## Tabs

| Tab | What it's for |
|---|---|
| **README** | The setup steps, inside the Sheet |
| **Dashboard** | Averages, estimated A1c, ranges and charts |
| **Settings** | Units, target ranges, blood pressure on or off, and which tab to read |
| **Lab A1c** | Your lab results next to the estimate from your readings |
| **Responses** | The demo readings, in the same layout a Form writes; delete it once your Form is set up |
| **Calc** | Helper columns for the Dashboard and charts; leave it as it is |
