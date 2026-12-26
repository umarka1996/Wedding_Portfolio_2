# Umar Kamaal & Shana Fathima — Wedding Invitation Website

Responsive one-page wedding microsite using HTML, CSS and JavaScript.

## Confirmed details entered
- Groom: Umar Kamaal
- Bride: Shana Fathima
- Date: Sunday, 21 March 2027
- Nikah: 11:30 AM–12:30 PM
- Venue: RK Convention Centre, Trivandrum
- Google Maps link: https://maps.app.goo.gl/DsubPMYyL3UiSdzK9

## Files
- `index.html` — page content
- `style.css` — ivory, champagne gold and beige styling
- `script.js` — countdown, event schedule, Google Maps and Google Calendar

## Still to add
A separate reception time, full postal venue address, and personal gallery photographs have not been provided. They have not been invented. Replace the sample gallery images in `index.html` with your own photos before publishing.

## Preview
Keep all files together and open `index.html` in a browser. For local server preview, run `python -m http.server 8000` in this folder and open `http://localhost:8000`.

## Publish and QR code
Publish this folder with GitHub Pages or Netlify. Test the live URL and map/calendar links on a phone, then generate the QR code using the final public URL.


## Theme selector
Six palettes are included: Royal Islamic Gold (default), Sage Garden, Royal Burgundy,
Minimal Elegance, Midnight Royal, and Blush Romance. All wedding details and existing
features are shared across themes.

Open the site with `?admin=1` (for example, `https://your-domain.example/?admin=1`)
to open the admin theme panel. Select a theme and choose **Save preview**. This saves
the preview only in that browser. Choose **Copy publish setting** to copy the body tag
setting; update the `data-theme` value on the `<body>` element in `index.html` and
redeploy to publish that theme for all guests.

Important: this is a static HTML website, so the `?admin=1` panel is not secure
authentication. Anyone who knows the URL can open it. Use hosting-level authentication
or a server-backed admin system if the theme must be securely editable online.
