if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
}

const FORMSPREE_FORM_ID = 'xzegogwq';
const CALENDAR_APPROVAL_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbyKfJ8kLSMj8V41aI9CKZFmfmhfmGz2F-hgwZywTqVzCM3FlrHR3tQ1ffEtkll4rHJMOA/exec';

window.formspree = window.formspree || function () {
  window.formspree.q = window.formspree.q || [];
  window.formspree.q.push(arguments);
};

for (const form of document.querySelectorAll('[data-formspree-form]')) {
  if (form.id === 'booking-request' && CALENDAR_APPROVAL_WEB_APP_URL) {
    const frame = document.querySelector('iframe[name="booking-response"]');
    const status = form.querySelector('[data-fs-success]');
    const error = form.querySelector('[data-fs-error]');
    const button = form.querySelector('[data-fs-submit-btn]');
    form.action = CALENDAR_APPROVAL_WEB_APP_URL;
    form.method = 'POST';
    form.target = 'booking-response';
    window.addEventListener('message', event => {
      if (!frame || event.source !== frame.contentWindow || event.data?.source !== 'maeves-booking') return;
      button.disabled = false;
      button.textContent = 'Send booking request ↗';
      status.textContent = event.data.title === 'Request sent'
        ? 'Thanks! Your request was sent. Maeve will review it and email you after confirming.'
        : (event.data.title + ': ' + event.data.message);
      status.hidden = false;
      error.textContent = '';
    });
    form.addEventListener('submit', () => {
      button.disabled = true;
      button.textContent = 'Sending request…';
      status.hidden = true;
      error.textContent = '';
    });
    continue;
  }
  window.formspree('initForm', {
    formElement: '#' + form.id,
    formId: FORMSPREE_FORM_ID
  });
}
