# Shraddha & Vinayak · Wedding Invitation

A self-contained website: no build step and no server code. Upload the folder as it is.

## What's inside

```
index.html          the page
css/style.css       all styling (sizes are in Figma units: 402 = full width)
js/main.js          envelope, music, petals, scratch card, countdown, map, calendar
assets/img/         your artwork (optimised WebP), split into animatable layers
assets/fonts/       EB Garamond, Pinyon Script, Cinzel, Hind (self-hosted)
assets/audio/       put music.mp3 here
assets/wedding.ics  calendar file for Apple Calendar / Outlook
```

## Before publishing

1. **Music:** add your song as `assets/audio/music.mp3`. Until then the music button stays hidden.
2. **Calendar:** the entry starts at **7:30 am IST** with no end time.
3. **Link preview:** in `index.html`, the `og:image` and `og:url` lines assume the address `https://shraddhashahh.github.io/Shraddha-Vinayak-Wedding/`. If you use a different repository name, change those two lines.

## Publish free on GitHub Pages (about 10 minutes)

1. Go to **github.com**, sign in, click **+ → New repository**.
2. Name it **wedding**, set it to **Public**, and click **Create repository**.
3. On the new repository page, click **uploading an existing file**.
4. Drag in **everything inside this folder** (index.html, css, js, assets, README.md). Keep the folders as they are.
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, then select the **main** branch and the **/ (root)** folder, and click **Save**.
7. Wait 1–2 minutes and refresh. Your link appears at the top: **https://shraddhashahh.github.io/Shraddha-Vinayak-Wedding/**

To update later, upload the changed files again (same names). The site refreshes within a minute or two.

## Test it on your phone before sending

- Tap the seal: the music starts, the seal cracks, the flap opens and the card slides out.
- Scratch the pink card: the date appears with a gold sparkle burst.
- Map: zoom and pan it. **Get Directions** should open Google Maps.
- **Add to Calendar:** try both Google Calendar and the .ics option.
- Send the link to yourself on WhatsApp and check that the preview picture appears.
