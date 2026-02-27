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
- `/admin` – Protected Admin Dashboard (Lead Kanban, To-dos, Analytics, TOM-Dokumentation)
- `/impressum` – Legal page (§ 5 TMG)
- `/datenschutz` – DSGVO-konforme Datenschutzerklärung (Replit-Hosting, DPA, TOM)

## Key Features
- **Landing Page**: Hero, Social Proof, Problems, Trust Stats, Comparison Table, System, Services, 12 Hebels Grid, Results (Shopify Charts), Offers (3 Cards), FAQ (Accordion), Contact Form, Footer
- **Secret Admin Login**: Triple-click on Footer logo opens hidden login modal (custom username/password)
- **Analytics Tool**: Full event tracking (page views, clicks, scroll depth, section views, form analytics, rage clicks, session data), DSGVO-compliant cookie consent with granular opt-in/opt-out, proper listener cleanup on revocation, widerruf via footer link
- **Admin Dashboard**: Lead Kanban (6 columns: Neu, Kontaktiert, Nicht erreicht, Wiedervorlage, Abgelehnt, Erfolgreich – Drag & Drop), To-do-Liste (Prioritäten: Hoch/Normal/Niedrig), Analytics (KPIs, Trends, AI-Analyse mit GPT-5.2), TOM-Dokumentation (Art. 32 DSGVO, nur Admin-Zugang)
- **Contact Form**: Name, Email, Company, Website, Phone, Usage, Message, DSGVO checkbox + success animation + E-Mail-Benachrichtigung via IONOS SMTP
- **E-Mail**: Nodemailer mit IONOS SMTP (smtp.ionos.de:587, TLS) – info@soulite-consulting.de

## Database Tables
- `sessions` – Express sessions (connect-pg-simple)
- `analytics_events` – All tracked events
- `cookie_consents` – DSGVO consent records
- `contact_submissions` – Contact form entries with lead status tracking + deletion workflow fields
- `todos` – Admin to-do list items with priority and completion
- `deletion_proposals` – DSGVO Art. 17 deletion review workflow (open → confirmed/postponed/exempt)
- `audit_logs` – Append-only compliance audit trail (Art. 5 Abs. 2 DSGVO)
- `compliance_documents` – DPAs, certificates, consent tests, VVTs

## Compliance System
- **Deletion Workflow**: Completed contacts → 11 months → deletion_review → 14 days admin review → soft delete → 30 days → hard delete
- **KI Pseudonymization**: Regex PII detection (email/phone/IBAN) before OpenAI calls, audit-logged
- **Compliance Scheduler**: Daily cron (server/compliance-scheduler.ts) creates proposals, soft/hard deletes
- **Audit Log**: All deletion/compliance actions logged immutably
- **Admin UI**: Löschvorschläge (confirm/postpone/exempt), Audit-Log (searchable), Belege (CRUD), TOM-Dokumentation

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
- `EMAIL_PASSWORD` – IONOS email password for info@soulite-consulting.de
- `AI_INTEGRATIONS_OPENAI_*` – OpenAI via Replit AI Integrations
