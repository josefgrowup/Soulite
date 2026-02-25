# Soulite Consulting Solutions – Website

## Overview
Performance-Marketing Agentur-Website (One-Pager) mit Admin-Dashboard und Analytics-Tool für Soulite Consulting Solutions.

## Architecture
- **Frontend**: React + TypeScript + Tailwind CSS + Shadcn UI + Framer Motion + Recharts
- **Backend**: Express.js + PostgreSQL (Drizzle ORM)
- **Auth**: Replit Auth (OpenID Connect)
- **AI**: OpenAI (Replit AI Integrations) for KI-Analytics

## Pages
- `/` – Landing Page (One-Pager with 12 sections)
- `/admin` – Protected Admin Dashboard (Analytics + Contact submissions)
- `/impressum` – Legal page
- `/datenschutz` – Privacy policy

## Key Features
- **Landing Page**: Hero, Social Proof, Problems, Trust Stats, Comparison Table, System, Services, 12 Hebels Grid, Results (Shopify Charts), Offers (3 Cards), FAQ (Accordion), Contact Form, Footer
- **Analytics Tool**: Full event tracking (page views, clicks, scroll depth, section views, form analytics, rage clicks, session data), DSGVO-compliant cookie consent
- **Admin Dashboard**: Overview tab (KPIs, 30-day trend, top pages, device distribution), Advanced tab (scroll analysis, section dwell, funnel visualization, rage clicks, AI analysis with GPT-5.2)
- **Contact Form**: Name, Email, Company, Website, Phone, Usage, Message, DSGVO checkbox

## Database Tables
- `users` – Auth users (Replit Auth)
- `sessions` – Auth sessions
- `analytics_events` – All tracked events
- `cookie_consents` – DSGVO consent records
- `contact_submissions` – Contact form entries
- `conversations` / `messages` – Chat integration (unused but available)

## Design System
- Font: Inter (sans), Playfair Display (serif)
- Primary color: Teal/Cyan (#00B3A4, HSL 174 100% 35%)
- Dark mode support via Tailwind CSS class strategy
- Max-width: 1200px, responsive grid

## Environment
- `DATABASE_URL` – PostgreSQL connection
- `SESSION_SECRET` – Express session secret
- `AI_INTEGRATIONS_OPENAI_*` – OpenAI via Replit AI Integrations
