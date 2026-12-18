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

| What | Where |
| --- | --- |
| Phone, email, domain, social links, story video | `lib/site.js` |
| Property listings (used by listings, detail pages, home page) | `lib/properties.js` |
| Job openings (careers list, job pages, applications) | `lib/jobs.js` |
| Navigation menu | `lib/site.js` (`nav`) |
| Pages | `app/**/page.jsx` |
| Shared header, footer, logo, preloader | `components/` |
| Styles (original stylesheets + `globals.css` overrides) | `app/styles/`, `app/globals.css` |
| Images | `public/images/` |
| Logo | `components/LogoMark.jsx` (vector), `public/images/logo-full.png` (full lockup) |

To add a property, add an entry to `lib/properties.js` and put its photos in `public/images/`.
Its page, application form and sitemap entry are created automatically.

## Before launch

- Forms (contact, property applications, job applications) show a confirmation but are **not sent anywhere yet**.
  Connect them in `components/SubmitForm.jsx` (an email service or an API route).
- Replace placeholders: agent photos/names, testimonials (lorem ipsum), phone number, social links.
- Old `.html` links (e.g. `/about.html`, `/property-details.html?id=3`) redirect to the new pages.
