/* ==========================================================
   BOOKING.JS — Availability checker + form submit
   
   TODO for programmer:
   - Connect checkAvailability() to Choowap API
     API: https://www.choowap.com/iframe/pre_payment?...
     addi_id: 46798
   - Connect form submit to backend / email / LINE Notify
   ========================================================== */

(function () {

  /* ── Date inputs: min = today, auto-calc nights ── */
  var checkin  = document.getElementById('checkin');
  var checkout = document.getElementById('checkout');
  var nightsEl = document.getElementById('nights');

  var today = new Date().toISOString().split('T')[0];
  if (checkin)  checkin.min  = today;
  if (checkout) checkout.min = today;

  function calcNights() {
    if (!checkin.value || !checkout.value) return;
    var d1 = new Date(checkin.value);
    var d2 = new Date(checkout.value);
    var diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
    nightsEl.value = diff > 0 ? diff : '';
  }

  if (checkin) {
    checkin.addEventListener('change', function () {
      checkout.min = this.value;
      if (checkout.value && checkout.value <= this.value) checkout.value = '';
      calcNights();
    });
  }

  if (checkout) {
    checkout.addEventListener('change', calcNights);
  }

  /* ── Availability check ── */
  var checkBtn   = document.getElementById('check-avail-btn');
  var resultBox  = document.getElementById('avail-result');
  var rateEl     = document.getElementById('rate-display');
  var totalEl    = document.getElementById('total-display');

  /* Seasonal rates (update as needed) */
  var rates = {
    low:     8000,
    high:    10000,
    holiday: 15000,
  };

  function getSeason(dateStr) {
    var m = new Date(dateStr).getMonth() + 1;
    if (m >= 5 && m <= 10) return 'low';
    return 'high';
  }

  function formatTHB(n) {
    return '฿' + n.toLocaleString();
  }

  if (checkBtn) {
    checkBtn.addEventListener('click', function () {
      if (!checkin.value || !checkout.value) {
        alert('Please select check-in and check-out dates.');
        return;
      }
      var nights = parseInt(nightsEl.value);
      if (!nights || nights < 1) {
        alert('Check-out must be after check-in.');
        return;
      }

      /* ── TODO: Replace below with real API call to Choowap ──
         fetch('https://www.choowap.com/api/availability?addi_id=46798&checkin=...')
           .then(res => res.json())
           .then(data => { ... })
      */

      /* UI mock — shows indicative rate based on season */
      var season   = getSeason(checkin.value);
      var rate     = rates[season];
      var total    = rate * nights;

      rateEl.textContent  = formatTHB(rate) + ' / night';
      totalEl.textContent = formatTHB(total) + ' (' + nights + ' nights)';

      resultBox.classList.add('visible');
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  /* ── Enquiry form submit ── */
  var form    = document.getElementById('booking-form');
  var success = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      /* ── TODO: Send form data to backend / email / LINE Notify ──
         const payload = {
           name:    fname.value + ' ' + lname.value,
           email:   email.value,
           phone:   phone.value,
           checkin: checkin.value,
           checkout: checkout.value,
           message: message.value,
         };
         fetch('/api/enquiry', { method: 'POST', body: JSON.stringify(payload) })
      */

      form.style.display    = 'none';
      if (success) success.style.display = 'block';
    });
  }

})();
