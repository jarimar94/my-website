# Maeve’s Beauty app starter

This separate `/app` folder is designed to publish at `https://maevesbeaty.com/app/`. It does not change the existing homepage.

- `index.html` offers beauty booking and iced coffee ordering.
- `booking.html` and `coffee.html` contain the two request forms.
- `manifest.json`, `icon.svg`, and `service-worker.js` provide the installable PWA shell and basic offline caching.
- `app.js` opens a prefilled WhatsApp message to the configured business number, `2975614838`.

Submitting opens WhatsApp with a prepared request. The customer reviews and taps Send; automatic WhatsApp notifications would require a WhatsApp Business API provider and server credentials. Coffee choices are starter labels and can be adjusted to Maeve’s real menu.
