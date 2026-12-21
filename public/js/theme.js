// Dark is the default theme. A visitor who picks light mode keeps it on every page.
// This file loads in <head> before the page draws, so the chosen theme shows without a flash.
(function () {
  var root = document.documentElement;
  var saved = null;
  try {
    saved = localStorage.getItem('b21-theme');
  } catch (e) {}
  root.setAttribute('data-theme', saved === 'light' ? 'light' : 'dark');

  function sync(button) {
    var dark = root.getAttribute('data-theme') === 'dark';
    button.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    buttons.forEach(function (button) {
      sync(button);
      button.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try {
          localStorage.setItem('b21-theme', next);
        } catch (e) {}
        buttons.forEach(sync);
      });
    });
  });
})();
