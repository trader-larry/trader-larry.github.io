# Glucose and Blood Pressure Tracker

A free Google Sheets template for logging your morning fasting glucose, and
optionally your blood pressure and pulse, from your phone. You type each reading
into a short Google Form, and the Sheet turns the entries into 7, 30 and 90-day
averages, an estimated A1c, color-coded ranges and two charts. A setup script
builds the Form for you. Everything stays in your own Google account.

[:material-content-copy: Make a copy](https://docs.google.com/spreadsheets/d/1J_bY75l3lpX58nFIZ6s7qPdWlIvQP-N6-yO-DtF-Wfg/copy){ .md-button .md-button--primary target=_blank rel=noopener }
[:material-rocket-launch: Get started](getting-started.md){ .md-button }

!!! info "About the copy"
    The link opens Google's **Make a copy** page. Your copy comes with about 90
    days of made-up demo readings, so the Dashboard and charts show something
    straight away. None of it is a real person's data, and the
    [Getting started](getting-started.md#5-clear-the-demo-data) steps show how to clear it.

![Dashboard tab with demo data: latest reading of 110 marked Elevated, 7, 30 and 90-day glucose averages highlighted by range, blood pressure averages, and an estimated A1c of 5.8% next to the latest lab A1c](../../assets/images/glucose-bp-tracker/1-dashboard.webp){ .screenshot }

## Why I built it

I wanted a quick way to log a morning fasting reading from my phone, in a few
seconds, and see the trend and a rough A1c without signing up for another app
or handing my readings to someone else's server. Google Forms and Sheets
already do that for free, and the result is a plain spreadsheet I can share
with my doctor.

## At a glance

| | |
|---|---|
| **Runs on** | Google Sheets and Google Forms, in any browser or the Sheets app; log from any phone |
| **Cost** | Free, with any Google account |
| **Logs** | Date, fasting glucose, and optionally systolic, diastolic, pulse and notes |
| **Units** | mg/dL or mmol/L |
| **Shows** | Latest reading, 7, 30 and 90-day averages, lowest, highest, share in the normal range, estimated A1c, lab A1c, and two charts |
| **Privacy** | Your copy, its Form and your readings stay in your own Google Drive; nothing is sent to me |
| **Setup** | About five minutes; a menu item builds and links the Form for you |

## Highlights

- **Log from your phone:** a four-question Google Form you can add to your home
  screen like an app.
- **Automatic Form setup:** **Glucose tracker > Create my Google Form** builds the
  Form, links it to the Sheet and puts the link on the Settings tab.
- **Rolling averages:** last 7, 30 and 90 days, with the number of readings,
  the lowest and highest, and the share in your normal range.
- **Color-coded ranges:** green for normal, amber for elevated and red above
  that, using the American Diabetes Association fasting ranges or your own.
- **Estimated A1c** from your 90-day fasting average, next to your latest lab
  result so you can see how well they match.
- **Blood pressure and pulse** averages and a morning blood pressure chart, or
  switch them off if you only track glucose.
- **Charts:** fasting glucose against your target lines, and systolic and
  diastolic over time.

See the full [feature tour](features.md) or the [screenshots](screenshots.md).

!!! warning "Not medical advice"
    This tracker is for personal record keeping. The estimated A1c is not a lab
    result, and the ranges are general guidelines. Share your readings with your
    doctor and follow their advice.
