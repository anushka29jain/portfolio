# Anushka Jain — Portfolio

A premium, animated, fully responsive developer portfolio built with React (Vite), Tailwind CSS, Framer Motion, Lenis smooth scrolling, and EmailJS.

## Tech Stack
- React 18 + Vite
- Tailwind CSS
- Framer Motion (animations)
- Lenis (smooth scroll)
- react-type-animation (typewriter effect)
- react-icons
- @emailjs/browser (contact form)
- react-router-dom (installed, ready if you add extra pages)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## Configuration

### 1. Content
All text content (name, roles, education, skills, experience, projects, achievements, contact info) lives in one place:

`src/data/portfolioData.js`

Edit that file to update the site — no need to touch component code.

### 2. Contact form (EmailJS)
1. Create a free account at https://www.emailjs.com/
2. Create an Email Service and an Email Template with fields: `user_name`, `user_email`, `subject`, `message`.
3. Open `src/components/Contact.jsx` and replace:
   ```js
   const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
   const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'
   ```
   with your actual IDs/key.

### 3. Resume
Add your resume PDF to `public/resume.pdf`. The "Download Resume" button in the Hero links to `/resume.pdf`.

### 4. Social links
Update GitHub / LinkedIn / Twitter URLs in `src/data/portfolioData.js` under `personal.socials`.

### 5. Open Graph image (optional)
Add an `og-image.png` (1200x630) to `public/` for rich social previews — referenced in `index.html`.

## Folder Structure

```
src/
  components/   → Navbar, Hero, About, Education, Skills, Experience,
                  Projects, ProjectModal, Achievements, Contact, Footer,
                  ScrollProgress, BackToTop, CustomCursor, ParticleBackground,
                  LoadingScreen
  hooks/        → useLenis, useActiveSection, useCounter
  data/         → portfolioData.js (single source of truth for content)
  App.jsx
  main.jsx
  index.css
public/
  favicon.svg
  resume.pdf     (add your own)
```

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to https://vercel.com/new and import the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist` (auto-detected).
4. Deploy — no additional configuration needed.

## Notes
- Dark theme by default, with a light-mode toggle in the navbar (visual toggle; extend `tailwind.config.js` + component classes further if you want a full light palette).
- Custom cursor is automatically disabled on touch/tablet devices.
- Reduced-motion preference is respected globally.
