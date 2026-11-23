# Anirudh Rishi — Developer Portfolio

> **Production-Ready Personal Developer Portfolio** built with Next.js (App Router), TypeScript, and Tailwind CSS. Engineered to position Anirudh Rishi as a high-caliber Full-Stack Web Developer and Software Development Engineer (SDE) Intern candidate.

![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38bdf8?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Turbopack](https://img.shields.io/badge/Turbopack-Enabled-f43f5e?style=for-the-badge&logo=vercel&logoColor=white)

---

## 🚀 Key Highlights & Architectural Features

- **Premium Dark Aesthetics**: Atmospheric radial mesh lighting, electric blue, violet, and cyan accents, clean typography with Geist Sans & Geist Mono.
- **Interactive Developer Terminal Simulator**: Real-time interactive command line on the hero section allowing visitors and recruiters to run commands (`help`, `whoami`, `skills`, `projects`, `metrics`, `resume`, `contact`, `sudo hire`).
- **Deep-Dive Project Showcase**: Large visual cards with filter tabs, problem-solution summaries, and an **Architecture & Decisions Modal** detailing constraints, decisions, and system impact for:
  - **CampusOS AI** (IIT Bhubaneswar tournament finalist with Google OR-Tools CP-SAT solver, zero hard violations)
  - **Kisan Portal — Mandi Marg** (SIH College qualifier with 23 supported Indian locales)
  - **AGRILENS** (SIH College qualifier with Next.js 16 and automated quality grading tests)
  - **Sudoku Master** (PWA and Capacitor Android cross-platform packaging with 200 campaign levels)
  - **Railway Information System** (Python Flask with IRCTC RapidAPI & PDF ticket generator)
  - **IPL AI Akinator** (Dynamic decision trees + Gemini API)
  - **MEMORA** (Spatial digital memory layer)
- **Verified Achievements & Extracurriculars**: Computer Society of India — HIT Web Developer, Eklavya volunteer mentorship, and SIH qualifications.
- **Engineering Journey Timeline**: 7-stage chronological evolution from algorithmic foundations to cloud production pipelines.
- **Dynamic GitHub Explorer**: Direct integration with the GitHub API (`/api/github`) fetching live repository metrics, stars, and commit streaks with graceful fallback.
- **Interactive Contact Form & ATS Resume**: Fully validated contact submission API (`/api/contact`) with celebratory confetti and a printable/downloadable ATS-ready resume viewer modal.

---

## 🛠️ Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── contact/route.ts      # Validated contact form endpoint
│   │   └── github/route.ts       # Cached GitHub profile & repo data endpoint
│   ├── globals.css               # Dark theme, glow mesh, and custom utilities
│   ├── layout.tsx                # Open Graph, SEO metadata, and fonts
│   ├── not-found.tsx             # Custom HTTP 404 page
│   └── page.tsx                  # Root portfolio landing layout
├── components/
│   ├── about/                    # Narrative and highlight cards
│   ├── contact/                  # Direct channels and interactive contact form
│   ├── experience/               # Experience, achievements & education timeline
│   ├── github/                   # Real-time repository showcase and stats
│   ├── hero/                     # Hero section, terminal simulator & background glow
│   ├── journey/                  # 7-stage engineering journey timeline
│   ├── layout/                   # Sticky navbar and dynamic footer
│   ├── projects/                 # Project cards, category filters & architecture modal
│   ├── resume/                   # ATS-friendly printable resume modal
│   ├── skills/                   # Technical skill categories and vector SVG icons
│   └── ui/                       # Reusable Badges, Modals, Section Headers, SVGs
├── data/
│   ├── portfolioData.ts          # Authentic personal info, skills & achievements
│   └── projectsData.ts           # Deep-dive project specifications and architectural metrics
└── lib/
    └── utils.ts                  # Class merge utility (clsx + tailwind-merge)
```

---

## 💻 Getting Started Locally

### Prerequisites
- Node.js `v20+` or `v24+`
- npm `v10+`

### Installation & Run

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Build for production (Turbopack)
npm run build

# 4. Start production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) with your browser to view the portfolio.

---

## 🌐 Deployment to Vercel

The portfolio is optimized for zero-configuration deployment on [Vercel](https://vercel.com):

1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "feat: complete premium developer portfolio"
   git push origin main
   ```
2. Import the repository into your Vercel Dashboard.
3. Next.js App Router and all serverless API routes (`/api/contact`, `/api/github`) deploy automatically with global CDN caching.

---

## 👤 Candidate Contact

- **Name**: Anirudh Rishi
- **Role**: Full-Stack Web Developer & Computer Science Undergraduate
- **Institution**: Haldia Institute of Technology (2025–2029)
- **Location**: Haldia, West Bengal, India
- **Email**: [jhaanirudh982@gmail.com](mailto:jhaanirudh982@gmail.com)
- **Phone**: +91 7856060773
- **LinkedIn**: [linkedin.com/in/anirudh-rishi](https://linkedin.com/in/anirudh-rishi)
- **GitHub**: [github.com/AnirudhJha982](https://github.com/AnirudhJha982)
