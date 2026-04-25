# Accredian Enterprise — Partial Clone

A responsive landing page clone of [enterprise.accredian.com](https://enterprise.accredian.com) built with Next.js 14, Tailwind CSS, and deployed on Vercel.

---

## Live Demo

[View Live Site](https://accredian-next-gen.vercel.app/)

## GitHub Repository

[View Source Code](https://github.com/amitbhallavi/accredian-enterprise)

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Run Locally

```bash
# Clone the repo
git clone YOUR_GITHUB_URL
cd accredian-enterprise

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## Project Structure

```
accredian-enterprise/
├── app/
│   ├── api/
│   │   └── leads/
│   │       └── route.js        # API route for lead capture
│   ├── globals.css             # Global styles + Tailwind imports
│   ├── layout.jsx              # Root layout with metadata
│   └── page.jsx                # Main page (assembles all sections)
├── components/
│   ├── Navbar.jsx              # Responsive navigation with mobile menu
│   ├── Hero.jsx                # Hero section with stats and visual card
│   ├── Partners.jsx            # Company logos/trust bar
│   ├── Features.jsx            # Why Accredian — 6 feature cards
│   ├── Programs.jsx            # 6 program cards with details
│   ├── Testimonials.jsx        # 3 partner testimonials
│   ├── LeadForm.jsx            # Lead capture form with API call
│   └── Footer.jsx              # Links and branding
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## Approach Taken

### 1. Component-First Architecture
Every section of the page is a separate, reusable React component. This makes the codebase easy to maintain, test, and extend. Components are kept pure — no shared state between them except through props or API calls.

### 2. App Router (Next.js 14)
Used the latest Next.js App Router instead of the Pages Router. This gives better performance through React Server Components and makes API routes cleaner with the new `route.js` convention.

### 3. Responsive Design
Built mobile-first using Tailwind CSS utility classes. The navbar collapses into a hamburger menu on small screens. All grids shift from 3-column to 1-column on mobile. The hero section stacks vertically on mobile and goes side-by-side on desktop.

### 4. API Integration
Built a real Next.js API route at `/api/leads` that:
- Accepts POST requests with lead data (name, email, company, employees, program)
- Validates required fields
- Stores leads in memory (mock DB — can be swapped with MongoDB or PostgreSQL)
- Returns structured JSON responses
- Accepts GET requests to retrieve all captured leads

The LeadForm component calls this API using `fetch()` and handles loading, success, and error states.

### 5. UI Sections Built
- **Navbar** — Fixed top nav with smooth scroll links and mobile hamburger menu
- **Hero** — Headline, CTAs, stats (200+ companies, 50K+ employees, 95% satisfaction), and a live progress card visual
- **Partners** — Trust bar showing 10 major company names
- **Features** — 6 cards explaining why companies choose Accredian
- **Programs** — 6 program cards with duration, certification body, and skill tags
- **Testimonials** — 3 HR/L&D leader testimonials with star ratings
- **Lead Form** — Full form with API integration (bonus requirement)
- **Footer** — Navigation links, social links, branding

---

## AI Usage Explanation

AI tools (Claude) were used during this project in the following ways:

| Area | AI Contribution | Manual Changes Made |
|------|----------------|---------------------|
| Component scaffolding | Generated initial JSX structure for each component | Adjusted layout, spacing, colors to match Accredian's brand |
| Tailwind class selection | Suggested responsive grid classes and utility combinations | Refined padding, font sizes, and border styles manually |
| API route structure | Generated the basic POST/GET handler pattern | Added input validation logic and error handling |
| Content copy | Suggested placeholder text for programs and testimonials | Rewrote all copy to match Accredian's actual tone and offerings |
| README structure | Suggested section headings | Wrote all descriptions and explanations manually |

AI was used as a productivity tool — not as a replacement for understanding the code. Every component was reviewed, understood, and modified before use.

---

## Improvements I Would Make With More Time

1. **Real database** — Replace in-memory lead storage with MongoDB or PostgreSQL so leads persist across server restarts.

2. **Email notification** — Send an automated email to the lead using Nodemailer or Resend when they submit the form.

3. **Admin dashboard** — Build a `/admin` route showing all captured leads in a table with filters and export to CSV.

4. **Pixel-perfect clone** — Spend more time on the actual enterprise.accredian.com to match exact colors, fonts, section order, and spacing.

5. **Animations** — Add scroll-triggered animations using Framer Motion for section reveals and card hover effects.

6. **SEO optimization** — Add proper Open Graph tags, structured data, and sitemap for better search engine visibility.

7. **Authentication** — Add a simple admin login to protect the leads dashboard.

8. **Testing** — Write unit tests for the API route and integration tests for the form submission flow.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Language | JavaScript (JSX) |
| API | Next.js Route Handlers |
| Deployment | Vercel |
| Version Control | GitHub |

---

## Contact

Amit Bhallavi
[ Your Email -> amitbhallavi81@gmail.com ] | [Your LinkedIn -> https://www.linkedin.com/in/amit-bhallavi-418323347/ ] | [Your GitHub -> https://github.com/amitbhallavi ]
