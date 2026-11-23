# Anirudh Rishi — Dual-Interface Developer Portfolio & CMS Platform

> **A Production-Grade Full-Stack Portfolio Platform** featuring two completely independent application experiences sharing a single persistent content management backend:
> 1. **Public Portfolio Viewer** (Recruiter-facing showcase with dedicated subpages & case studies)
> 2. **Private Portfolio Studio / Admin Dashboard** (SaaS CMS with live split-screen visual editing, project CRUD, resume management, and draft-to-publish workflows)

![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38bdf8?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Security](https://img.shields.io/badge/Auth-HMAC--SHA256-10b981?style=for-the-badge&logo=shield)

---

## 🏛️ System Architecture

The platform architecture splits cleanly into **Public Viewer** and **Private Studio** interfaces:

```
┌────────────────────────────────────────────────────────┐
│               UNIFIED CMS STORAGE LAYER                │
│         (data/portfolio-db.json / src/lib/db.ts)       │
├──────────────────────────┬─────────────────────────────┤
│   DRAFT STATE (Editor)   │   PUBLISHED STATE (Live)    │
└────────────┬─────────────┴──────────────┬──────────────┘
             │                            │
             ▼                            ▼
┌──────────────────────────┐ ┌───────────────────────────┐
│ PRIVATE ADMIN DASHBOARD  │ │  PUBLIC PORTFOLIO VIEWER  │
│ (/admin, /admin/editor)  │ │   (/, /about, /projects)  │
│ - Route-Guarded Auth     │ │ - Prerendered Static & ISR│
│ - Split-Screen Preview   │ │ - Case-Study Subpages     │
│ - Project & Skill CRUD   │ │ - Live Terminal Visual    │
│ - Inbound Message Inbox  │ │ - Validated Contact Form  │
└──────────────────────────┘ └───────────────────────────┘
```

---

## 🌐 1. Public Portfolio Viewer

Designed with a premium dark theme, atmospheric lighting, and clean typography (`Geist Sans` & `Geist Mono`). **Every section loads its content dynamically from the database without hardcoded source code.**

### Public Routes
- **`/`**: Unified landing experience with the Hero, Terminal visual, About summary, Skills, Projects, Experience, Achievements, Education, GitHub metrics, and Contact form.
- **`/about`**: Dedicated engineering biography, core mission, philosophy, and educational credentials.
- **`/projects`**: Comprehensive project directory with category filtering and interactive deep-dive modal.
- **`/projects/[slug]`**: Dedicated standalone case-study page detailing the problem solved, tech decisions, challenges, architecture metrics, live deployment link, and GitHub repository.
- **`/experience`**: Collegiate leadership timeline at CSI HIT, hackathon teams, and volunteer initiatives.
- **`/achievements`**: Verified Smart India Hackathon qualifications, IIT Bhubaneswar tournament finals, and cloud badges.
- **`/contact`**: Direct communication channels (Email, Phone, LinkedIn, GitHub, Location) and interactive contact form with confetti feedback.

---

## 🔒 2. Private Admin Dashboard & CMS

A complete SaaS CMS experience protected by cryptographic session middleware:

### Admin Credentials
- **URL**: `http://localhost:3000/admin/login`
- **Username**: `admin`
- **Password**: `admin123`
*(Editable at `/admin/settings`)*

### Admin Capabilities & Routes
1. **Overview (`/admin`)**: Real metrics tracking (total/published/draft projects, unread inquiries, versioning, last published timestamp, quick actions).
2. **Live Visual Editor (`/admin/editor`)**: Split-screen editor with left-hand content controls and right-hand real-time interactive preview framed for **Desktop (100%)**, **Tablet (768px)**, and **Mobile (375px)**.
3. **Personal Profile (`/admin/profile`)**: Update name, title, contact details, social links, bio, and career objective.
4. **Hero Section (`/admin/hero`)**: Edit headlines, subheadlines, availability pill, background styles, and CTA buttons.
5. **About Me (`/admin/about`)**: Narrative paragraphs editor with add/remove controls and 3 highlight competency cards.
6. **Project Management (`/admin/projects`)**: Full CRUD with create, edit, duplicate, reorder (up/down), publish/unpublish toggle, and delete with confirmation.
7. **Skills Management (`/admin/skills`)**: Categorize skills (Languages, Frontend, Backend, Databases, Tools, Core CS), reorder, add/remove tools.
8. **Experience (`/admin/experience`)**: Add and edit professional roles and leadership activities.
9. **Achievements (`/admin/achievements`)**: Maintain verified hackathon qualification records.
10. **Education (`/admin/education`)**: Edit university, coursework, and secondary school qualifications.
11. **Resume Manager (`/admin/resume`)**: PDF upload (<10MB limit), preview, download link, and replace previous file.
12. **Inbound Messages (`/admin/messages`)**: Inbox for contact inquiries (read/unread, archive, delete, reply via email).
13. **Appearance (`/admin/appearance`)**: Primary accent colors, theme modes, background styles, and public section visibility toggles.
14. **SEO Settings (`/admin/seo`)**: Meta titles, descriptions, Open Graph preview image, and recruiter keywords.
15. **Account Settings (`/admin/settings`)**: Update admin username/password or restore initial verified seed data.

---

## 🚀 Publishing Workflow (Draft vs. Published)

- **Draft Edits**: Any changes made in the Admin Dashboard or Live Visual Editor save to the **draft state**. The public website remains untouched until published.
- **Live Publishing**: Clicking **"Publish Changes"** in the top bar commits the draft data to the published state, increments the version number, and updates the public website with a timestamp.
- **Discard**: Discarding changes reverts the draft back to the current published state.

---

## 💻 Local Development & Testing

```bash
# 1. Install dependencies
npm install

# 2. Start development server with Turbopack
npm run dev

# 3. Or build and run production server
npm run build
npm run start
```

- **Public Portfolio**: [http://localhost:3000](http://localhost:3000)
- **Admin Studio Login**: [http://localhost:3000/admin/login](http://localhost:3000/admin/login) (Credentials: `admin` / `admin123`)
- **Live Split-Screen Editor**: [http://localhost:3000/admin/editor](http://localhost:3000/admin/editor)

---

## 👤 Owner & Candidate Details

- **Name**: Anirudh Rishi
- **Role**: Full-Stack Web Developer | Computer Science Undergraduate
- **Institution**: Haldia Institute of Technology (2025–2029)
- **Email**: [jhaanirudh982@gmail.com](mailto:jhaanirudh982@gmail.com)
- **Phone**: +91 7856060773
- **LinkedIn**: [linkedin.com/in/anirudh-rishi](https://linkedin.com/in/anirudh-rishi)
- **GitHub**: [github.com/AnirudhJha982](https://github.com/AnirudhJha982)
