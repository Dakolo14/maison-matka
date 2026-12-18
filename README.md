# Maison Matka Management

Website for Maison Matka Management, property management in Calgary & Red Deer, Alberta.
Built with [Next.js](https://nextjs.org) (App Router). Live domain: **maisonmatka.ca**.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| What                                                    | Where                                                                           |
| ------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Phone, email, domain, social links, story video         | `lib/site.js`                                                                   |
| Property listings                                       | Neon Postgres database, managed at `/admin` (code in `lib/db.js`)               |
| Starting listings and price helpers                     | `lib/properties.js`                                                             |
| Admin sign-in                                           | `lib/auth.js`, `app/admin/`                                                     |
| Job openings (careers list, job pages, applications)    | `lib/jobs.js`                                                                   |
| Navigation menu                                         | `lib/site.js` (`nav`)                                                           |
| Pages                                                   | `app/**/page.jsx`                                                               |
| Shared header, footer, logo, preloader                  | `components/`                                                                   |
| Styles (original stylesheets + `globals.css` overrides) | `app/styles/`, `app/globals.css`                                                |
| Images                                                  | `public/images/`                                                                |
| Logo                                                    | `components/LogoMark.jsx` (vector), `public/images/logo-full.png` (full lockup) |

## Listings admin

Listings are managed at **`/admin`**: add, edit, hide or delete properties and upload photos.
Saving updates the site straight away, with no redeploy.

- **Sign-in:** one shared password, set as `ADMIN_PASSWORD` in Vercel → Settings → Environment Variables.
  Changing it signs everyone out.
- **Data:** Neon Postgres (`DATABASE_URL`, added by the Neon integration). The table is created
  automatically, and the six starting listings in `lib/properties.js` are copied in once.
- **Photos:** Vercel Blob store `maison-matka-photos` (`BLOB_READ_WRITE_TOKEN`). Uploads go straight from
  the browser to Blob, up to 15 MB each (JPG, PNG, WebP, AVIF).
- **Locally:** without `DATABASE_URL` in `.env.local` the site shows the starting listings read-only.
  Run `vercel env pull .env.local` to use the real database.

## Before launch

- Forms (contact, property applications, job applications) show a confirmation but are **not sent anywhere yet**.
  Connect them in `components/SubmitForm.jsx` (an email service or an API route).
- Replace placeholders: agent photos/names, testimonials (lorem ipsum), phone number, social links.
- Old `.html` links (e.g. `/about.html`, `/property-details.html?id=3`) redirect to the new pages.
