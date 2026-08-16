/* muve prototype — tiny same-origin event bus so the pro and client apps can
   talk to each other live inside the showcase (and across tabs). Harmless when
   an app runs standalone (nothing else is listening). */
(function () {
  var ch = ('BroadcastChannel' in window) ? new BroadcastChannel('muve-demo') : null;
  var subs = [];
  if (ch) ch.addEventListener('message', function (e) { subs.forEach(function (f) { f(e.data); }); });
  else window.addEventListener('storage', function (e) {
    if (e.key === 'muve-demo' && e.newValue) { try { subs.forEach(function (f) { f(JSON.parse(e.newValue)); }); } catch (_) {} }
  });
  window.muveBus = {
    publish: function (msg) { if (ch) ch.postMessage(msg); else localStorage.setItem('muve-demo', JSON.stringify(Object.assign({ _t: +new Date() }, msg))); },
    subscribe: function (fn) { subs.push(fn); },
  };
})();
