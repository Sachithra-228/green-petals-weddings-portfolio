# The Green Petals: concept website

A concept portfolio site made by SYNCODE from the public Instagram of The Green Petals (wedding decorations, Kandy | Colombo). Plain HTML, CSS and JavaScript. No build step: open `index.html` or deploy the folder as it is.

**Concept: "Simple is always elegant".** A loader where a sprig grows and blooms, curtains the visitor draws open (a real slider, so it also works with a keyboard) to reveal a flower-filled hall, five photo chapters from backdrop to place setting, a "Dress your table" tool (choose a cloth, add candles, roses, greenery, settings, then drag them around), reel cards that open Instagram's own player, and an enquiry form that prepares a WhatsApp message.

## How the enquiry works
There is no server. The visitor fills in name, date, location, style, guests and a note. If they dressed a table, a summary of it is added. The site then opens WhatsApp (`wa.me/<number>?text=...`) for the visitor to send. Two numbers are offered, each also with a `tel:` call button. Nothing is stored or sent by the website.

## Sources (all public)
- Instagram: https://www.instagram.com/greenpetals_weddings/ (bio "Simple is always elegant", wedding decorations, KANDY | COLOMBO, phone numbers 0773538855 and 0767378168, about 3.2K followers and 317 posts as of 15 Dec 2026)
- Facebook link from the Instagram bio: https://www.facebook.com/profile.php?id=100063689887830
- Photos: carousel posts Dgb6OlWEyoy and Df2UJZ0E17g. Reel covers and embeds: DbP18b_Mt_V, Dd4VrU4z_bo, DcLgyVazhxS, Df_pm1jRa3J, Dgo8FPnOHTi, DgzWVaFRUXt.
- Only décor photos are used. Photos and videos showing the couples' faces were left out on purpose (including one reel whose cover shows a couple).

## Please confirm with The Green Petals before sharing publicly
1. **Enquiries go to real phones.** Messages from a deployed demo reach 077 353 8855 or 076 737 8168. Confirm both numbers are on WhatsApp and that they want this.
2. **Photo permission.** The decorations were done for real weddings. Confirm the couples and venues are fine with the images being reused, and with the reel covers.
3. **Vendor credits.** Captions credit other vendors (for example @williamsholdings furniture, @theweddingcontent.sl content, @tiffanychairslk furniture, @eventor.team and @weddingsbysurangafdo planners, @lush.eventz_t table cloths, and videographer @lucevows). Some photos or reels may be theirs. Credit or approval may be needed.
4. **Reel titles.** Names like "Glasshouse welcome" were written by us from the cover pictures. Couple names in the captions were not used.
5. **Chapter texts.** The short descriptions under each chapter are our wording. Edit them to the salon's voice.
6. **Services.** No services list, prices or packages are published, so none are shown. The enquiry style options (soft ivory and drapes, garden florals, candle-lit and romantic) are our suggestions.
7. **Locations.** Only "Kandy | Colombo" is published. No street address or map pin was invented.
8. **Reviews.** The Instagram highlight "Reviews" only shows initials, so no testimonials are quoted.
9. **Image sizes.** Some photos were only available at about 600 px wide, so they are shown at moderate size. Original files would look sharper.
10. **Counts.** The follower and post counts will go out of date (they are not shown on the site).
11. **Fonts.** Bodoni Moda, Figtree and Allura load from Google Fonts. Fallbacks are used offline.

## Structure
- `index.html`, `style.css`, `script.js`
- `assets/img/` resized photos
- `assets/favicon.svg`, `favicon.ico`, `assets/apple-touch-icon.png`
- Before deploying, the `og:image` in `index.html` should be an absolute URL of the live site.
