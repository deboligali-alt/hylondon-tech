# Hylondon Tech

Dark-premium Next.js website starter for transforming the existing Hylondon portfolio into a business website.

## 1. Install

```bash
npm install
```

## 2. Add images

Copy your existing portfolio images into `public/images/`. See `public/images/README.md` for the filenames used by the site.

## 3. Configure EmailJS

Copy `.env.example` to `.env.local` and fill in:
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

The EmailJS template should use these variables:
- `{{from_name}}`
- `{{from_email}}`
- `{{company}}`
- `{{service}}`
- `{{message}}`

Set the recipient address in the EmailJS template/dashboard, not in browser code. Restart the dev server after changing `.env.local`.

## 4. Run locally

```bash
npm run dev
```

Open http://localhost:3000.

## 5. Build check

```bash
npm run build
```

## Notes

- The original portfolio source is not overwritten by this starter.
- Project descriptions and links are carried over from the supplied HTML, with copy adjusted for a business-facing website.
- No unverified project-count or client-count statistics are displayed.
- Replace or verify project screenshots and certificate details before launch.
