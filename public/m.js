// Counts a page view. No cookies, nothing stored in the browser.
(function () {
  try {
    var body = JSON.stringify({ p: location.pathname, r: document.referrer });
    fetch('/api/hit', { method: 'POST', body: body, keepalive: true }).catch(function () {});
  } catch (e) {}
})();
