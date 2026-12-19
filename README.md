# Bhavesh Paunikar — Data Engineer Portfolio

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · GSAP · Lucide icons

## 1. Run locally

Requirements: Node.js 18.18+ (Node 20 recommended).

```bash
npm install
cp .env.example .env.local   # then edit values
npm run dev                  # http://localhost:3000
```

Production build: `npm run build && npm start`

## 2. Edit your content (important)

Everything is in **`data/profile.ts`**.
Text in `[square brackets]` is a placeholder — replace it with your real details.

- Email / LinkedIn / GitHub links
- About text and journey milestones
- **Skills**: set `use: false` for any technology you have NOT actually used
- Projects (6 placeholders), Problems (8 editable examples), Experience
- **Stats**: put a real number in `value`, or keep `null` to show `[XX]`
- GitHub heatmap: only shown if you add real data to `githubContributions`

Replace files in `public/`:
- `resume.pdf` → your real resume (keep the same file name)
- `profile.jpg` → your photo (square image works best)

## 3. Contact form setup (Resend, free tier)

1. Create an account at https://resend.com and make an API key.
2. In `.env.local` (and in your hosting dashboard) set:
   ```
   RESEND_API_KEY=re_xxxxxxxx
   CONTACT_TO_EMAIL=your-real-email@example.com
   CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
   ```
   `onboarding@resend.dev` works for testing. For production, verify your own domain in Resend and use an address on it.
3. Restart the dev server.

If these variables are not set, the form opens the visitor's email app (mailto) instead, so it never fails silently.

## 4. Deploy (Vercel — easiest)

1. Push this folder to a GitHub repository.
2. Go to https://vercel.com → New Project → import the repo → Deploy.
3. Add the environment variables from `.env.example` in Project → Settings → Environment Variables (set `NEXT_PUBLIC_SITE_URL` to your real URL).
4. Redeploy once after adding variables.

Netlify / any Node host also works: build command `npm run build`, start command `npm start`.

## 5. Project structure

```
app/            layout, page, SEO (robots, sitemap), contact API route
components/     Hero, About, Skills, Projects, Problems, Experience, CodeShowcase, Stats, Contact...
data/profile.ts ALL editable content
lib/highlight   tiny syntax highlighter for the code section
public/         profile.jpg, resume.pdf
```

## Notes
- Animations respect `prefers-reduced-motion`.
- The pipeline background pauses when off-screen to stay fast.
- Colors live in `tailwind.config.ts` (`ink`, `surface`, `electric`, `neon`).
