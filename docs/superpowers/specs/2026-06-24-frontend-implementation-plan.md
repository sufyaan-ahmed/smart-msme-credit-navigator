# Frontend Implementation Plan — Smart MSME Credit Navigator

**Date:** 2026-06-24
**Based on:** 2026-06-24-frontend-design.md
**Branch:** feature/frontend

---

## Phase 1: Project Scaffold (Day 1, Hour 1)

### 1.1 Initialize Next.js Project
```bash
npx create-next-app@latest frontend --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"
```

### 1.2 Install Dependencies
```bash
npm install recharts
npm install -D @types/node
```

### 1.3 Setup shadcn/ui
```bash
npx shadcn@latest init
npx shadcn@latest add button card sonner
```

### 1.4 Configure Fonts
Add to `app/layout.tsx`:
- Instrument Sans (display)
- DM Sans (body)
- JetBrains Mono (data)

### 1.5 Create Directory Structure
```
frontend/
├── components/
│   ├── layout/
│   ├── dashboard/
│   ├── upload/
│   └── ui/
├── lib/
└── public/
```

### 1.6 Define Design Tokens
Update `tailwind.config.ts` with custom colors:
- ink, paper, blue, emerald, amber, rose, slate

### Deliverable
- [ ] Next.js project runs on localhost:3000
- [ ] Fonts loaded
- [ ] Design tokens configured

---

## Phase 2: Layout Components (Day 1, Hour 2)

### 2.1 Sidebar Component
**File:** `components/layout/Sidebar.tsx`

- Fixed left sidebar (240px width)
- Logo at top
- Nav items: Dashboard, Upload, Reports
- Active state highlighting
- Mobile: overlay with backdrop

### 2.2 Header Component
**File:** `components/layout/Header.tsx`

- Top bar in main content area
- Page title (dynamic)
- User avatar/name (placeholder)

### 2.3 Root Layout
**File:** `app/layout.tsx`

- Import fonts
- Wrap children with Sidebar + Header
- Main content area with proper margins

### Deliverable
- [ ] Layout renders with sidebar and header
- [ ] Navigation works between pages
- [ ] Responsive on mobile

---

## Phase 3: Upload Components (Day 1, Hour 3)

### 3.1 DropZone Component
**File:** `components/upload/DropZone.tsx`

- Drag-and-drop area (200px height)
- Dashed border, icon, text
- Accept: .csv, .xlsx, .jpg, .png
- Drag-over state (color change)
- Click to browse fallback
- File count display after upload

### 3.2 FileList Component
**File:** `components/upload/FileList.tsx`

- List of uploaded files
- File name, size, type icon
- Remove button per file
- Upload progress indicator

### 3.3 Upload Page Section
**File:** `app/page.tsx` (partial)

- DropZone at top of dashboard
- FileList below (when files exist)
- State management for uploaded files

### Deliverable
- [ ] Drag-and-drop works
- [ ] Files listed with details
- [ ] File type validation works

---

## Phase 4: Dashboard Components (Day 1, Hour 4-5)

### 4.1 StatsCards Component
**File:** `components/dashboard/StatsCards.tsx`

- 3 cards in a row
- Monthly Revenue (PKR format)
- Monthly Expenses (PKR format)
- Trend (% change with arrow icon)
- Icon per card
- Staggered fade-in animation

### 4.2 ScoreGauge Component
**File:** `components/dashboard/ScoreGauge.tsx`

- SVG semicircle gauge
- Score range: 0-1000
- Color gradient: red → yellow → green
- Center: score number + risk label
- Dot-grid pattern inside arc
- Arc fill animation on load

### 4.3 CashflowChart Component
**File:** `components/dashboard/CashflowChart.tsx`

- Recharts AreaChart
- X-axis: dates
- Y-axis: amount (PKR)
- Two series: income (emerald) + expenses (rose)
- Toggle: 30-day / 90-day
- Tooltip with formatted values
- Line draw animation

