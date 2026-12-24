// Consulting page: a button that copies our email address, for visitors whose
// computer has no mail app, so the email button opens nothing. The button stays
// hidden when the browser cannot copy.
(function () {
  if (!navigator.clipboard || !navigator.clipboard.writeText) return;
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-copy]').forEach(function (button) {
      var label = button.querySelector('span');
      var original = label.textContent;
      var timer;
      button.hidden = false;
      button.addEventListener('click', function () {
        navigator.clipboard.writeText(button.getAttribute('data-copy')).then(
          function () {
            label.textContent = 'تم نسخ البريد';
          },
          function () {
            label.textContent = 'لم ننجح في النسخ، انسخه يدوياً';
          }
        );
        clearTimeout(timer);
        timer = setTimeout(function () {
          label.textContent = original;
        }, 2500);
      });
    });
  });
})();
