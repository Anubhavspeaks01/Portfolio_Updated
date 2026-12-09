# Anubhav Singh – Production AI/ML & Software Developer Portfolio

A world-class, premium, modern, and fully dynamic developer portfolio built for **Anubhav Singh** (AI/ML Engineer | GenAI Developer | Full Stack Developer). 

Inspired by the design aesthetics of **Linear.app, Vercel, Raycast, Apple, and Framer**, featuring a dark-themed visual language, interactive neural particle graph, dynamic CMS admin dashboard, Supabase database integration, and zero code-editing content management.

---

## 🌟 Key Highlights & Features

### 1. Visual & UI/UX Excellence
- **Precision Dark Theme**: Crafted with `#080B14` (primary background), `#101626` (secondary background), `#3B82F6` (Electric Blue), `#8B5CF6` (Violet), and `#22D3EE` (Cyan).
- **Interactive AI Neural Visual**: Interactive canvas simulation with dynamic node physics, glowing synaptic pulses, and cursor magnetism.
- **Raycast/Linear Style Command Palette**: Press `⌘K` or click the command pill to search projects, jump to sections, download resume, or toggle dark/light theme.
- **Glassmorphism & Micro-Interactions**: Ambient radial glows, card elevation, and smooth scrolling.
- **Custom Desktop Cursor**: Subtle halo follower that adapts on interactive buttons and inputs.

### 2. Dynamic Content Management (`/admin`)
- **Full-featured Admin Portal** at `/admin` (Secure authentication, session cookies, and Supabase Auth support).
- **Zero Hardcoding**: Add, update, delete, reorder, or publish projects, technical skills, job experiences, educational degrees, certificates, and services without touching source code.
- **Resume Management**: Upload or replace the official resume PDF from the admin dashboard with automatic download button updates and online preview.
- **Client Inquiries Inbox**: Review incoming client briefs with budget ranges, project types, contact emails, and read/unread flags.
- **Hybrid Data Layer**: Operates immediately out-of-the-box using the built-in local JSON store, and seamlessly connects to **Supabase** when database credentials are provided.

### 3. Core Portfolio Sections
1. **Hero**: Headline, subheadline, availability pill (`Open to Internships | Collaborations | Freelance Projects`), quick CTA buttons, socials, and neural canvas.
2. **About Me**: Engineering philosophy, dual-degree academic foundations (KIET & IIT Madras), and live dynamic numerical counters.
3. **Technical Skills**: Categorized into *Programming*, *AI & Machine Learning*, *Data Science*, *Backend & Development*, *MLOps & DevOps*, and *Cloud (AWS)* with interactive category tabs and search filter.
4. **Featured Projects**: Filter by category (GenAI & RAG, AI & ML, MLOps, Full Stack), search bar, and interactive **Project Architecture Modal** with problem statements, solutions, key features, and GitHub/demo links:
   - *Adaptive Agentic Multimodal RAG*
   - *Uber Demand Prediction System*
   - *MirrorFit* (Editable template)
5. **Work Experience & Internships**: Timeline layout with entries for *PropGrowthX*, *NG Packagings*, and draft controls for *DRDO*.
6. **Education**: Dual-qualification timeline cards for *KIET Group of Institutions* (B.Tech CSE AI/ML) and *IIT Madras* (BS Data Science).
7. **Certifications & Accreditations**: Categorized credentials with full modal preview for PDFs/images, credential verification links, and issuing organizations.
8. **Services / What I Can Build**: 8 core commercial capabilities (Custom RAG, Autonomous Agents, MLOps, etc.) with deliverables and high-impact CTA.
9. **Curriculum Vitae / Resume**: One-click PDF download and embedded interactive online viewer modal.
10. **Contact & Client Enquiries**: Fully functional contact form with API validation, loading indicators, celebratory feedback, direct WhatsApp, and email links.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer
- **Icons**: Lucide React
- **Animations & Effects**: Framer Motion, HTML5 Canvas, Canvas Confetti
- **Backend & Database**: Next.js API Routes + Supabase (Database, Auth, Storage)
- **Deployment**: Optimized for Vercel / Cloudflare / Node runtime

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
npm start
```

### 4. Lint
```bash
npm run lint
```

---

## 🔐 Admin Dashboard Access

- **URL**: [http://localhost:3000/admin](http://localhost:3000/admin)
- **Default Email**: `anubhavsingh.dev@gmail.com`
- **Default Password**: `anubhav@admin2025` *(Configured in `.env.local` — modify anytime)*

---

## 🗄️ Supabase Setup (Optional)

The application works completely out-of-the-box without Supabase. To connect your Supabase database:

1. Create a project at [supabase.com](https://supabase.com).
2. Go to the **SQL Editor** in Supabase and run:
   - `supabase/schema.sql` (Creates tables, security policies, and storage buckets)
   - `supabase/seed.sql` (Seeds initial profile, projects, and skills)
3. Copy your project credentials into `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
   NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
   SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
   ```
4. Restart the development server. The application will now read and write directly to your Supabase PostgreSQL database and Supabase Storage bucket!

---

## 🌐 Deploying to Vercel

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Anubhav Singh portfolio"
   git branch -M main
   git remote add origin https://github.com/Anubhavspeaks01/your-portfolio.git
   git push -u origin main
   ```
2. Import the project into [Vercel](https://vercel.com).
3. Under **Environment Variables**, add:
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
   - `ADMIN_SESSION_SECRET`
   - *(Optional)* `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
4. Click **Deploy**. Your portfolio is live with full global CDN edge caching!

---

## 📄 License & Credits

Designed and developed for **Anubhav Singh**.
All rights reserved © 2025.

