# Georgy Benoy — Developer Portfolio

A clean, minimal, responsive personal developer portfolio built with React, Vite, and modern CSS.

## Tech Stack

- **Framework:** React 19 + Vite
- **Language:** JavaScript (ES Modules)
- **Styling:** Custom CSS3 (CSS Variables, Flexbox, Grid)
- **Icons:** Lucide React

## Project Structure

```text
├── public/
│   └── resume.pdf          # Static resume PDF served at /resume.pdf
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      # Sticky responsive header with mobile menu
│   │   ├── Hero.jsx        # Editorial introduction and geometric visual
│   │   ├── About.jsx       # Personal intro, interests, and verified highlights
│   │   ├── Skills.jsx      # Categorized technical skills
│   │   ├── Projects.jsx    # Featured project grid
│   │   ├── Education.jsx   # Academic background
│   │   ├── Activities.jsx  # Community leadership and activities
│   │   ├── Resume.jsx      # Resume download callout
│   │   ├── Contact.jsx     # Direct email and social links
│   │   └── Footer.jsx      # Minimal footer with back-to-top link
│   ├── data/
│   │   ├── projects.js     # Project entries
│   │   └── skills.js       # Skill categories and activities
│   ├── styles/
│   │   ├── global.css      # Design tokens, base typography, reveal utilities
│   │   └── components.css  # Section and component styles
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Preview the production build**

   ```bash
   npm run preview
   ```

## Updating Your Resume

Replace `public/resume.pdf` with your latest PDF resume file. All download buttons across the site point to `/resume.pdf`.

## Deployment

This is a static React application and can be deployed to **Vercel**, **Netlify**, or **GitHub Pages**:

- **Build command:** `npm run build`
- **Output directory:** `dist`
