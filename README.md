# Kalārika website

The Kalārika website, built from the Figma designs with Next.js. It exports as a plain static site, so it runs on Vercel, Netlify or any static host.

## Put it online with Vercel (about 5 minutes)

1. Go to https://vercel.com and choose **Sign up / Log in with GitHub** (use the GitHub account that owns this repository).
2. Click **Add New… → Project** and pick **kalarika_website**. If it is not listed, click "Adjust GitHub App permissions" and allow this repository.
3. Leave every setting as it is (Vercel detects Next.js) and click **Deploy**.
4. You get a link like `kalarika-website.vercel.app`. Every push to `main` updates the live site automatically.
5. To use your own domain, open the project in Vercel → **Settings → Domains**.

Netlify works the same way: **Add new site → Import from Git**, build command `npm run build`, publish directory `out`.

## Run it on your computer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # makes the static site in out/
```

## What works today (demo mode)

- Every public page: home, about (3 pages), services and 4 package pages, gallery, weddings and case studies, blogs with filter and search, careers with apply form, contact, get a quote.
- Plan your wedding questionnaire with a computed result you can print to PDF.
- **Couple dashboard** at `/login/couple/`: any email and password logs in. Overview, timeline, payments, updates, moodboard, and a pretend payment that updates the plan.
- **Artisan dashboard** at `/login/artisan/`: any 10-digit number and any 4-digit code. Orders, order details, accepting a new order, payments.
- **Artisan enrollment** at `/artisan/join/`: language, then 5 steps.

In demo mode, form answers and logins are saved only in the visitor's own browser (localStorage). Nothing reaches you yet. To receive submissions and have real accounts, connect a backend (Supabase is the plan): replace the body of `submit()` in `lib/api.ts` and the login handlers. Demo content lives in `lib/data.ts`, `lib/demo.ts` and `lib/questionnaire.ts`.

## Images

Put the photos in `public/images/` as `.jpg` files with exactly these names. Until a file is there, the page shows a cream placeholder box, so you can add them a few at a time. Keep each under about 400 KB (export at 2x, JPG quality 80).

- `about-hero.jpg`
- `about-philosophy.jpg`
- `art-meenakari.jpg`
- `art-rogan.jpg`
- `art-warli.jpg`
- `art-zardosi.jpg`
- `artisan-hero.jpg`
- `blog-artful.jpg`
- `blog-celebrations.jpg`
- `blog-embroidery.jpg`
- `blog-hands.jpg`
- `blog-heritage.jpg`
- `blog-legacies.jpg`
- `blog-memory.jpg`
- `blog-rituals.jpg`
- `blog-skill.jpg`
- `blog-threads.jpg`
- `blog-traditions.jpg`
- `blog-workshop.jpg`
- `blogs-hero.jpg`
- `careers-hero.jpg`
- `collective-hands.jpg`
- `collective-hero.jpg`
- `extra-artisan.jpg`
- `extra-entries.jpg`
- `extra-gifts.jpg`
- `extra-invites.jpg`
- `extra-signage.jpg`
- `extra-welcome.jpg`
- `gallery-1.jpg`
- `gallery-10.jpg`
- `gallery-11.jpg`
- `gallery-12.jpg`
- `gallery-2.jpg`
- `gallery-3.jpg`
- `gallery-4.jpg`
- `gallery-5.jpg`
- `gallery-6.jpg`
- `gallery-7.jpg`
- `gallery-8.jpg`
- `gallery-9.jpg`
- `gallery-hero.jpg`
- `home-hero.jpg`
- `impact-culture.jpg`
- `impact-hero.jpg`
- `impact-people.jpg`
- `impact-sustainability.jpg`
- `mood-1.jpg`
- `mood-2.jpg`
- `mood-3.jpg`
- `mood-4.jpg`
- `mood-5.jpg`
- `mood-6.jpg`
- `mood-7.jpg`
- `mood-8.jpg`
- `mood-9.jpg`
- `pkg-artisan.jpg`
- `pkg-complete.jpg`
- `pkg-custom.jpg`
- `pkg-function.jpg`
- `pkg-haldi.jpg`
- `pkg-mehendi.jpg`
- `pkg-sangeet.jpg`
- `pkg-wedding.jpg`
- `plan-hero.jpg`
- `q-artistic.jpg`
- `q-festive.jpg`
- `q-intimate.jpg`
- `q-modern.jpg`
- `q-royal.jpg`
- `q-traditional.jpg`
- `result-1.jpg`
- `result-2.jpg`
- `result-3.jpg`
- `result-4.jpg`
- `result-festive.jpg`
- `result-folk.jpg`
- `result-modern.jpg`
- `result-regal.jpg`
- `services-hero.jpg`
- `wedding-ahmedabad-2.jpg`
- `wedding-ahmedabad-3.jpg`
- `wedding-ahmedabad.jpg`
- `wedding-bengaluru-2.jpg`
- `wedding-bengaluru-3.jpg`
- `wedding-bengaluru.jpg`
- `wedding-jaipur-2.jpg`
- `wedding-jaipur-3.jpg`
- `wedding-jaipur.jpg`
- `wedding-udaipur-2.jpg`
- `wedding-udaipur-3.jpg`
- `wedding-udaipur.jpg`
- `weddings-hero.jpg`
