if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
}

const FORMSPREE_FORM_ID = 'xzegogwq';
const CALENDAR_APPROVAL_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyKfJ8kLSMj8V41aI9CKZFmfmhfmGz2F-hgwZywTqVzCM3FlrHR3tQ1ffEtkll4rHJMOA/exec';

window.formspree = window.formspree || function () {
  window.formspree.q = window.formspree.q || [];
  window.formspree.q.push(arguments);
};

function connectBookingForm(form) {
  let frame = document.querySelector('iframe[name="booking-response"]');
  if (!frame) {
    frame = document.createElement('iframe');
    frame.name = 'booking-response';
    frame.title = 'Booking request response';
    frame.hidden = true;
    document.body.appendChild(frame);
  }
  const status = form.querySelector('[data-fs-success]') || document.querySelector('#booking-success');
  const error = form.querySelector('[data-fs-error]') || document.querySelector('#booking-error');
  const button = form.querySelector('[data-fs-submit-btn]') || form.querySelector('#booking-submit') || form.querySelector('[type="submit"]');
  const date = form.querySelector('[name="date"]');
  const time = form.querySelector('[name="time"]');
  if (date) date.required = true;
  if (time) time.required = true;
  form.action = CALENDAR_APPROVAL_WEB_APP_URL;
  form.method = 'POST';
  form.target = 'booking-response';
  window.addEventListener('message', event => {
    if (event.source !== frame.contentWindow || event.data?.source !== 'maeves-booking') return;
    button.disabled = false;
    button.textContent = 'Send booking request ↗';
    if (status) {
      status.textContent = event.data.title === 'Request sent'
        ? 'Thanks! Your request was sent. Maeve will review it and email you after confirming.'
        : event.data.title + ': ' + event.data.message;
      status.hidden = false;
    }
    if (error) { error.textContent = ''; error.hidden = true; }
  });
  form.addEventListener('submit', () => {
    button.disabled = true;
    button.textContent = 'Sending request…';
    if (status) status.hidden = true;
    if (error) error.textContent = '';
  });
}

const bookingForm = document.querySelector('#booking-request, #booking-request-form');
if (bookingForm) connectBookingForm(bookingForm);

for (const form of document.querySelectorAll('[data-formspree-form]')) {
  if (form === bookingForm) continue;
  window.formspree('initForm', { formElement: '#' + form.id, formId: FORMSPREE_FORM_ID });
}

for (const form of document.querySelectorAll('[data-request-form="coffee"]')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    const data = new FormData(form);
    const lines = [
      'Maeve’s Beauty — iced coffee request',
      'Name: ' + data.get('name'),
      'Phone: ' + data.get('phone'),
      'Coffee: ' + data.get('coffee'),
      'Quantity: ' + data.get('quantity'),
      'Pickup time: ' + (data.get('pickup') || 'To arrange'),
      'Notes: ' + (data.get('details') || 'None')
    ];
    if (status) status.textContent = 'Opening WhatsApp with your order…';
    window.location.href = 'https://wa.me/2975614838?text=' + encodeURIComponent(lines.join('\n'));
  });
}
