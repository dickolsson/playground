# Domaine du Soleil - Wine Marketing Website

A modern single-page application marketing website for a hypothetical wine maker based in southern France, built with React and Vite.

## Features

- **Landing Page**: Elegant hero section with winery information and call-to-action
- **Wine Collection**: Showcase of 6 different wines with details (vintage, grapes, descriptions, prices)
- **Contact Form**: Functional contact form with validation and success feedback
- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Fast Navigation**: Client-side routing with React Router for smooth page transitions

## Tech Stack

- **React 19** - UI library
- **React Router DOM** - Client-side routing
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for styling and layout

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/dickolsson/playground.git
cd playground
```

2. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build

Create a production build:
```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
playground/
├── src/
│   ├── pages/
│   │   ├── Home.jsx          # Landing page
│   │   ├── Home.css
│   │   ├── Wines.jsx         # Wine collection page
│   │   ├── Wines.css
│   │   ├── Contact.jsx       # Contact form page
│   │   └── Contact.css
│   ├── App.jsx               # Main app component with routing
│   ├── App.css
│   ├── main.jsx              # Entry point
│   └── index.css
├── public/                    # Static assets
├── index.html                # HTML template
├── vite.config.js            # Vite configuration
└── package.json
```

## Pages

### Home (`/`)
- Hero section with winery branding
- About section with winery story
- Feature highlights (sustainable, award-winning, family tradition)
- Call-to-action to view wine collection

### Our Wines (`/wines`)
- Grid display of 6 different wines
- Each wine card includes:
  - Wine name and type
  - Vintage year
  - Grape varieties
  - Tasting notes
  - Price

### Contact (`/contact`)
- Winery contact information (address, phone, email, hours)
- Contact form with fields: name, email, subject, message
- Form validation and success feedback

## License

ISC