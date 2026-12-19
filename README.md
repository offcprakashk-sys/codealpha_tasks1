# PRAKASH K — Personal Portfolio

A premium, fully responsive personal portfolio website for PRAKASH K — Computer Science student, developer and creative thinker. Built with React, TypeScript, Tailwind CSS and Lucide icons, in a red, black and orange theme.

## Editing your content

All personal information lives in one file: `src/data/portfolio.ts`. Open it and edit:

- Name, title, intro, email and photo path
- About section paragraphs
- Skills
- Featured project (title, problem, solution, technologies, contribution, screenshot, GitHub and live URLs)
- Extra projects (add entries to `moreProjects` and they appear automatically)
- Achievement (event name, year, certificate image)
- Rotaract leadership details and poster gallery (add entries to `leadership.gallery`)
- Certifications & activities
- Social media links (add more to `socials`)

## Adding your images

Place image files in the `public/assets/` folder, then reference them in `src/data/portfolio.ts` like `/assets/your-file.webp`.

- Your profile photo belongs at `public/assets/profile.webp` (already wired up in the hero section).

## Run locally

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages (free)

1. **Create a GitHub repository** — go to [github.com](https://github.com), click the **+** icon → **New repository**, name it something like `portfolio` (or `offcprakashk-sys.github.io` for a root URL), keep it public, and click **Create repository**.

2. **Upload the complete website source code** — upload every file and folder in this project (except `node_modules`) to the repository. You can drag-and-drop them on the repository page, or use GitHub Desktop / the command line.

3. **Upload the assets folder and profile photograph** — make sure the `public/assets/` folder, containing your profile photo (`profile.webp`) and any posters or certificates, is included in the upload.

4. **Open repository Settings** — in your new repository, click the **Settings** tab at the top.

5. **Selecting Pages** — in the left sidebar, click **Pages**.

6. **Choose the main branch and root folder** — under "Build and deployment", set **Source** to *Deploy from a branch*, pick the **main** branch and the **/(root)** folder, then click **Save**.

7. **Publishing the website** — GitHub builds and publishes the site automatically. Wait one or two minutes and refresh the Pages page; a green banner shows your site is live.

8. **Getting the final live website URL** — the URL is shown on the Pages settings page. It will look like:
   - `https://offcprakashk-sys.github.io/portfolio/` (if the repo is named `portfolio`), or
   - `https://offcprakashk-sys.github.io/` (if the repo is named `offcprakashk-sys.github.io`).

   Note: if you deploy to a sub-path like `/portfolio/`, set `base` in `vite.config.ts` to `/portfolio/` so assets load correctly, then rebuild.

## Updating the website later

Edit your content (or files), push the changes to the `main` branch on GitHub, and GitHub Pages rebuilds the site automatically within a minute or two — no extra steps needed.
