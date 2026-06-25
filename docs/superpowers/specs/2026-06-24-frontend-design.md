# Frontend Design Spec — Smart MSME Credit Navigator

**Date:** 2026-06-24
**Author:** Sufyan (Frontend Developer)
**Status:** Approved

---

## Overview

Single-page dashboard for Pakistani SME credit scoring. Clean modern SaaS aesthetic with distinctive visual identity. Upload financial data → see credit analysis instantly.

## Architecture

**Framework:** Next.js 15 (App Router)
**Styling:** Tailwind CSS + shadcn/ui
**Charts:** Recharts
**Language:** TypeScript

### Directory Structure

```
frontend/
├── app/
│   ├── layout.tsx          # Root layout with sidebar
│   ├── page.tsx            # Dashboard (main page)
│   ├── globals.css         # Tailwind + custom styles
│   └── loading.tsx         # Loading skeleton
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx     # Navigation sidebar
│   │   └── Header.tsx      # Top bar with user info
│   ├── dashboard/
│   │   ├── ScoreGauge.tsx  # Credit score meter
│   │   ├── RiskCard.tsx    # Risk factors display
│   │   ├── CashflowChart.tsx # Recharts area chart
│   │   └── StatsCards.tsx  # Revenue, expenses, trend
│   ├── upload/
│   │   ├── DropZone.tsx    # Drag-and-drop area
│   │   └── FileList.tsx    # Uploaded files queue
│   └── ui/                 # shadcn/ui components
├── lib/
│   ├── api.ts              # Backend API calls
│   └── types.ts            # TypeScript interfaces
└── public/
    └── logo.svg
```

## Layout

- Fixed sidebar (240px) on left, main content scrolls
- Sidebar: Logo, nav items (Dashboard, Upload, Reports), version info
- Main area: Max-width container (1200px), responsive grid

### Dashboard Grid

```
┌──────────────────────────────────────────────────────┐
│  [Drop Zone - full width, collapsible]               │
├───────────────────┬──────────────────────────────────┤
│  [Score Gauge]    │  [Stats Cards - 3 columns]       │
│  Credit Score     │  Revenue │ Expenses │ Trend       │
├───────────────────┴──────────────────────────────────┤
│  [Cashflow Chart - full width]                       │
│  Toggle: 30-day │ 90-day                             │
├──────────────────────────────────────────────────────┤
│  [Risk Card - full width]                            │
│  Positive factors │ Negative factors                 │
└──────────────────────────────────────────────────────┘
```

## Components

### DropZone
- 200px height, dashed border, icon + text
- Accepts: .csv, .xlsx, .jpg, .png
- Shows file count after upload
- Drag-over state with color change

### ScoreGauge
- SVG semicircle gauge
- Score range: 0-1000
- Color gradient: red (<400) → yellow (400-700) → green (>700)
- Center: score number (48px, bold) + risk label
- Dot-grid pattern inside arc (signature element — references receipt paper)

### StatsCards
- 3 cards: Monthly Revenue, Monthly Expenses, Trend (% change)
- Subtle shadow, icon per card
- PKR currency formatting

### CashflowChart
- Recharts AreaChart
- X-axis: dates, Y-axis: amount (PKR)
- Two series: income (emerald) + expenses (rose)
- Toggle button for 30/90 day view
- Tooltip with formatted values

### RiskCard
- Split view: left (emerald checks) / right (rose warnings)
- Each factor as bullet point
- Empty state: "Upload data to see risk analysis"

## Visual Identity

### Color Palette — "Karachi Blue"

| Token | Hex | Role |
|-------|-----|------|
| `--ink` | `#0A1628` | Deep navy — primary text |
| `--paper` | `#F7F8FA` | Cool white — background |
| `--blue` | `#1A56DB` | Trust blue — primary actions |
| `--emerald` | `#059669` | Success, positive |
| `--amber` | `#D97706` | Caution, medium risk |
| `--rose` | `#E11D48` | Danger, high risk |
| `--slate` | `#64748B` | Muted text |

### Typography

- Display: **Instrument Sans** (700) — geometric, modern
- Body: **DM Sans** (400, 500) — clean, legible
- Data/numbers: **JetBrains Mono** (500) — monospace for scores, amounts

### Signature Element

Credit score gauge uses subtle dot-grid pattern inside the arc — referencing receipt paper/accounting ledgers. Ties visual to subject (informal records → formal credit profile).

### Motion

- Score gauge: arc fills from 0 → score on load
- Cards: fade-in staggered (50ms delay each)
- Chart: line draws in animation
- No unnecessary transitions — motion serves data revelation

## Data Flow

```
User drops file → POST /upload → Backend extracts data
                                        ↓
Dashboard loads ← GET /report/{id} ← POST /analyze
```

### API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/upload` | POST | Send file (FormData), get file ID |
| `/analyze` | POST | Trigger analysis |
| `/report/{id}` | GET | Fetch cashflow, score, risk factors |

### TypeScript Types

```typescript
interface Report {
  id: string;
  creditScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  cashflow: CashflowData;
  riskFactors: RiskFactor[];
}

interface CashflowData {
  dates: string[];
  income: number[];
  expenses: number[];
}

interface RiskFactor {
  type: 'positive' | 'negative';
  label: string;
  description: string;
}
```

### State Management

React `useState` + `useEffect`. No Redux needed for MVP.

### Loading States

- Upload: Progress bar overlay on DropZone
- Analysis: Skeleton cards + "Analyzing..." spinner
- Error: Toast notifications (shadcn/ui Sonner)

## Responsive Breakpoints

- Mobile: < 768px (stack columns)
- Tablet: 768-1024px (2 columns)
- Desktop: > 1024px (full grid)

## Success Criteria

1. User can drag-and-drop receipts, CSV, or Excel files
2. Dashboard displays credit score with animated gauge
3. Cashflow chart shows 30-day and 90-day forecasts
4. Risk card shows positive and negative factors
5. All within minutes of upload
6. Responsive on mobile, tablet, desktop
