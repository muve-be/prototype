/**
 * If you change `features.js`, re-paste the FEATURES array below and re-run to
 * regenerate (it makes a fresh Form each run).
 */
function buildMuveSurvey() {
  // ---- mirror of shared/features.js (name + surface) ----
  var FEATURES = [
    { n: 'Daily "today" home + streak', s: 'client' },
    { n: 'Guided exercise player', s: 'client' },
    { n: 'Pain check-in (before/after)', s: 'client' },
    { n: 'Progress charts', s: 'client' },
    { n: '"Why this exercise" education', s: 'client' },
    { n: 'Chat with your physio', s: 'client' },
    { n: 'Appointments + reschedule requests', s: 'client' },
    { n: 'Guided first-run onboarding', s: 'client' },
    { n: 'Smart reminders', s: 'client' },
    { n: 'Symptom questionnaires (PROMs)', s: 'client' },
    { n: 'Record-yourself form check', s: 'client' },
    { n: 'Client roster + triage', s: 'pro' },
    { n: 'Exercise library w/ video', s: 'pro' },
    { n: 'Program builder', s: 'pro' },
    { n: 'Reusable protocol templates', s: 'pro' },
    { n: 'Scheduling / calendar', s: 'pro' },
    { n: 'Chat with clients', s: 'pro' },
    { n: 'Per-client progress dashboard', s: 'pro' },
    { n: 'Missed-session / pain-spike alerts', s: 'pro' },
    { n: 'Create custom exercises', s: 'pro' },
    { n: 'Clinical notes (SOAP)', s: 'pro' },
    { n: 'Outcome measures', s: 'pro' },
    { n: 'Multi-therapist practice', s: 'pro' },
    { n: 'Async video check-in', s: 'pro' },
    { n: 'Real-time sync (pro <-> client)', s: 'platform' },
    { n: 'NL / FR / EN', s: 'platform' },
    { n: 'Google / SSO sign-in', s: 'platform' },
    { n: 'GDPR / consent', s: 'platform' },
    { n: 'Wearable integration', s: 'platform' },
    { n: 'Data export', s: 'platform' },
  ];
  var SURFACES = [
    { key: 'client', label: 'Client app (mobile)' },
    { key: 'pro', label: 'Physio app (web)' },
    { key: 'platform', label: 'Platform' },
  ];

  var form = FormApp.create('muve — feature survey');
  form.setDescription(
    'We are building a physio client-monitoring platform with consumer-grade UX. ' +
    'You are the expert — tell us what matters. ~4 minutes, no sign-up.');
  form.setProgressBar(true);
  form.setCollectEmail(false);

  // ---- about you ----
  form.addMultipleChoiceItem().setTitle('Your role')
    .setChoiceValues(['Physiotherapist', 'Practice owner', 'Sports physio', 'Manual therapist', 'Student / other']);
  form.addMultipleChoiceItem().setTitle('Practice size')
    .setChoiceValues(['Solo', '2-5 therapists', '6-15', '16+']);

  // ---- per-surface: an importance grid + a must/nice/none grid ----
  SURFACES.forEach(function (sf) {
    var names = FEATURES.filter(function (f) { return f.s === sf.key; }).map(function (f) { return f.n; });
    form.addSectionHeaderItem().setTitle(sf.label);
    form.addGridItem()
      .setTitle(sf.label + ' — how important is each?')
      .setHelpText('1 = not important, 5 = critical')
      .setRows(names)
      .setColumns(['1', '2', '3', '4', '5']);
    form.addGridItem()
      .setTitle(sf.label + ' — must-have, nice-to-have, or not needed?')
      .setRows(names)
      .setColumns(['Must', 'Nice', "Don't need"]);
  });

  // ---- top 3 must-haves ----
  var top3 = form.addCheckboxItem()
    .setTitle('Your top 3 must-haves')
    .setHelpText('Pick up to 3 you would least want to live without.')
    .setChoiceValues(FEATURES.map(function (f) { return f.n; }));
  top3.setValidation(FormApp.createCheckboxValidation().requireSelectAtMost(3).build());

  // ---- pricing (Van Westendorp), EUR per therapist / month ----
  form.addSectionHeaderItem()
    .setTitle('Pricing')
    .setHelpText('Per therapist, per month, in EUR. Rough gut answers are fine.');
  var priceQs = [
    'At what price is it so cheap you would doubt its quality?',
    'At what price is it a bargain — great value?',
    'At what price does it start to feel expensive?',
    'At what price is it too expensive to consider?',
  ];
  priceQs.forEach(function (q) {
    form.addTextItem().setTitle(q)
      .setValidation(FormApp.createTextValidation().setHelpText('Enter a number').requireNumber().build());
  });

  // ---- responses -> a fresh Google Sheet ----
  var ss = SpreadsheetApp.create('muve — survey responses');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  Logger.log('Live form (share this): ' + form.getPublishedUrl());
  Logger.log('Edit form: ' + form.getEditUrl());
  Logger.log('Responses sheet: ' + ss.getUrl());
}
