# TrioEyewear - Premium Eyewear E-commerce

## Overview
TrioEyewear is a visually striking, animation-rich eyewear e-commerce website built with Next.js and MongoDB. The design emphasizes bold typography, playful graphics, immersive animations, and creative layouts that break away from typical boring grid patterns.

## Tech Stack
- **Frontend**: Next.js 14 (JavaScript/JSX only, no TypeScript)
- **Styling**: CSS Modules (no Tailwind)
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Database**: MongoDB with Mongoose
- **Authentication**: bcryptjs (for admin)

## Project Structure
```
├── pages/                  # Next.js pages
│   ├── _app.js            # App wrapper with theme provider
│   ├── _document.js       # Document wrapper
│   ├── index.js           # Home page
│   ├── products/          # Product pages
│   │   ├── index.js       # All products
│   │   ├── [category].js  # Category page (power/sunglasses)
│   │   └── [category]/[subcategory].js  # Subcategory filtered page
│   ├── admin/             # Admin panel
│   │   └── index.js       # Admin dashboard
│   └── api/               # API routes
│       ├── products/      # Product CRUD
│       ├── categories.js  # Categories
│       └── banners.js     # Banners
├── components/            # React components
│   ├── Header.js          # Animated header with nav
│   ├── Hero.js            # Immersive hero section
│   ├── GenderCategory.js  # Gender category cards
│   ├── TypeCategory.js    # Frame type categories
│   ├── Banners.js         # Promotional banners
│   ├── ProductCard.js     # Product card component
│   ├── HorizontalScroll.js # Horizontal scroll section
│   ├── Footer.js          # Animated footer
│   └── Layout.js          # Page layout wrapper
├── styles/                # CSS Modules
│   ├── globals.css        # Global styles & 5 color palettes
│   ├── Header.module.css
│   ├── Hero.module.css
│   ├── GenderCategory.module.css
│   ├── TypeCategory.module.css
│   ├── Banners.module.css
│   ├── ProductCard.module.css
│   ├── HorizontalScroll.module.css
│   ├── Footer.module.css
│   ├── Products.module.css
│   └── Admin.module.css
├── context/
│   └── ThemeContext.js    # Light/dark mode context
├── lib/
│   └── mongodb.js         # MongoDB connection
├── models/                # Mongoose models
│   ├── Product.js
│   ├── Category.js
│   ├── Banner.js
│   └── Admin.js
```

## Color Palettes
Five color palettes are defined in `styles/globals.css`. One is active, the rest are commented. To switch:
1. Comment out the current active palette
2. Uncomment the desired palette
3. Both light and dark mode variants are included

Available palettes:
1. **Warm Earth** (Active) - Blues and cream tones
2. **Coffee Brown** - Rich brown tones
3. **Noir Elegance** - Black and gold
4. **Ocean Mist** - Blue-green tones
5. **Forest Sage** - Green earthy tones

## Features
- **Light/Dark Mode**: Toggle in header, persists in localStorage
- **Animated Components**: All sections use Framer Motion
- **Responsive Design**: Mobile-friendly with hamburger menu
- **Product Categories**: Power Glasses & Sunglasses with subcategories
- **URL-based Filtering**: `/products/power/progressive`, `/products/sunglasses/aviator`
- **Admin Panel**: CRUD operations at `/admin` (password: admin123)
- **Database Seeding**: Click "Seed Data" in admin to populate demo products

## Routes
- `/` - Home page with all sections
- `/products` - All products with category boxes
- `/products/power` - Power glasses with subcategory filters
- `/products/sunglasses` - Sunglasses with subcategory filters
- `/products/[category]/[subcategory]` - Filtered products
- `/admin` - Admin dashboard

## Environment Variables
- `MONGODB_URI` - MongoDB connection string (required for database features)
- `CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Cloudinary API key
- `CLOUDINARY_API_SECRET` - Cloudinary API secret

## Cloudinary Governance
- **Limits**: 75% of free tier (Bandwidth, Storage, Transformations)
- **Rules**: Max 350KB, WebP only, 1 transformation (f_auto, q_auto)
- **Forecast**: System blocks uploads if projected usage exceeds 75%

## Development
```bash
npm run dev     # Start dev server on port 5000
npm run build   # Build for production
npm start       # Start production server
```

