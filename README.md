# Arjun Selvam · Midnight Sapphire

A responsive portfolio built with React, JavaScript, Vite and Tailwind CSS. Motion handles entrances and count-ups. GSAP, ScrollTrigger and Lenis handle the timeline and wheel scrolling.

## Run locally

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Configure

- Edit `src/data.js` for personal information, technical skills, education and profile URLs.
- The optimized portrait is bundled in `public/images/arjun-selvam.webp`. Set `VITE_PORTRAIT_URL` to override it.
- Put the approved public PDF in `public/resume/Arjun_Selvam_Resume.pdf`. Set `VITE_RESUME_URL=/resume/Arjun_Selvam_Resume.pdf` in `.env.local`. Review the PDF for personal phone numbers before adding it. Keeping the PDF on the same origin enables the browser download attribute.
- GitHub repository and follower counts come directly from the public GitHub API. If retrieval fails, the profile remains available. The Vercel function in `api/solved.js` reads the public LeetCode, GeeksforGeeks and CodeChef profiles and caches solved counts for 15 minutes. Vite serves the same endpoint in development and preview. Deploy the repository with its API directory to enable live counts.
- Contact uses the visitor’s email client and the browser clipboard. The optional terminal runs predefined portfolio commands locally.

## Deploy on Vercel

Import the repository as a Vite project. Use `npm run build` and the `dist` output directory. Add the same asset environment variables in Vercel if the approved files are present. Set `VITE_SITE_URL` to the assigned production origin and rebuild to emit the canonical URL, social image metadata, sitemap and robots.txt.
