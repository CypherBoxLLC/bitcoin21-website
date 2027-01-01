// Consulting pages: a button that copies its data-copy text. It copies our email
// address for visitors whose computer has no mail app, and the Lightning invoice on
// the order result page. The button stays hidden when the browser cannot copy.
// data-copied holds the words shown after copying, when they are not about the email.
(function () {
  var en = document.documentElement.lang === 'en';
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
            label.textContent = button.getAttribute('data-copied') || (en ? 'Email copied' : 'تم نسخ البريد');
          },
          function () {
            label.textContent = en ? 'Could not copy. Please copy it by hand.' : 'لم ننجح في النسخ، انسخه يدوياً';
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
