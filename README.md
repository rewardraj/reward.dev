# Reward Edoyugbo - Portfolio

Entrepreneur and engineer portfolio, built with React, TypeScript, Vite and SCSS modules.

## Getting started

```sh
npm install
npm run dev
```

The site runs at http://localhost:3000. To test on a phone on the same Wi-Fi, run `npm run dev:phone` and open the network address it prints.

### Contact form

The form posts to `api/contact.ts`, a Vercel function that checks the Cloudflare Turnstile token and sends the email with EmailJS. `npm run dev` doesn't run functions, so use `npx vercel dev` to test sending. Set these variables in `.env` and in Vercel:

```
VITE_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
EMAILJS_SERVICE_ID=
EMAILJS_TEMPLATE_ID=
EMAILJS_PUBLIC_KEY=
EMAILJS_PRIVATE_KEY=
```

Everything named `VITE_` can end up in the public site, so never give a secret key that prefix.

## Structure

Components follow [Atomic Design](https://atomicdesign.bradfrost.com/):

| Folder | Holds |
| --- | --- |
| `src/components/atoms` | Single elements, such as a button or link |
| `src/components/molecules` | Small groups of atoms, such as an experience card |
| `src/components/organisms` | Full page sections |
| `src/pages` | Pages, which put the organisms together |
| `src/content` | All text and data shown on the site |

To update the site's text, edit `src/content`. Design tokens are in `src/styles/global.scss`.
