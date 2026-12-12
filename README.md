# Ali Haider Portfolio

A responsive Next.js portfolio for Ali Haider, AI Engineer and Full-Stack AI Developer. Project content and personal links are centralized in `lib/site-config.ts`.

## Run locally

```bash
npm install
npm run dev
```

## Personal links and contact

- Your email and one-page resume download are configured in `lib/site-config.ts`.
- The contact form opens the visitor’s email application with the message filled in. It does not send data to a server.
- Add project facts and links in the `projects` list in `lib/site-config.ts`. Live and repository links are hidden when unset.
- Add the production domain and a share image to the Open Graph metadata in `app/layout.tsx` after Vercel deployment.

All project previews are drawn with CSS; no project screenshots or performance claims are fabricated.
