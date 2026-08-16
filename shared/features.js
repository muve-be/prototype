/* muve prototype — the feature catalog (4.1). Single source of truth for the
   survey (survey.html) and future showcase tagging. Throwaway seed; grouped by
   surface. Each: id · name · surface · desc · built (already in the prototype?). */
window.FEATURES = [
  // ---- Client (mobile) ----
  { id: 'today',        name: 'Daily "today" home + streak',        surface: 'client', desc: 'One calm screen: today’s session, week strip, streak, one CTA.', built: true },
  { id: 'player',       name: 'Guided exercise player',             surface: 'client', desc: 'Set-by-set logging with video, timer, "same as last time".', built: true },
  { id: 'pain',         name: 'Pain check-in (before/after)',       surface: 'client', desc: 'Slide-to-rate pain, flags high pain to the physio.', built: true },
  { id: 'progress',     name: 'Progress charts',                    surface: 'client', desc: 'Pain trend, adherence, per-exercise strength/ROM over time.', built: true },
  { id: 'education',    name: '"Why this exercise" education',      surface: 'client', desc: 'How-to, what you should feel, stop-if-pain guidance.', built: true },
  { id: 'chat_client',  name: 'Chat with your physio',             surface: 'client', desc: 'Two-way messaging, async video check-ins.', built: true },
  { id: 'appts_client', name: 'Appointments + reschedule requests', surface: 'client', desc: 'See visits, add to calendar, request reschedule/cancel.', built: true },
  { id: 'onboarding',   name: 'Guided first-run onboarding',        surface: 'client', desc: 'Connect to physio, meet the plan, log the first exercise.', built: false },
  { id: 'reminders',    name: 'Smart reminders',                    surface: 'client', desc: 'Nudges to do today’s session, non-punishing.', built: false },
  { id: 'proms',        name: 'Symptom questionnaires (PROMs)',     surface: 'client', desc: 'Validated outcome measures on a schedule.', built: false },
  { id: 'formcheck',    name: 'Record-yourself form check',         surface: 'client', desc: 'Film a rep, send to the physio for feedback.', built: false },

  // ---- Pro (web) ----
  { id: 'roster',       name: 'Client roster + triage',            surface: 'pro', desc: 'Who needs attention / is falling behind / on track, at a glance.', built: true },
  { id: 'library',      name: 'Exercise library w/ video',         surface: 'pro', desc: 'Searchable, region-grouped, filterable.', built: true },
  { id: 'builder',      name: 'Program builder',                   surface: 'pro', desc: 'Sets/reps/tempo/rest, per-exercise tips, home + clinic routines.', built: true },
  { id: 'templates',    name: 'Reusable protocol templates',       surface: 'pro', desc: 'Save, reuse, personalise per client.', built: true },
  { id: 'schedule',     name: 'Scheduling / calendar',             surface: 'pro', desc: 'Book/reschedule visits that surface on the client’s Today.', built: true },
  { id: 'chat_pro',     name: 'Chat with clients',                 surface: 'pro', desc: 'Two-way messaging; session pain/notes land in the thread.', built: true },
  { id: 'progress_pro', name: 'Per-client progress dashboard',     surface: 'pro', desc: 'Adherence, pain trend, load over time.', built: true },
  { id: 'alerts',       name: 'Missed-session / pain-spike alerts', surface: 'pro', desc: 'Get told when a client flags pain or goes quiet.', built: false },
  { id: 'customex',     name: 'Create custom exercises',           surface: 'pro', desc: 'Film + describe your own movements.', built: false },
  { id: 'notes',        name: 'Clinical notes (SOAP)',             surface: 'pro', desc: 'Documentation and goals per client.', built: false },
  { id: 'outcomes',     name: 'Outcome measures',                  surface: 'pro', desc: 'Track validated PROMs across the caseload.', built: false },
  { id: 'practice',     name: 'Multi-therapist practice',          surface: 'pro', desc: 'Shared library, roles, copy-and-personalise.', built: false },
  { id: 'video_pro',    name: 'Async video check-in',              surface: 'pro', desc: 'Record a weekly walkthrough for each client.', built: false },

  // ---- Platform ----
  { id: 'realtime',     name: 'Real-time sync (pro ↔ client)',     surface: 'platform', desc: 'Changes appear live on both sides.', built: true },
  { id: 'i18n',         name: 'NL / FR / EN',                      surface: 'platform', desc: 'Belgian market; localised throughout.', built: false },
  { id: 'sso',          name: 'Google / SSO sign-in',             surface: 'platform', desc: 'Fast, secure login.', built: false },
  { id: 'gdpr',         name: 'GDPR / consent',                   surface: 'platform', desc: 'Compliant data handling and patient consent.', built: false },
  { id: 'wearables',    name: 'Wearable integration',             surface: 'platform', desc: 'Pull activity/steps from devices.', built: false },
  { id: 'export',       name: 'Data export',                      surface: 'platform', desc: 'Export client data on demand.', built: false },
];
window.FEATURE_SURFACES = [
  { key: 'client',   label: 'Client app (mobile)' },
  { key: 'pro',      label: 'Physio app (web)' },
  { key: 'platform', label: 'Platform' },
];
