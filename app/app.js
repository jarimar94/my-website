const WHATSAPP_NUMBER = '2975614838';

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
}

for (const form of document.querySelectorAll('[data-request-form]')) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    const data = new FormData(form);
    const type = form.dataset.requestForm;
    const lines = type === 'booking'
      ? [
          'Maeve’s Beauty — appointment request',
          `Name: ${data.get('name')}`,
          `Phone: ${data.get('phone')}`,
          `Service: ${data.get('service')}`,
          `Preferred date: ${data.get('date') || 'Flexible'}`,
          `Preferred time: ${data.get('time') || 'Flexible'}`,
          `Details: ${data.get('details') || 'None'}`
        ]
      : [
          'Maeve’s Beauty — iced coffee request',
          `Name: ${data.get('name')}`,
          `Phone: ${data.get('phone')}`,
          `Coffee: ${data.get('coffee')}`,
          `Quantity: ${data.get('quantity')}`,
          `Pickup time: ${data.get('pickup') || 'To arrange'}`,
          `Notes: ${data.get('details') || 'None'}`
        ];

    if (!/^\d{8,15}$/.test(WHATSAPP_NUMBER)) {
      status.textContent = 'The form is ready. Maeve’s WhatsApp number needs to be added before requests can be sent.';
      return;
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.location.href = url;
  });
}

