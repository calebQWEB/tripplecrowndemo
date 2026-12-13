# Triple Crown College

A JavaScript-only Next.js App Router site styled with Tailwind CSS. The current
site includes a college homepage, About page, Academics page, News & Events
page, Contact page, admissions page and a non-production parent portal preview.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project structure

```text
src/
  app/
    about/
      page.js       # About route
    academics/
      page.js       # Academics route
    contact/
      page.js       # Contact route
    admissions/
      page.js       # Admissions route
    news/
      page.js       # News & Events route
    parent-portal/
      page.js       # Parent portal preview
    globals.css     # Tailwind import and shared design tokens
    layout.js       # Root layout and site metadata
    page.js         # Homepage
  components/
    enquiry-form.js # WhatsApp enquiry form
    contact-form.js # Local email-draft contact form
    parent-portal-demo.js # Local-only sample dashboard
    news-stories.js # Filterable news cards
    site-footer.js  # Shared footer
    site-header.js  # Responsive shared navigation
```

## Available scripts

- `npm run dev` — start the development server
- `npm run lint` — run ESLint
- `npm run build` — create a production build
- `npm run start` — serve the production build

Admission dates, fees and some policy details are presented as to-be-confirmed
information. The parent portal uses sample data only and has no authentication,
payment or download backend. The enquiry form opens a prefilled WhatsApp
message; it does not store or submit data to the site.
