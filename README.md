# Château de Provence - Wine Maker Website

A beautiful, refined marketing website for a hypothetical wine maker based in Southern France.

## Features

- **Landing Page**: Elegant hero section showcasing the wine maker's heritage and values
- **Wines Page**: Display of different wine products with descriptions and pricing
- **Contact Page**: Functional contact form for visitor inquiries
- **Responsive Design**: Beautiful on all devices from mobile to desktop
- **Premium Styling**: Tailwind CSS with custom wine-themed color palette

## Tech Stack

- **Next.js 15.5.5**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS 4**: Utility-first CSS framework
- **Google Fonts**: Playfair Display (headings) and Lato (body text)

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the website.

## Build

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Project Structure

```
app/
├── components/          # Reusable components
│   ├── Navigation.tsx  # Site navigation
│   └── Footer.tsx      # Site footer
├── wines/              # Wines page
│   └── page.tsx
├── contact/            # Contact page
│   └── page.tsx
├── page.tsx            # Home page
├── layout.tsx          # Root layout
└── globals.css         # Global styles
```

## Color Palette

- **Wine Burgundy**: #722f37 (Primary brand color)
- **Wine Gold**: #d4af37 (Accent color for CTAs)
- **Wine Cream**: #f5f5f0 (Background color)
- **Wine Dark**: #2d1b1f (Dark text and headers)
- **Wine Gray**: #4a4a4a (Body text)

