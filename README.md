## Royal Stead Website

Vite + React + Tailwind + Framer Motion site, deployed on Vercel.

### Sanity (CMS) setup

1. Create a Sanity project (free) and note your **Project ID** and **Dataset** (use `production`).
2. In the website project (Vercel env vars), add:
   - `VITE_SANITY_PROJECT_ID`
   - `VITE_SANITY_DATASET`
3. Run the Studio locally to create/edit projects:

```bash
cd studio
npm install
# Windows PowerShell:
$env:SANITY_STUDIO_PROJECT_ID="your_project_id"
$env:SANITY_STUDIO_DATASET="production"
npm run dev
```

4. In the Studio, create `Project` documents and publish them.

Note: Sanity + Vite require **Node >= 22.12.0** (or Node 20.19+). If you’re on an older Node 22 (like 22.10), upgrade Node first.

### Contact form (email)

Set these env vars in Vercel:
- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

### Dev

```bash
npm install
npm run dev
```

