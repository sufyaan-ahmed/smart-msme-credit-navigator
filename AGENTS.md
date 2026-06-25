# AGENTS.md

## Project

Smart MSME Credit Navigator — AI-powered alternative credit scoring for Pakistani SMEs. Hackathon project. Transforms informal business data (receipts, WhatsApp invoices, Excel) into bank-ready financial profiles.

## Status

Repo is empty. No code scaffolded yet. Project spec lives in `Smart MSME Credit Navigator.pdf`.

## Branches

- `main` — production only
- `frontendfeatures` — Sufyan's frontend work (current)

## Tech Stack

**Frontend:** Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Recharts  
**Backend:** FastAPI (Python), PostgreSQL (Supabase)  
**AI:** OpenAI Vision API / Tesseract OCR, OpenAI/Gemini for credit analysis

## Skills

Two skills installed in `.agents/skills/`:
- **brainstorming** — MUST use before any creative/feature work. Runs a design-first process.
- **frontend-design** — For building UI components and pages.

## Frontend Scope (Sufyan)

- Dashboard layout and upload UI (receipts, CSV, Excel)
- Cashflow forecast charts (30/90-day)
- Credit score display and risk card
- Recharts for visualizations

## Conventions

- Commit format: `feat:`, `fix:`, `docs:`, `refactor:`, `style:`
- Frontend branch: `feature/frontend`
- Backend branch: `feature/backend`
