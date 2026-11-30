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

[:material-download: Download form-setup.gs](form-setup.gs){ .md-button download }

Or copy it from here (the button at the top right of the box copies it all):

```javascript title="form-setup.gs"
/**
 * Morning Fasting Glucose and BP Tracker: form setup script.
 * Paste into Extensions > Apps Script in the tracker Sheet, save, then reload the Sheet.
 * A "Glucose tracker" menu appears with "Create my Google Form" and "Clear sample data".
 * Copies made with File > Make a copy keep this script.
 */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Glucose tracker')
    .addItem('Create my Google Form', 'createForm')
    .addItem('Clear sample data', 'clearSampleData')
    .addToUi();
}

function createForm() {
  const ss = SpreadsheetApp.getActive();
  const settings = ss.getSheetByName('Settings');
  const unit = settings.getRange('B5').getValue() || 'mg/dL';
  const trackBp = String(settings.getRange('B9').getValue()).toLowerCase() !== 'no';

  const form = FormApp.create('Morning fasting glucose');
  form.setDescription('Test before eating or drinking anything except water.' +
    (trackBp ? ' Blood pressure is optional.' : ''));

  const between = (min, max) => FormApp.createTextValidation()
    .requireNumberBetween(min, max)
    .setHelpText('Enter a number between ' + min + ' and ' + max + '.')
    .build();

  form.addDateItem().setTitle('Date').setRequired(true);
  form.addTextItem()
    .setTitle('Fasting glucose')
    .setHelpText('Reading in ' + unit + '.')
    .setRequired(true)
    .setValidation(unit === 'mmol/L' ? between(1, 40) : between(20, 700));

  if (trackBp) {
    form.addTextItem().setTitle('Systolic (top number)').setHelpText('Optional. mmHg.').setValidation(between(60, 260));
    form.addTextItem().setTitle('Diastolic (bottom number)').setHelpText('Optional. mmHg.').setValidation(between(30, 160));
    form.addTextItem().setTitle('Pulse').setHelpText('Optional. Beats per minute.').setValidation(between(30, 220));
  }

  form.addParagraphTextItem()
    .setTitle('Notes')
    .setHelpText('Optional. For example: late dinner, poor sleep, walked after dinner.');

  try { form.setPublished(true); } catch (e) { /* older forms are published by default */ }

  // Link the form to this Sheet. Google adds a new "Form Responses" tab.
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();

  let newSheet = null;
  for (let i = 0; i < 10 && !newSheet; i++) {
    newSheet = ss.getSheets().find(s => {
      const u = s.getFormUrl();
      return u && u.indexOf(form.getId()) !== -1;
    }) || null;
    if (!newSheet) Utilities.sleep(1000);
  }
  if (newSheet) settings.getRange('B10').setValue(newSheet.getName());

  const url = form.getPublishedUrl();
  settings.getRange('A11:C11').setValues([['Form link', url, 'Open this on your phone and add it to your home screen.']]);
  ss.toast(newSheet
      ? 'Form created. The link is on the Settings tab, and the Dashboard now reads "' + newSheet.getName() + '".'
      : 'Form created. The link is on the Settings tab. Type the new Form Responses tab name into Settings > Responses tab.',
    'Glucose tracker', 15);
}

function clearSampleData() {
  const ss = SpreadsheetApp.getActive();
  const sheet = ss.getSheetByName('Responses');
  if (!sheet) { SpreadsheetApp.getUi().alert('There is no sample "Responses" tab.'); return; }
  const last = sheet.getLastRow();
  if (last > 1) sheet.getRange(2, 1, last - 1, sheet.getLastColumn()).clearContent();
  SpreadsheetApp.getUi().alert('Sample rows cleared.');
}
```

What it does:

- **Create my Google Form** makes a Form called "Morning fasting glucose" in your
  Drive with the questions from step 3. It only accepts sensible numbers (20 to
  700 mg/dL, or 1 to 40 mmol/L, for glucose), and leaves out the blood pressure
  questions if **Track blood pressure** is **No**. It then links the Form to your
  Sheet and writes the new tab's name and the Form's link on the Settings tab.
- **Clear sample data** empties the demo rows on the **Responses** tab.

It doesn't read or send your readings anywhere.
