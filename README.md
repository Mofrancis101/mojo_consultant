# Moses Francis: business site

One scrolling page: live preview, services, work, booking form and contact. Built with Next.js (App Router) and TypeScript.

## Run it on your computer

You need Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local   # then paste your Resend key into .env.local
npm run dev                  # open http://localhost:3000
```

Without a key the site works, but the booking form says it can't send and offers the text and email buttons instead.

Before publishing, check everything with:

```bash
npm run lint
npm run build
npm start                    # serves the built site on http://localhost:3000
```

## Where to change things

| What | Where |
| --- | --- |
| Name, phone, email, portfolio, photo, facts, projects | `site.config.ts` |
| Colour combination (`blue`, `sage`, `plum`, `gold`) | `color` in `site.config.ts` |
| Available call days and times (in America/Chicago) | `availability` in `site.config.ts` |
| Project timings, call length, price wording | `timings` and `offer` in `site.config.ts` |
| Hide the "sample" notes once figures are final | `samples` in `site.config.ts` |
| Barber client screenshot | `showClientScreenshot` in `site.config.ts` (see below) |
| How booking emails are sent | `lib/booking.ts` (the only file that knows) |
| Preview wording and drawings | `lib/catalog.ts` |
| Styles | `app/globals.css` |

### Showing the barber screenshot

The screenshot shows the client's name, so it is kept in `private/` (ignored by git, never published). When the client agrees:

1. Move `private/barber-app.jpg` to `public/work/barber-app.jpg`.
2. Set `showClientScreenshot` to `true` in `site.config.ts`.

The note under "My work" updates on its own.

### Adding a Green Lawn screenshot

Put the image in `public/work/`, then set the project's `screenshot` in `site.config.ts`, e.g. `{ src: "/work/green-lawn.jpg", width: 1280, height: 720 }`.

## Booking emails (Resend)

The form posts to `/api/booking`. The server re-checks every field and the chosen time, then emails you through [Resend](https://resend.com). Spam protection: a hidden trap field, a minimum time between choosing a slot and sending, and a limit of 5 requests per connection every 10 minutes.

Set up:

1. Create a free account at https://resend.com **with mosesfrancis783@gmail.com**. Until you verify your own domain, Resend's test sender can only deliver to the email the account belongs to.
2. In Resend, go to **API Keys**, choose **Create API Key**, permission **Sending access**, and copy the key (it starts with `re_`).
3. Put it in `.env.local` as `RESEND_API_KEY=re_...`, and on your host as an environment variable with the same name.
4. Optional, later: verify a domain in Resend and set `BOOKING_FROM_EMAIL`.

Never commit `.env.local`; `.gitignore` already excludes it.

## Hosting

The booking form needs server code, so use a host that runs Next.js (Vercel, Netlify, Render, a Node server, etc.), not a static-only host. Set `RESEND_API_KEY` (and optionally `SITE_URL`) in the host's environment settings.

The `prototype/` folder is the design reference. It is ignored by git and not part of the built site.
