# GoDaddy Deployment Guide — Bhavesh Paunikar Portfolio

## Option 1: Best & Free (GoDaddy Domain + Vercel Hosting)
*Recommended — supports contact form API, fast global CDN, free SSL.*

1. GoDaddy se sirf **domain** buy karein (hosting lene ki zaroorat nahi).
2. Is `bhavesh_v6` folder (bina `node_modules` aur `.next` ke) ko apne GitHub account (`https://github.com/bhaveshpaunikar`) par ek naye repository mein upload/push karein.
3. **https://vercel.com** par GitHub se login karein -> **Add New Project** -> apna repo import karein -> **Deploy** par click karein.
4. Deploy hone ke baad Vercel Project -> **Settings -> Domains** mein apna GoDaddy domain add karein.
5. GoDaddy -> **DNS Management** mein Vercel ke diye hue records add karein:
   - **A record:** Name `@`, Value `76.76.21.21`
   - **CNAME record:** Name `www`, Value `cname.vercel-dns.com`
6. *(Optional)* Contact form ke liye Vercel **Settings -> Environment Variables** mein add karein:
   - `NEXT_PUBLIC_SITE_URL` = `https://aapka-domain.com`
   - `RESEND_API_KEY` = aapki Resend API key
   - `CONTACT_TO_EMAIL` = aapka real email

---

## Option 2: GoDaddy cPanel Shared Hosting (Static Upload)
Agar aapne GoDaddy se Web Hosting (cPanel) bhi le li hai:

1. `next.config.mjs` ko is tarah update karein:
   ```js
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: "export",
     images: { unoptimized: true },
     reactStrictMode: true,
     eslint: { ignoreDuringBuilds: true },
   };
   export default nextConfig;
   ```
2. `app/api/contact/route.ts` folder delete karein (static export mein server API routes nahi chalte).
3. Local folder mein `npm run build` chalayein.
4. Naya `out/` folder banega — uske andar ki saari files GoDaddy **cPanel -> File Manager -> `public_html/`** mein upload kar dein.

---

## Launch se pehle final checklist
- `data/profile.ts` mein `email` update karein.
- `public/resume.pdf` ko apni real resume se replace karein (naam same `resume.pdf` rakhein).
