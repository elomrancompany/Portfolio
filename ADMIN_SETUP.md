# EL OMRAN General Contracting — GitHub + Vercel Setup Guide

No external database (no Supabase) is needed. All website updates, quotation requests, and uploaded media are stored directly inside your GitHub repository (`data/cms.json`, `data/quotations.json`, and `public/uploads/`) and automatically redeployed by Vercel.

---

## 1. Required Vercel Environment Variables

In **Vercel Dashboard → Project → Settings → Environment Variables**, add:

```env
NEXT_PUBLIC_SITE_URL=https://www.elomraneg.com

GITHUB_TOKEN=ghp_your_github_personal_access_token
GITHUB_REPO=elomrancompany/Portfolio
GITHUB_BRANCH=main

ADMIN_EMAIL=elomrancompanyegy@gmail.com
ADMIN_PASSWORD=your-strong-admin-password
ADMIN_SESSION_SECRET=your-long-random-session-secret
```

### How to Create `GITHUB_TOKEN`:
1. Log in to the GitHub account that owns/has write access to the repository.
2. Go to **GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens** (or Classic tokens).
3. Select the repository (`elomrancompany/Portfolio` or your active repo) and grant **Contents: Read and write**.
4. Paste the token into Vercel as `GITHUB_TOKEN` (and `.env.local` for local testing). **Never commit `.env.local` or tokens into Git.**

---

## 2. First Login & Initialization

1. Open **`/admin`** on your live site and sign in with `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
2. Click **"مزامنة البيانات مع GitHub"** once to create `data/cms.json` in your repository.
3. Any changes to Services, Projects, Zomra East Scope of Work, Progress Updates, Gallery Media, Company Settings, or incoming Quotation Requests will commit directly to GitHub and reflect immediately on the site.

---

## 3. Backup & Restore

- Everything (code, assets, CMS content, quotations, uploaded photos) lives in your GitHub repository (`main` branch), giving you full version history and instant rollback via Git.
