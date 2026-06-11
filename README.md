# AppointEase — Salon & Spa Management Demo

A full-featured appointment booking and business management SaaS demo built with **Nuxt 4**, **Vue 3**, **TypeScript**, and **Nuxt UI**. This project demonstrates a production-grade frontend for a salon/spa management platform, including booking calendar, sales/payment flows, staff management, and customer CRM.

> Built as a portfolio project to demonstrate real-world SaaS UI development. All data is mocked — no backend required.

---

## Features

### Booking Calendar
- Weekly calendar view with time-grid layout
- Create, view, and manage appointments
- Color-coded staff assignments
- Appointment detail panel

### Sales & Payments
- Full transaction list with invoice detail view
- Multi-service checkout flow
- Payment method selection (Cash, Transfer, QRIS, Card)
- Revenue and transaction summaries

### Staff Management
- Staff directory with role, schedule, and status
- Add/edit staff with work day and hour configuration
- Per-staff appointment count and revenue stats

### Customer CRM
- Searchable customer list with visit history
- Customer profile panel with appointment history
- Add/edit customer with notes support
- Aggregated visit and revenue stats

### Dashboard
- Revenue, appointment, and customer KPIs
- Today's appointment schedule
- Quick action shortcuts
- Top services breakdown
- Recent sales table

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Nuxt 4 (Vue 3, SSR-ready) |
| Language | TypeScript |
| UI Components | Nuxt UI v4 (Tailwind CSS v4) |
| State Management | Pinia |
| Icons | Iconify (Lucide + Simple Icons) |
| Date Handling | Moment.js |
| Package Manager | pnpm |

---

## Getting Started

**Prerequisites:** Node.js 18+ and pnpm

```bash
# Install dependencies
pnpm install

# Start development server (http://localhost:3000)
pnpm dev
```

That's it — no environment variables or backend setup needed. All data is served from `app/data/mock.ts`.

---

## Project Structure

```
app/
├── data/
│   └── mock.ts          # All mock data (customers, staff, services, sales)
├── types/
│   └── index.ts         # TypeScript interfaces
├── layouts/
│   └── dashboard.vue    # Sidebar + topbar layout
└── pages/
    ├── index.vue         # Redirects to /dashboard
    └── dashboard/
        ├── index.vue     # Dashboard overview
        ├── calendar.vue  # Booking calendar
        ├── sales.vue     # Sales & payments
        ├── staff.vue     # Staff management
        └── customers.vue # Customer CRM
```

---

## Design System

- **Primary color:** Purple (`primary-600`)
- **Buttons:** Purple for primary actions, dark gray for secondary
- **Hover states:** `hover:opacity-90` on solid buttons (no color shift)
- **Typography:** System font, semibold for headings only
- **Responsive:** Mobile-friendly layout with collapsible views

---

## Deploy to Vercel

```bash
pnpm build
```

Or connect your GitHub repo to [Vercel](https://vercel.com) for automatic deployments on push.
