# Copilot Instructions for Château de Provence Wine Maker Website

## Project Overview
This is a Next.js 15.5.5 marketing website for a fictional French wine maker using App Router, TypeScript, and Tailwind CSS 4. The site features a premium, elegant design with a wine-themed aesthetic.

## Pull Request Review Instructions

- You **MUST** start every pull request review with "Howdy!"
- You must follow the WCAG 2.1 guides: https://www.dpi.nc.gov/about-dpi/technology-services/digital-accessibility/wcag-21-level-aa

## Architecture & Key Patterns

### App Router Structure
- **Root layout** (`app/layout.tsx`): Wraps all pages with `<Navigation>` and `<Footer>`, includes Google Fonts (Playfair Display & Lato), and sets metadata
- **Page convention**: Each route is a directory with `page.tsx` (e.g., `app/wines/page.tsx`, `app/contact/page.tsx`)
- **Components**: Shared UI components live in `app/components/` (not a separate top-level directory)

### Client vs Server Components
- **Server components (default)**: Most pages including home (`app/page.tsx`), wines (`app/wines/page.tsx`)
- **Client components** (marked with `'use client'`): 
  - `Navigation.tsx` - uses `usePathname()` for active link highlighting
  - `contact/page.tsx` - uses `useState()` for form handling

### Typography System
- **Headings**: Playfair Display (serif) - applied via inline `style={{ fontFamily: "'Playfair Display', serif" }}`
- **Body text**: Lato (sans-serif) - set globally in `globals.css`
- Fonts loaded via Google Fonts CDN in `app/layout.tsx` `<head>`

## Design System

### Brand Color Palette
Defined in `globals.css` as CSS variables and Tailwind theme:
```css
--wine-burgundy: #722f37  /* Primary brand color */
--wine-gold: #d4af37      /* CTA buttons, accents */
--wine-cream: #f5f5f0     /* Background */
--wine-dark: #2d1b1f      /* Headers, navigation */
--wine-gray: #4a4a4a      /* Body text */
```

### Styling Conventions
- **Inline colors**: Use hex values directly (e.g., `bg-[#722f37]`) rather than custom Tailwind classes
- **Gradients**: Common pattern is `bg-gradient-to-br from-[#722f37] to-[#2d1b1f]` for hero sections
- **Shadows**: `shadow-lg` for cards, `shadow-2xl` on hover
- **Responsive**: Mobile-first with `md:` and `lg:` breakpoints

### Component Patterns
- **Hero sections**: Full-width gradient background with white text, ~600-700px height
- **Max-width container**: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` for consistent page width
- **Card hover effects**: `hover:shadow-2xl transition-shadow duration-300`
- **Button styles**: Primary uses `bg-[#d4af37]`, secondary uses `border-2 border-white` with transparent background

## Development Workflow

### Commands
```bash
npm run dev    # Start development server with Turbopack
npm run build  # Production build with Turbopack
npm start      # Start production server
```

### Turbopack
- Enabled by default via `--turbopack` flag in package.json scripts
- Faster than Webpack for both dev and build

### TypeScript Configuration
- **Path aliases**: `@/*` maps to root (e.g., `@/app/components/Navigation`)
- **Strict mode**: Enabled for type safety
- React 19.1.0 with Next.js 15.5.5

## Navigation & Routing
- Active link detection uses `usePathname()` hook in client component
- Active state styling: `text-[#d4af37] border-b-2 border-[#d4af37]`
- Routes: `/` (home), `/wines`, `/contact`

## Data Patterns
- **Static data**: Wine products defined as const array in component (see `app/wines/page.tsx`)
- **Form handling**: Local state with `useState`, console.log on submit (no backend yet)
- Type helper functions: e.g., `getTypeColor()` in wines page for dynamic badge colors

## Adding New Features

### New Page
1. Create directory under `app/` (e.g., `app/about/`)
2. Add `page.tsx` with default export
3. Add route to `navLinks` array in `Navigation.tsx`
4. Follow hero section pattern for consistency

### New Component
- Place in `app/components/`
- Export as default function
- Add `'use client'` directive if using hooks or interactivity

### Styling New Elements
- Use inline hex colors for brand palette
- Apply Playfair Display inline for headings
- Match existing shadow/transition patterns for consistency
