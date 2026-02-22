# Glovez Creative — Marketing Website

A modern, conversion-focused marketing website built with Next.js 16, TypeScript, and Tailwind CSS. Designed for a B2B digital product/systems company.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home
│   ├── services/           # Services page
│   ├── work/               # Case studies list + detail
│   ├── about/              # About page
│   ├── insights/           # Blog list + detail
│   ├── contact/            # Contact page
│   └── api/contact/        # Form submission endpoint
├── components/
│   ├── ui/                 # Base UI components (Button, Card, Input, etc.)
│   ├── layout/             # Navbar + Footer
│   └── *.tsx               # Section-level components
├── content/                # ← All editable content lives here
│   ├── site.ts             # Company name, nav, footer, social links
│   ├── home.ts             # Hero, social proof, services, process, FAQ
│   ├── services.ts         # Service detail pages
│   ├── case-studies.ts     # Case study data
│   ├── insights.ts         # Blog articles
│   ├── team.ts             # Team bios, principles, tools
│   └── index.ts            # Re-exports everything
└── lib/
    └── utils.ts            # Utility functions (cn, formatDate, etc.)
```

## How to Edit Content

All website copy, data, and configuration lives in `src/content/`. Each file is a TypeScript module exporting plain objects — no CMS needed.

### Company info & navigation
Edit `src/content/site.ts` to change:
- Company name, tagline, description
- Navigation links
- Social media URLs
- Email, phone, calendar link (for "Book a Call" buttons)

### Homepage content
Edit `src/content/home.ts` to change:
- Hero headline, subheadline, CTAs
- Social proof logos and bullets
- Service overview cards
- Process steps
- Testimonials
- FAQ items

### Services
Edit `src/content/services.ts` to add/modify services with their descriptions, deliverables, and timelines.

### Case Studies
Edit `src/content/case-studies.ts` to add new case studies. Each needs:
- A unique `slug` (used for the URL)
- Problem, approach, solution narrative
- 2-3 metrics with values
- Tags for filtering

### Blog / Insights
Edit `src/content/insights.ts` to add articles. Content uses a simple markdown-like syntax within strings. Each article needs a unique `slug`.

### Team
Edit `src/content/team.ts` for team members, company principles, and the tools/stack strip.

## Connecting the Contact Form

The contact form submits to `/api/contact` (see `src/app/api/contact/route.ts`). By default, it logs submissions to the console.

To connect to a real service:

### Option 1: Email (Resend)
```bash
npm install resend
```
Add `RESEND_API_KEY=your_key` to `.env.local`, then update the API route to send emails.

### Option 2: CRM (HubSpot)
Use HubSpot's API to create contacts/deals. Add your API key to `.env.local`.

### Option 3: Webhook (Slack/Zapier)
POST form data to your webhook URL. Add the URL to `.env.local`.

See the detailed comments in `src/app/api/contact/route.ts` for implementation examples.

## Connecting the Calendar

All "Book a Call" buttons link to the URL set in `src/content/site.ts` → `calendarLink`. Replace `https://calendly.com/your-link` with your actual Calendly (or Cal.com, SavvyCal, etc.) link.

## Design Tokens

The design system is defined in `src/app/globals.css` using CSS custom properties:

| Token | Default | Usage |
|-------|---------|-------|
| `--primary` | `#2563eb` (blue-600) | Accent color for CTAs, links, badges |
| `--foreground` | `#0f172a` (slate-900) | Primary text |
| `--muted` | `#f1f5f9` (slate-100) | Subtle backgrounds |
| `--border` | `#e2e8f0` (slate-200) | Borders and dividers |

To change the accent color, update `--primary` and `--ring` in `globals.css`.

## Deployment

This is a standard Next.js app. Deploy to:
- **Vercel** (recommended): `npx vercel`
- **Netlify**: Add `@netlify/plugin-nextjs`
- **Docker**: Use the Next.js Docker example

No environment variables are required for the base site. Add them only when connecting the contact form to a real service.

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Radix UI](https://www.radix-ui.com/) (Accordion, Label, Separator)
- [Lucide React](https://lucide.dev/) (Icons)
- [class-variance-authority](https://cva.style/) (Component variants)
