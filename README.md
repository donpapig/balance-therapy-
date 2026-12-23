# Balance Therapy Marrakech

French is served at `/`. Arabic, English and Spanish are at `/ar/`, `/en/` and `/es/`. The pages are static HTML so search engines can read the services, location and hours without running JavaScript.

## Run locally

Use Node.js 22 or newer. There are no npm dependencies.

```sh
npm run build
npm start
```

Open http://localhost:3000. Rebuild after editing. Production on Vercel uses the project's production domain. Set SITE_URL to the full HTTPS origin when switching to a custom domain. The build sets indexing on Vercel production only, unless INDEX_SITE=yes is explicitly set.

## Make changes

- Edit the four language columns together in copy.mjs, pages.mjs and booking.mjs. The order is French, Arabic, English, Spanish.
- Edit build.mjs for the phone, map, routes, treatment order, images and structured data. Update the displayed hours and JSON-LD together.
- The gallery is curated. Add media to assets and update the posts array. Check publication rights and client consent before uploading. Social links open the original profiles and posts.
- The brand introduction and homepage portrait use stills from [the studio’s lifting video](https://www.instagram.com/reel/Dfu6UKlm0Y_/). The cups, line mark and gallery come from the studio’s Instagram. The treatment illustration comes from the studio’s Tripadvisor listing. Font licenses are in assets.
- Each language has a homepage plus about, treatments, gallery, FAQ and contact pages. The intro replays when returning to the homepage. It honors reduced motion.

## Manage requests

The single-page appointment form previews the WhatsApp message and saves the treatment, preferred date, time preference, phone, optional email and consent. WhatsApp then opens a draft addressed to the studio. The visitor must send it. The separate callback form accepts either email or phone. Neither automatically reserves a slot.

Open /crm/ for the French staff interface. The demo uses fictional data and no login. It neither reads nor changes live requests. Verified staff can search, filter, set reminders, track appointments and open a localized reply in WhatsApp. The sender must confirm each message. There is no Make scenario or automatic WhatsApp sender.

To grant access, first verify the staff member’s email and create their Supabase Auth account using the project’s normal email verification flow. As the project administrator, add the verified Auth user UUID to balance_therapy.staff through the Table Editor. Remove the row to revoke access. Never share project administration access with staff just to give them CRM access.

The migrations in db/ have already been applied in order, signup.sql, crm.sql appointment.sql and massage_options.sql. Anonymous requests can only submit via the booking and contact functions. The CRM function checks the signed-in user against the private staff list on each call. No staff were added at launch. Keep keys with elevated permissions out of Git. Do not record medical details. Remove resolved requests according to the studio’s retention policy.

## Check a release

Check the mobile menu, Arabic layout, language links, pause control, gallery video, service details, contact consent and WhatsApp destination. Verify the production sitemap and canonical URLs before submitting /sitemap.xml to Google Search Console.

## Treatment photography

Illustrative photos from [Pexels](https://www.pexels.com/license/). The lifting cover and abdominal treatment artwork use the existing studio assets.

- [massage](https://www.pexels.com/photo/6628649/)
- [madero](https://www.pexels.com/photo/10893346/)
- [lymphatic](https://www.pexels.com/photo/5888064/)
- [therapeutic](https://www.pexels.com/photo/29821658/)
- [hijama](https://www.pexels.com/photo/8312830/)
- [warm-towels](https://www.pexels.com/photo/6188050/)
