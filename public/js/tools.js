// Academy tools filter: pick a level and a use, and only the matching tools stay on screen.
// Without this script every tool shows and the filter buttons stay hidden.
(function () {
  var box = document.querySelector('[data-tools]');
  if (!box) return;
  var bar = box.querySelector('[data-tool-filters]');
  var buttons = box.querySelectorAll('[data-filter]');
  var cards = box.querySelectorAll('[data-tool]');
  var groupsEls = box.querySelectorAll('[data-tool-group]');
  var count = box.querySelector('[data-tool-count]');
  var empty = box.querySelector('[data-tool-empty]');
  var state = { level: '', use: '' };
  var en = document.documentElement.lang === 'en';

  function has(list, value) {
    return !value || (' ' + list + ' ').indexOf(' ' + value + ' ') !== -1;
  }

  function apply() {
    var shown = 0;
    cards.forEach(function (card) {
      var ok = has(card.getAttribute('data-level'), state.level) && has(card.getAttribute('data-use'), state.use);
      card.hidden = !ok;
      if (ok) shown++;
    });
    groupsEls.forEach(function (group) {
      group.hidden = !group.querySelector('[data-tool]:not([hidden])');
    });
    buttons.forEach(function (b) {
      var on = state[b.getAttribute('data-filter')] === b.getAttribute('data-value');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var filtered = state.level || state.use;
    count.textContent = !filtered ? '' : en ? 'Showing ' + shown + ' of ' + cards.length + ' tools.' : 'تظهر ' + shown + ' من ' + cards.length + ' أداة.';
    empty.hidden = shown > 0;
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      state[b.getAttribute('data-filter')] = b.getAttribute('data-value');
      apply();
    });
  });

  bar.hidden = false;
  apply();
})();
