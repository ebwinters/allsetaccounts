// Sends the sign-up form without leaving the page, then clears it, so the
// fields are empty if someone comes back. Without JavaScript, the form still
// works as a normal form.
(function () {
  var form = document.querySelector('.signup');
  if (!form || !window.fetch) return;

  var button = form.querySelector('button[type="submit"]');
  var error = form.querySelector('.form-error');
  var label = button.textContent;

  function setSending(sending) {
    button.disabled = sending;
    button.textContent = sending ? 'Sending...' : label;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    error.hidden = true;
    setSending(true);

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    }).then(function (response) {
      setSending(false);
      if (response.ok) {
        form.reset();
        window.location.href = 'thanks.html';
      } else {
        // Formspree said no, for example because it wants a spam check.
        // Send it the normal way so its own page can explain.
        form.submit();
      }
    }).catch(function () {
      // No connection. Keep what they typed.
      setSending(false);
      error.hidden = false;
    });
  });
})();