### 4.4 RiskCard Component
**File:** `components/dashboard/RiskCard.tsx`

- Split view: positive (left) / negative (right)
- Green checkmarks for strengths
- Red warnings for risks
- Empty state message
- Bullet points per factor

### Deliverable
- [ ] All 4 components render
- [ ] Score gauge animates
- [ ] Chart toggles between views
- [ ] Risk card shows factors

---

## Phase 5: API Integration (Day 2, Hour 1)

### 5.1 TypeScript Types
**File:** `lib/types.ts`

```typescript
export interface Report {
  id: string;
  creditScore: number;
  riskLevel: 'low' | 'medium' | 'high';
  cashflow: CashflowData;
  riskFactors: RiskFactor[];
}

export interface CashflowData {
  dates: string[];
  income: number[];
  expenses: number[];
}

export interface RiskFactor {
  type: 'positive' | 'negative';
  label: string;
  description: string;
}
```

### 5.2 API Client
**File:** `lib/api.ts`

- `uploadFile(file: File): Promise<{ id: string }>`
- `analyzeData(id: string): Promise<void>`
- `getReport(id: string): Promise<Report>`
- Error handling with toast notifications

### 5.3 State Management
**File:** `app/page.tsx`

- `uploadedFiles` state
- `currentReport` state
- `isLoading` state
- `error` state

### Deliverable
- [ ] API calls work (mock or real backend)
- [ ] State flows correctly
- [ ] Loading states render

---

## Phase 6: Polish & Responsive (Day 2, Hour 2-3)

### 6.1 Loading Skeletons
- Skeleton cards for StatsCards
- Skeleton gauge for ScoreGauge
- Skeleton chart for CashflowChart

### 6.2 Error Handling
- Toast notifications for API errors
- Retry buttons where appropriate
- Graceful degradation

### 6.3 Responsive Design
- Mobile: stack all columns
- Tablet: 2-column grid
- Desktop: full grid

### 6.4 Animations
- Page load sequence
- Card stagger (50ms delay)
- Chart draw-in
- Gauge arc fill

### Deliverable
- [ ] Skeletons show during loading
- [ ] Errors display clearly
- [ ] Works on mobile, tablet, desktop
- [ ] Animations smooth

---

## Phase 7: Final Integration (Day 2, Hour 4)

### 7.1 End-to-End Flow
- Upload file → see analysis
- All components connected
- No mock data in production

### 7.2 Code Review
- Remove console.logs
- Clean up unused imports
- Consistent code style

### 7.3 Build Check
```bash
npm run build
```

### Deliverable
- [ ] Full flow works
- [ ] No build errors
- [ ] Ready for demo

---

## File Creation Order

1. `npm create next-app` (scaffold)
2. `tailwind.config.ts` (design tokens)
3. `app/layout.tsx` (root layout)
4. `app/globals.css` (custom styles)
5. `lib/types.ts` (TypeScript interfaces)
6. `components/layout/Sidebar.tsx`
7. `components/layout/Header.tsx`
8. `components/upload/DropZone.tsx`
9. `components/upload/FileList.tsx`
10. `components/dashboard/StatsCards.tsx`
11. `components/dashboard/ScoreGauge.tsx`
12. `components/dashboard/CashflowChart.tsx`
13. `components/dashboard/RiskCard.tsx`
14. `lib/api.ts` (API client)
15. `app/page.tsx` (main dashboard)

## Testing Strategy

- Visual: Check each component renders correctly
- Responsive: Test at 375px, 768px, 1024px widths
- Interaction: Test drag-and-drop, chart toggle
- Animation: Verify gauge fills, cards fade in
- Build: `npm run build` passes with no errors

## Dependencies

| Package | Purpose |
|---------|---------|
| next | Framework |
| react | UI library |
| tailwindcss | Styling |
| recharts | Charts |
| @radix-ui/* | shadcn/ui primitives |
| sonner | Toast notifications |
