/* Скрипты демо-сайта. */

// Демо-форма: без сервера. При отправке показываем блок «Заявка принята».
document.addEventListener('DOMContentLoaded', function () {
  var form = document.querySelector('#contact form');
  var success = document.querySelector('.form-success');
  if (!form || !success) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // страховка: даже если нативная валидация обойдена, пустая форма не должна показать «принята»
    if (!form.checkValidity()) return;
    success.classList.add('visible');
    success.setAttribute('tabindex', '-1');
    success.focus();
    form.reset();
  });
});
