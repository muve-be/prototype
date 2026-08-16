/* muve prototype — tiny persisted client-state store (3.2). The BroadcastChannel
   bus is fire-and-forget: it only reaches pages already open. This localStorage
   store is the durable half — a logged session survives navigation (roster →
   detail → back) and page reloads. The client app is the sole writer
   (applySession); the pro pages are pure readers (on load and on live events).
   Seed matches the pages' hardcoded baseline, so a fresh state renders identically. */
(function () {
  var KEY = 'muve-demo-state';
  var SEED = {
    'Gijs De Smet': {
      recent: 'Logged 3/3 · pain 2/10', last: '2h ago', adh: 92, status: 'ok', note: 'On track',
      sessions: [
        { date: 'Sat 6', done: '3 / 3 done', pain: 7 },
        { date: 'Fri 5', done: '3 / 3 done', pain: 2 },
        { date: 'Wed 3', done: '3 / 3 done', pain: 3 },
        { date: 'Tue 2', done: '2 / 3 done', pain: 4 },
        { date: 'Mon 1', done: '3 / 3 done', pain: 2 },
      ],
      trend: [2, 2, 3, 4, 3, 7, 2],
      flag: { title: 'Pain 7/10 after Saturday’s session',
              sub: 'On “Wall sits” — Gijs noted a sharp twinge on the last set.' },
      appointment: { dayName: 'Tue', date: 9, time: '14:30' },
      apptRequest: null,   // client-initiated {kind:'reschedule'|'cancel', note} pending physio action
      messages: [],        // live chat messages beyond the static seed history
    },
  };
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (_) {} }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  window.muveStore = {
    // read the canonical state for a client (persisted override, else seed)
    client: function (name) {
      var s = load();
      return s[name] || SEED[name] || null;
    },
    // record a logged session; mutate + persist + return the new state
    applySession: function (evt) {
      var s = load(), name = evt.client;
      var c = s[name] || clone(SEED[name] || { recent: '', last: '', adh: 88, status: 'ok', note: 'On track', sessions: [], trend: [], flag: null });
      var spike = evt.pain >= 6;
      c.recent = 'Logged ' + evt.done + ' · pain ' + evt.pain + '/10';
      c.last = 'just now';
      c.adh = Math.min(99, (c.adh || 90) + 2);
      c.status = spike ? 'alert' : 'ok';
      c.note = spike ? ('Pain ' + evt.pain + '/10 flagged') : 'On track';
      c.sessions = [{ date: 'Just now', done: evt.done, pain: evt.pain, live: true }].concat(c.sessions || []);
      c.trend = (c.trend || []).concat([evt.pain]); if (c.trend.length > 8) c.trend = c.trend.slice(-8);
      if (spike) c.flag = { title: 'Pain ' + evt.pain + '/10 after today’s session',
                            sub: evt.note ? ('“' + evt.note + '”') : 'Gijs reported this straight after the session.' };
      s[name] = c; save(s);
      return c;
    },
    // live chat: read the thread / append a message ({from:'client'|'pro'|'system', text, time, kind})
    messages: function (name) {
      var s = load(), c = s[name] || SEED[name];
      return (c && c.messages) || [];
    },
    addMessage: function (name, msg) {
      var s = load();
      var c = s[name] || clone(SEED[name] || { recent: '', last: '', adh: 88, status: 'ok', note: 'On track', sessions: [], trend: [], flag: null, messages: [] });
      c.messages = (c.messages || []).concat([msg]);
      s[name] = c; save(s);
      return c;
    },
    // physio booked/rescheduled/cancelled a visit → persist it (clears any pending request)
    setAppointment: function (name, appt) {
      var s = load();
      var c = s[name] || clone(SEED[name] || { recent: '', last: '', adh: 88, status: 'ok', note: 'On track', sessions: [], trend: [], flag: null });
      c.appointment = appt || null;
      c.apptRequest = null;
      s[name] = c; save(s);
      return c;
    },
    // client flags a pain spike outside a session (flare-up check-in) → alert the physio
    flagPain: function (name, pain, note, time) {
      var s = load();
      var c = s[name] || clone(SEED[name] || { recent: '', last: '', adh: 88, status: 'ok', note: 'On track', sessions: [], trend: [], flag: null, messages: [] });
      c.status = 'alert';
      c.note = 'Pain ' + pain + '/10 flagged';
      c.recent = '⚠ Flagged pain ' + pain + '/10';
      c.last = 'just now';
      c.flag = { title: 'Pain ' + pain + '/10 flagged today', sub: note ? ('“' + note + '”') : 'Reported via a flare-up check-in (no session).' };
      c.trend = (c.trend || []).concat([pain]); if (c.trend.length > 8) c.trend = c.trend.slice(-8);
      c.painAlert = { pain: pain, note: note || '', time: time || 'just now' };   // drives the pro live banner
      s[name] = c; save(s);
      return c;
    },
    clearPainAlert: function (name) {
      var s = load(); if (s[name]) { s[name].painAlert = null; save(s); }
    },
    // client requests a reschedule/cancel (req = {kind, note} or null)
    setApptRequest: function (name, req) {
      var s = load();
      var c = s[name] || clone(SEED[name] || { recent: '', last: '', adh: 88, status: 'ok', note: 'On track', sessions: [], trend: [], flag: null });
      c.apptRequest = req || null;
      s[name] = c; save(s);
      return c;
    },
    reset: function () { try { localStorage.removeItem(KEY); } catch (_) {} },
  };
})();
