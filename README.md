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

## Before publishing

- Confirm the map link and rental terms.
- Vehicle illustrations are generic, not actual fleet photos.
- Thar is listed only in the extension terms because no base rate was supplied.
