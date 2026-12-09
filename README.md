# Ceyluna

> **Custom client-commissioned project.** All source code, architecture, and intellectual property rights belong to the developer, **Oshan Adithya**. No copying, redistribution, or reuse without written permission.

Luxury wedding vendor directory for Sri Lanka. Couples find verified vendors by category, location, and wedding tradition, then contact them directly on WhatsApp with no commission.

## Features

- Vendor directory with filters (category, sub-category, province, district, tradition, search) and pagination
- Vendor profiles with portfolio lightbox, pricing packages, credentials, and reviews
- Role-based auth: Couple, Vendor, Admin
- Vendor dashboard: profile, pricing, portfolio (drag-and-drop), credentials, review replies
- Admin panel: approvals, feature/suspend vendors, platform stats
- Couple-only reviews, favorites, password reset, email notifications
- Light/dark mode, fully responsive

## Tech Stack

Next.js 14 · React · TypeScript · Tailwind CSS · Framer Motion · Supabase (PostgreSQL, Auth, Storage) · Resend · Vercel


## Folder Structure

```
src/
├── app/          # Routes (vendors, dashboard, admin, auth)
├── components/   # shared, landing, vendors, dashboard, admin
├── lib/          # constants, supabase clients, queries, email
└── types/        # shared TypeScript types
sql/              # database migrations
public/           # static assets
```

## License

© 2026 Oshan Adithya. All rights reserved. Proprietary software, no license granted without written permission.
