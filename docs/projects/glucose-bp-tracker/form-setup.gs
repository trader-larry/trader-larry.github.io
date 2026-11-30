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

  const form = FormApp.create('Morning fasting glucose and BP');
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
