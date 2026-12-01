# Rajkumar Sharma — Backend Portfolio (React + Vite)

A dark, single-page portfolio for a Java backend developer, built with React and Vite. Google Fonts is the only external runtime dependency, and the site still renders with system-font fallbacks if it is unavailable.

## Run it

```bash
cd raj-portfolio
npm install
npm run dev
```

Then open the local URL printed by Vite (by default `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3, etc.).

## What’s inside

- `index.html` — Vite HTML entry, SEO/OG metadata, JSON-LD Person schema.
- `src/main.jsx` — React entry point (`StrictMode`).
- `src/App.jsx` — top-level layout, modal state, and toast notifications.
- `src/data/portfolioData.js` — profile details, demo flows, project cards, case studies, experience timeline, and stack categories.
- `src/hooks/usePortfolioHooks.js` — reduced-motion detection, scroll progress & active section tracking, IntersectionObserver reveals, and pointer spotlight.
- `src/components/` — modular React components (`Header`, `Hero`, `ToolkitStrip`, `WorkSection`, `AboutSection`, `ExperienceSection`, `StackSection`, `ContactSection`, `Footer`, `ProjectModal`, `Toast`, `IconSprite`, `Icon`, `Reveal`).
- `src/styles.css` — full design system, responsive layout, dark theme, motion, and print styles.
- `public/assets/Rajkumar-Sharma-Resume.pdf` — supplied CV, used for the résumé download.
- `public/assets/favicon.svg` — site icon.
- `public/assets/og-image.png` — social preview image.

## Content source

All biography, experience, education, project scope, and the 25% data-layer figure come from `uploads/rajsharma_backend.pdf`. No uptime, traffic, revenue, or performance numbers were invented. The hero request demo is explicitly labeled as a local simulation and does not call a live backend.

### Contact detail to verify

The PDF displays `rajx07dev@gmail.com`, but its embedded email hyperlink points to `rajsharma2278608@gmail.com`. This site uses the **displayed** address (`rajx07dev@gmail.com`) consistently. If the embedded address is the one you actually want, update `PROFILE.email` in `src/data/portfolioData.js` and the JSON-LD value in `index.html`.

Social links use the PDF’s embedded URLs:

- GitHub: https://github.com/RajSharma-java
- LinkedIn: https://www.linkedin.com/in/rajkumar-296531216/

## Accessibility & behavior notes

- Skip link, semantic landmarks, keyboard-operable controls, focus-visible styles, focus trap + Escape + focus return in the modal.
- `prefers-reduced-motion` disables animation and reveals content immediately.
- Contact form validates locally and opens a `mailto:` draft; it never claims to send mail from the page. A copy-message fallback is provided.
- No analytics, trackers, cookies, or third-party scripts beyond Google Fonts.
