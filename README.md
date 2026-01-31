# Still Waters Dental Group

A modern, responsive website for Still Waters Dental Group in Georgetown, Ontario.

## Overview

This is a Next.js 14 website built with:
- **Framework:** Next.js 14 with App Router
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Features

- Fully responsive design
- Smooth animations and transitions
- Modern dental practice branding
- Patient testimonials section
- Services overview
- Contact form
- SEO-optimized structure

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run start
```

## Deployment

This project is configured for static export (`output: 'export'` in next.config.js).

Deploy to:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static hosting

## Project Structure

```
still-waters-dental/
├── app/
│   ├── globals.css      # Global styles and Tailwind
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Homepage
├── components/          # Reusable components
├── public/              # Static assets
├── lib/                 # Utility functions
├── package.json
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:
- Primary blue tones: `primary-50` through `primary-900`
- Warm accent tones: `warm-50` through `warm-900`

### Fonts

The project uses:
- **Inter** for body text
- **Playfair Display** for headings

Edit `app/globals.css` to change fonts.

## License

This project was created for Still Waters Dental Group.
