# Amaze Car Rentals — Website

Static site: no installation or build step required.

- Open `index.html` in your browser to preview locally.
- Upload all files together to any static host (GitHub Pages, Netlify, etc.).

## Booking notes

- WhatsApp enquiries use the supplied business number; bookings require manual confirmation.
- Customer age and Indian mobile number are required and included in WhatsApp enquiries.
- Age is validated as a whole number from 1 to 120; rental eligibility must be confirmed manually.
- Dates are in India Standard Time.
- No payments or live availability are implemented.

## Booking flow (v5)

- Select pickup date/time (IST) and a rental duration; the return date/time is calculated automatically.
- Multi-day rates (2–7 days) are confirmed by the operator on enquiry.
- Floating icon-only WhatsApp and location buttons are shown on every screen.

## Review & estimate (v7)

- "Enquire Now" shows a review panel with all entered details and an **estimated base rental cost**; "Edit details" returns to the form.
- "Book Now · WhatsApp" opens WhatsApp pre-filled with the details and the estimate.
- Multi-day estimates = daily rate × number of days; the 12-hour rate applies only to the 12-hour option.
- Estimates exclude the security deposit, fuel, tolls and extra charges — the operator confirms final pricing.
- Changing any field invalidates the review, so the estimate can't go stale.

## Modal review & hourly pickup (v8)

- The booking summary now opens as a native `<dialog>` modal (dimmed, blurred backdrop, × to close, Esc supported, page scroll locked while open).
- Pickup is entered as a **date** plus a **whole-hour IST select** (12 AM – 11 PM) instead of a single date-time field.
- Times in the summary and the WhatsApp message omit minutes (e.g. `2026-12-02 3 PM`).

## Form layout (v9)

- The booking form is now a 2-column grid (max-width 780px, centred), with the name field spanning the full width.
- Inputs and selects are forced to `width:100%`/`min-width:0` so nothing overflows.
- Below 360px the form collapses to a single column.
- `index.html` is now formatted one field per line; markup and functionality are unchanged.

## Models & fleet (v10)

- Each category now lists its actual models: **5-Seater** → Baleno, Swift Dzire, Swift, Tata Altroz, Brezza; **6/7-Seater** → Ertiga, Innova Crysta, XL6 (6-seater).
- The car dropdown is grouped by category (`<optgroup>`), offering "Any model" plus each specific model.
- Fleet cards show model chips; clicking one pre-selects that model in the booking form.
- The enquiry/estimate resolves a chosen model back to its category for pricing, so model names never break the price.
- Section heading is now "Explore our fleet".

## Individual car cards & effects (v11)

- Each model gets its own swipeable card with a locally authored SVG illustration from `cars/` (baleno, dzire, swift, altroz, brezza, ertiga, innova, xl6).
- Fleet rail supports horizontal swipe, plus prev/next buttons, and shows a "Swipe to explore" hint.
- Cards label seats (5 / 6 for XL6 / 7), fuel (petrol) and both 12h and 24h prices.
- Branded intro splash (logo + loading bar) and hero parallax; both respect `prefers-reduced-motion`.
- Images are **representative illustrations, not actual fleet photos** — replace `cars/*.svg` with real/licensed images and update the matching `src` paths in `script.js`.
- Transmission is omitted pending confirmation; verify Innova Crysta fuel type and seating for the actual vehicle.

## Policies & booking terms (v12)

- **Custom whole-day rentals** — new "Custom days" duration option reveals a days field (min 1 day).
- **18+ validation** — the age field now has `min="18"`; FAQ states drivers must be at least 18 and bring a driving licence and Aadhaar card.
- **Payment terms** — 50% advance, remaining balance on WhatsApp; unlimited kilometres; office pickup only; security (bike, laptop or cash) agreed at booking.
- **Review panel** shows the advance (50%) and remaining balance alongside the estimate, and the Book Now button requires ticking the rental-terms agreement.
- **Enquiry reference** — each enquiry gets a short `AMZ-…` reference included in the WhatsApp message.
- New policy cards, a payment breakdown block, and extra FAQs (advance, kilometre limit, security, delivery).
- Google review link added.

All payments and security are arranged manually — there is no server-side booking or payment storage.

## SEO, privacy & analytics (v13.1)

- **SEO**: rewritten title/description targeting "self-drive car rentals in Hyderabad", canonical URL, `robots` meta, Open Graph + Twitter image (`social-preview.jpg`), `favicon.png`, `robots.txt` and `sitemap.xml`.
- **Privacy**: new `privacy.html` explaining that booking details are prepared locally in the browser and only sent when the customer continues to WhatsApp.
- **Analytics**: GA4 via `analytics.js` + `analytics-config.js` (ID `G-LP1BX0J6VT`). Loads **only after consent**; a cookie-style banner offers Allow / Deny / Settings, the choice is remembered in `localStorage`, and tracking stops if consent is withdrawn.
- Custom events: `booking_summary_open`, `booking_whatsapp_click`, `whatsapp_click`, `directions_click`, `instagram_click`, `review_click`, `website_share`. No advertising features.
- **Share button** using the Web Share API with clipboard fallback; new service-area tags on the page.
- **Deployment notes**: `analytics.js` expects the site at `https://amaze-car-rentals.vercel.app/` (also hardcoded in canonical, OG tags, `robots.txt`, `sitemap.xml` and the share URL). In GA4, disable enhanced measurement (form interactions / outbound clicks) and keep advertising features off. A WhatsApp click is an enquiry, not a confirmed rental.
- Before publishing: verify the privacy notice matches actual business practice, and confirm the Google Business Profile details/photos.
- **v13.2:** Google Search Console verification meta tag added to `index.html` (site already verified for the `vercel.app` URL).
- **v13.3:** Direct Google review link (`https://g.page/r/CQEdJOq_DPiOEBM/review`) added next to the existing review link; both are counted as `review_click` in analytics.

## Before publishing

- Confirm the map link and rental terms.
- Vehicle illustrations are generic, not actual fleet photos.
- Thar is listed only in the extension terms because no base rate was supplied.
