# Srikara Academy Website

Official web application for **Srikara Training And Placement Academy** (Coimbatore), built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lenis, Lucide Icons
- **Forms & Validation:** React Hook Form, Zod
- **Data & Persistence:** Prisma, MongoDB, and local JSON fallback (`.data/`)

## Key Features

- **Course Catalog & Detail Pages:** Category landing pages, filterable course explorer, structured module syllabi, FAQs, and enrolment enquiry forms.
- **AI Admissions Chatbot:** Guided course counselling, real-time demo slot scheduling, callback requests, and enquiry capture.
- **Careers & Job Aggregator:** Public job board with filtering and an admin job aggregator supporting manual ingestion and source sync.
- **Role-Based Admin CMS (`/admin`):** Manage courses, categories, blogs, success stories, testimonials, site content, SEO metadata, leads/enquiries (with CSV export), and jobs.
- **Corporate, College & Demo Pages:** Dedicated landing pages for free demo booking (`/book-demo`), corporate training (`/corporate-training`), college partnerships (`/college-partnerships`), career support (`/career-support`), and resources (`/resources`).

## Project Structure

```text
├── assets/                   # Raw design & source media assets
├── prisma/                   # Prisma schema (schema.prisma)
├── public/                   # Static served assets (brand, images, partners, videos)
└── src/
    ├── app/
    │   ├── (marketing)/      # Public marketing pages (/, /about, /courses, /book-demo, /careers, etc.)
    │   ├── (legal)/          # Legal pages (/privacy-policy, /terms-and-conditions, /refund-cancellation-policy)
    │   ├── admin/            # Admin login & CMS dashboard (/admin, /admin/login)
    │   └── api/              # Route handlers (auth, admin, chatbot, enquiries, jobs)
    ├── components/
    │   ├── ui/               # Reusable design-system primitives
    │   ├── layout/           # Global header, footer, announcement bar, chrome
    │   ├── shared/           # Cross-feature cards, logo, enquiry form, CTA banner
    │   └── features/         # Feature modules (home, about, courses, book-demo, careers, chatbot, admin)
    ├── config/               # Brand tokens/info (brand.ts) & metadata/JSON-LD helpers (seo.ts)
    ├── data/                 # Modular seed datasets (courses, categories, blogs, stories, etc.)
    ├── lib/
    │   ├── auth/             # Session signing & RBAC permissions
    │   ├── db/               # Academy & jobs persistence layers
    │   ├── services/         # Calendar, job aggregator/normalizer, knowledge base, notifications
    │   ├── validation/       # Zod input schemas
    │   └── utils.ts          # Shared utilities
    └── types/                # Domain TypeScript definitions
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional locally):**
   Copy `.env.example` to `.env` if you want to configure MongoDB, job sync APIs, or `CRON_SECRET`:
   ```bash
   cp .env.example .env
   ```
   When `MONGODB_URI` is unset locally, data falls back to local JSON storage in `.data/`.

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint checks |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run db:generate` | Run `prisma contract emit` |
