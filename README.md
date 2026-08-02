# Usman Awan Portfolio

This repository contains the personal portfolio website for **Usman Awan**. The portfolio is built with **Next.js 16**, **React 19**, and **Once UI Core**, and includes a custom About page, Work projects, Blog posts, Gallery, certificates, and downloadable CVs.

## Repository details
- GitHub repository: `https://github.com/Usman-Ifty/portfolio`
- Branch: `main`
- Project name: `usman-awan-portfolio`

## What this portfolio includes
- Personal profile page with a professional photo, contact emails, and career summary
- Downloadable CVs for Web Engineer and AI Engineer
- Live project links in the Work section with MDX-based case studies
- Blog section supporting MDX content
- Gallery section for certificate images, project screenshots, and achievements
- Netlify-ready deployment configuration using `netlify.toml`
- Next.js API routes for RSS, OG image generation, authentication, and proxy endpoints

## Local development
### Requirements
- Node.js v18.17 or newer
- npm v10 or newer
- Git installed

### Install dependencies
```bash
npm install
```

### Run the development server
```bash
npm run dev
```

Visit the local site at:

```text
http://localhost:3000
```

## Production build
### Build the site
```bash
npm run build
```

### Run production locally
```bash
npm run start
```

## Netlify deployment
This project is configured for Netlify with the official Next.js plugin.

### Netlify settings
`netlify.toml` includes:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### Deploy using GitHub
1. Connect Netlify to the GitHub repository: `Usman-Ifty/portfolio`
2. Set the build command to:
   ```bash
   npm run build
   ```
3. Set the publish directory to:
   ```text
   .next
   ```
4. Push changes to `main` to trigger a deploy.

If the repository is already connected to a Netlify site, pushing to `main` will trigger a new deployment automatically.

## Project structure
- `src/app/` — application pages and routes for About, Blog, Work, Gallery, and API endpoints
- `src/components/` — reusable UI components
- `src/resources/content.tsx` — portfolio content configuration
- `src/resources/once-ui.config.ts` — metadata and social profile configuration
- `public/` — static assets, images, PDFs, and portfolio media
- `netlify.toml` — Netlify deployment configuration

## Notes
- CV files are stored in `public/` with safe filenames for direct download
- Project details are maintained with MDX files under `src/app/work/projects`
- Blog posts are supported with MDX content under `src/app/blog`
- Certificates and images are displayed in the gallery and about sections

## Quick commands
```bash
npm install
npm run dev
npm run build
npm run start
```

---

This README has been updated to describe the current Usman Awan portfolio repository, local setup, and Netlify deployment instructions.
