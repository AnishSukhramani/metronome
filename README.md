# Metronome landing page

```
npm install
npm run dev        # http://localhost:3000
```

- Contacts, WhatsApp text, demo link and pricing all live in `lib/site.ts`.
  - When the live demo is hosted, set `demoUrl` and the hero button becomes "Try the live demo".
  - Set `pricing` to show the pricing section.
  - Add Shrey's `email` when you have it.
- Deploy: import the repo into Vercel. Set `NEXT_PUBLIC_SITE_URL` to your domain so link previews on WhatsApp use the right image.
- Design decisions are in `DESIGN.md`. The paintings, canvas texture and Tempo the mascot are original; the wordmark and signatures are the outlines from the card PDF (`design/brand/`).
