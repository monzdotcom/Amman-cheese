# Amman Artisanal Cheese Co. — Vercel Deploy

React + Vite + Tailwind + Vercel serverless function for contact email.

## Local dev
```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. In Settings → Environment Variables, add:
   - TO_EMAIL = osamawi@gmail.com
   - SMTP_HOST = smtp host
   - SMTP_PORT = 587
   - SMTP_USER = your smtp user
   - SMTP_PASS = your smtp password
4. Deploy.
