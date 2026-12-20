# Personal Portfolio Website v2

This website serves as an introduction to who I am, what I do and what I did in the past regarding my academic and professional career as a Software Engineer specializing in full-stack web development.
The website shows my skills, projects and contact information.

# Technologies

- Next.js
- React
- Tailwind CSS
- SCSS
- Decap CMS (Formerly Netlify CMS)
- Vercel/Netlify
- Static Site Generation

## Getting Started

Copy the `.env.local.example` file to `.env.local`.

```bash
cp .env.local.example .env.local
```

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Contact form

The contact form sends email through [Resend](https://resend.com/) using the server route at `/api/contact`.

Set these environment variables locally and in Vercel:

- `RESEND_API_KEY` — API key from Resend
- `CONTACT_FROM_EMAIL` — verified sender address, for example `Portfolio <contact@your-domain.com>`
- `CONTACT_TO_EMAIL` — destination inbox

The sender domain must be verified in Resend before the form is used in production.
