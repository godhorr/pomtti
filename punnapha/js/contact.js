/* ==========================================================
   CONTACT.JS — Date validation + form submit
   ========================================================== */

(function () {

  var checkin  = document.getElementById('checkin');
  var checkout = document.getElementById('checkout');
  var form     = document.getElementById('booking-form');
  var success  = document.getElementById('form-success');

  if (!checkin || !checkout || !form) return;

  var today = new Date().toISOString().split('T')[0];
  checkin.min  = today;
  checkout.min = today;

  checkin.addEventListener('change', function () {
    checkout.min = this.value;
    if (checkout.value && checkout.value < this.value) checkout.value = '';
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.style.display = 'none';
    if (success) {
      success.style.display = 'block';
      window.scrollTo({ top: success.offsetTop - 100, behavior: 'smooth' });
    }
  });

})();
