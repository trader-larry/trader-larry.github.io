# FAQ

??? question "Does it cost anything?"
    No. It runs in Google Sheets and Google Forms, which are free with any
    Google account.

??? question "Can you see my readings?"
    No. **Make a copy** creates your own Sheet in your own Google Drive. Your
    Form writes to your copy, and nothing is sent to me or anyone else unless
    you share it.

??? question "Why does Google warn me about the script?"
    Any Apps Script that creates a Form asks for permission the first time, and
    scripts that Google hasn't reviewed show the **Google hasn't verified this
    app** screen. Choose **Advanced > Go to project**, then **Allow**. The script
    runs only in your own copy, and you can read every line of it in
    **Extensions > Apps Script** or on the
    [Getting started](getting-started.md#the-setup-script) page. If you'd rather
    not run it, create the Form [by hand](getting-started.md#3-create-your-google-form).

??? question "I don't see the Glucose tracker menu"
    Reload the Sheet and wait a few seconds; the menu appears after the Sheet
    has loaded. If it still isn't there, open **Extensions > Apps Script**,
    paste in the [setup script](getting-started.md#the-setup-script), click
    **Save**, and reload.

??? question "The Dashboard doesn't show my readings"
    Check that **Responses tab** on the Settings tab matches the name of the tab
    your Form writes to (for example `Form Responses 1`), and that the Form's
    question titles start with the words in
    [step 3](getting-started.md#3-create-your-google-form). The Dashboard finds
    each column by its title.

??? question "The demo numbers look thin, or the 7-day column is empty"
    The Dashboard's windows count back from today, and the demo readings end on
    November 29, 2026. As time passes, fewer of them fall inside the windows.
    Once you clear the demo data and log your own readings, the windows fill up.

??? question "Why is my estimated A1c lower than my lab A1c?"
    The estimate uses only your fasting readings, which are usually your lowest
    of the day. A lab A1c reflects your glucose around the clock, including after
    meals. Use the **Lab A1c** tab to see how far apart they usually are for you.

??? question "Can I log in mmol/L?"
    Yes. Set **Glucose units** to `mmol/L` on the Settings tab and type your
    readings in mmol/L. Leave the target ranges in mg/dL; the Sheet converts for you.

??? question "Can I track only glucose?"
    Yes. Set **Track blood pressure** to **No** on the Settings tab, and leave
    the blood pressure questions out of your Form (or just skip them).

??? question "Can I log more than one reading a day?"
    The tracker is built for one morning fasting reading a day. Extra readings
    are counted in the averages, which mixes fasting and after-meal numbers, so
    keep it to the fasting reading.

??? question "Can I share it with my doctor?"
    Yes. Use **Share** in Google Sheets to give them view access, or
    **File > Download** to send a PDF or Excel file.

??? question "Is this medical advice?"
    No. It's a personal record-keeping tool. The ranges are general guidelines
    from the American Diabetes Association and the estimated A1c is not a lab
    result. Talk to your doctor about your readings and targets.
