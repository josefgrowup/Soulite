# Soulite Consulting Solutions – Website

## Overview
Performance-Marketing Agentur-Website (One-Pager) mit Admin-Dashboard und Analytics-Tool für Soulite Consulting Solutions.

## Architecture
- **Frontend**: React + TypeScript + Tailwind CSS + Shadcn UI + Framer Motion + Recharts
- **Backend**: Express.js + PostgreSQL (Drizzle ORM)
- **Auth**: Custom admin login (username/password via env secrets, session-based)
- **AI**: OpenAI (Replit AI Integrations) for KI-Analytics

## Pages
- `/` – Landing Page (One-Pager with 12 sections)
- `/admin` – Protected Admin Dashboard (Analytics + Contact submissions)
- `/impressum` – Legal page
- `/datenschutz` – Privacy policy

## Key Features
- **Landing Page**: Hero, Social Proof, Problems, Trust Stats, Comparison Table, System, Services, 12 Hebels Grid, Results (Shopify Charts), Offers (3 Cards), FAQ (Accordion), Contact Form, Footer
- **Secret Admin Login**: Triple-click on Footer logo opens hidden login modal (custom username/password)
- **Analytics Tool**: Full event tracking (page views, clicks, scroll depth, section views, form analytics, rage clicks, session data), DSGVO-compliant cookie consent
- **Admin Dashboard**: Overview tab (KPIs, 30-day trend, top pages, device distribution), Advanced tab (scroll analysis, section dwell, funnel visualization, rage clicks, AI analysis with GPT-5.2)
- **Contact Form**: Name, Email, Company, Website, Phone, Usage, Message, DSGVO checkbox + success animation

## Database Tables
- `sessions` – Express sessions (connect-pg-simple)
- `analytics_events` – All tracked events
- `cookie_consents` – DSGVO consent records
- `contact_submissions` – Contact form entries
- `conversations` / `messages` – Chat integration (unused but available)

## Design System
- Font: Inter (sans), Playfair Display (serif)
- Primary color: Dark Blue (Logo color, HSL 217 91% 40%)
- Border radius: 0.75rem (rounded-2xl for cards)
- Dark mode support via Tailwind CSS class strategy
- Max-width: 1200px, responsive grid
- Animations: Framer Motion scroll-triggered (whileInView), hover elevations, staggered reveals, spring physics

## Environment
- `DATABASE_URL` – PostgreSQL connection
- `SESSION_SECRET` – Express session secret
- `ADMIN_USERNAME` – Admin login username
- `ADMIN_PASSWORD` – Admin login password
- `AI_INTEGRATIONS_OPENAI_*` – OpenAI via Replit AI Integrations
