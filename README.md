# ROAMRAHI – Travels & Experiences (Next.js website)

*Har Safar, Ek Nayi Kahani.* Built from the "Official Website Development Brief – Updated Master Version".

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```
Copy `.env.example` to `.env.local` and fill in `MONGODB_URI`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` and (optionally) the Gmail SMTP details.

## Pages
| Page | Route |
|---|---|
| Home (11 sections from the brief) | `/` |
| ROAMRAHI Yatras – Safar Aastha Ka | `/yatras` |
| ROAMRAHI Experiences – Safar Zindagi Ka | `/experiences` |
| ROAMRAHI Travel Circle (solo joiners, safety, enquiry form) | `/travel-circle` |
| Upcoming Trips (Confirmed / Planned / Custom sections) | `/upcoming-trips` |
| Activities | `/activities` |
| Customise Your Trip | `/customise-your-trip` |
| Delhi Tours (6 packages) | `/delhi` |
| Destination detail (27 destinations) | `/destinations/[slug]` |
| Trip / package detail | `/trips/[slug]` |
| Travel Journal | `/travel-journal`, `/travel-journal/[slug]` |
| Search | `/search?q=` |
| About, Contact, FAQs | `/about`, `/contact`, `/faq` |
| Policies | `/privacy-policy`, `/terms-and-conditions`, `/cancellation-refund-policy` |
| Admin | `/admin` (password from `ADMIN_PASSWORD`) |

Old URLs (`/packages`, `/blog`, `/*-tours`) redirect to the new pages.

## Honest-content rules from the brief
- **Upcoming Trips has three sections:** Confirmed Departures – Booking Open, Planned Trips – Coming Soon, Custom & Private Trips.
  A trip appears as *Booking Open* only when its status is "Booking Open" **and** it has a future date, price, transport and accommodation (`isConfirmed` in `lib/trips.ts`). Otherwise it is shown as *Coming Soon*, with a "Register Your Interest" button. No seats, prices or pickup "to be confirmed" text is shown on unconfirmed trips.
- No ratings, stats or testimonials. "Traveller Stories" shows only reviews added in `/admin → Reviews`.
- Destination and activity photos are Unsplash placeholders. Replace them with ROAMRAHI's own photos in `/admin → Destinations / Trips`.
- Policies, FAQ answers and the Travel Circle "how it works" text are drafts written from the brief. Have them checked by a qualified professional before launch.

## Where to edit things
- **Admin panel (`/admin`)**: enquiries inbox, trips/packages (dates, prices, status, publish/unpublish, itineraries, photos), destinations, genuine reviews, contact & social links.
- In code: brand and pickup points `lib/site.ts` · starter destinations `lib/destinations.ts` · starter trips `lib/packages.ts` · activities, Delhi Tours, FAQs, Travel Circle text `lib/content.ts` · journal articles `lib/blogs.ts` · English/Hindi UI strings `lib/i18n.ts` · styles `app/globals.css`.
- Logo: `public/logo.jpeg` (the approved logo, unchanged).

## Backend (MongoDB)
- Content and enquiries are stored in MongoDB (`MONGODB_URI`, database `MONGODB_DB`, default `roamrahi`).
  Collections: `packages`, `destinations`, `reviews`, `settings`, `enquiries`, `meta`.
- On first use, each content collection is seeded once from the starter content in `lib/*.ts`. After that, the admin panel is the source of truth.
- If the database is unreachable, visitors still see the starter content; forms show an error and offer WhatsApp instead.
- API: `GET /api/content` (public), `POST /api/enquiries` (forms), `/api/admin/*` (requires admin login).
- Admin login: `ADMIN_PASSWORD` checked on the server, then a signed http-only cookie for 12 hours (`ADMIN_SESSION_SECRET`). 5 wrong attempts lock that IP for 15 minutes.
- Backups: Atlas has its own backups (depending on the plan), and `/admin → Download content backup` saves a JSON copy. Enquiries can be downloaded as CSV.

## Enquiries
- Every package, destination, Delhi tour and activity has its own WhatsApp button with the name filled in:
  *"Hello ROAMRAHI, I am interested in [Package Name]. Please share the available dates, itinerary, package price, inclusions and booking details."*
- Forms (Contact, Customise Your Trip, Travel Circle, per-trip) save to MongoDB, email ROAMRAHI if `SMTP_USER`/`SMTP_PASS` are set, show a confirmation, and offer a WhatsApp message containing the values actually entered.
- Spam/duplicate protection: hidden honeypot field, minimum fill time, one ID per form fill (double clicks are stored once), same details within 10 minutes stored once, max 6 enquiries per visitor per 10 minutes.

> Note: because the folder name contains `&`, the npm scripts call Next directly with `node node_modules/next/...`.
