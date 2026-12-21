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

- Edit the four language columns together in copy.mjs. The order is French, Arabic, English, Spanish.
- Edit build.mjs for the phone, map, routes, treatment order, images and structured data. Update the displayed hours and JSON-LD together.
- The gallery is curated. Add media to assets and update the posts array. Check publication rights and client consent before uploading. Social links open the original profiles and posts.
- The hero uses illustrative photography from [Pexels](https://www.pexels.com/photo/3998011/), [Pexels](https://www.pexels.com/photo/3997995/) and [Unsplash](https://images.unsplash.com/photo-1515377905703-c4788e51af15). The treatment image comes from the studio's Tripadvisor listing. The gallery and line mark are based on [Balance Therapy's public Instagram](https://www.instagram.com/hijama_massage_marrakech/). Font licenses are in assets.

## Contact requests

The WhatsApp buttons start a conversation. The separate form saves a request for follow-up. It does not confirm appointments or send marketing messages.

In Supabase Table Editor, select the **balance_therapy** schema and **signups** table. Only authorized project administrators should handle contact records. Check regularly, respond directly and remove resolved requests according to the studio’s retention policy. Never export contact records into Git.

The SQL migration in db/signup.sql has already been applied. The browser uses a publishable key and an insert-only RPC. The database validates consent and contact format and deduplicates identical submissions for 24 hours. The public API has no table read policy. The submission limit is 60 new records per 10 minutes across the site. For higher traffic add per-client abuse controls. Keep any service-role or secret keys out of client code.

## Check a release

Check the mobile menu, Arabic layout, language links, pause control, gallery video, service details, contact consent and WhatsApp destination. Verify the production sitemap and canonical URLs before submitting /sitemap.xml to Google Search Console.
