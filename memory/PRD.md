# Foxcom Media — Google Ads Optimization Agency Website

## Problem Statement
"I want to create a website to offer google ads optimization services" — brand name: **Foxcom Media**.

## Architecture
- Backend: FastAPI + MongoDB (`motor`), endpoints under `/api`
- Frontend: React SPA (React Router), Swiss Brutalist visual system, Tailwind + shadcn/ui
- Fonts: Clash Display + Cabinet Grotesk (Fontshare) + IBM Plex Sans/Mono (Google Fonts)
- Animations: Framer Motion; marquee via `react-fast-marquee`

## User Personas
1. **Agency prospect** (DTC / ecom / B2B marketer) browsing the site, reads case studies & pricing, submits audit request
2. **Foxcom operator** — views inbound leads at `/admin`

## Core Requirements (Static)
- Single-page marketing site with sections: Nav, Hero, Marquee, Services, Process, Results, Pricing, Testimonials, FAQ, Contact, Footer
- Lead capture form saves to MongoDB
- Admin view at `/admin` lists leads (no auth — first pass)

## Implemented (Apr 2026)
- `POST /api/leads`, `GET /api/leads`, `GET /api/leads/stats`
- Full home page with 6 services, 4-step process, 3 case studies + 4 stat cards, 3 pricing tiers, 4 testimonials, 6 FAQs, contact form with spend band Select, dark footer
- Brutalist design: sharp edges, Signal orange/red accent, bold mono overlines, grain texture, marquee ticker
- `/admin` leads inbox (no auth)
- All backend + frontend tests passing 100% (iteration_1)

## Backlog (P0/P1/P2)
- **P1**: Protect `/admin` with simple token or Emergent Google Auth
- **P1**: Email notification on new lead (Resend/SendGrid)
- **P2**: Blog / Insights section for SEO
- **P2**: Client logos strip (real logos vs keywords marquee)
- **P2**: Cookie banner & proper Privacy/Terms pages
- **P2**: CSV export from admin

## Next Tasks
- Gather user decision on email integration + admin auth
