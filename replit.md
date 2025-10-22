# Dutch Roofing Website Demo Generator

## Project Overview
A customizable Dutch roofing website template generator with an admin dashboard for rapid demo creation. This application allows web developers to quickly create personalized roofing website demos by changing the business name, logo, and contact details from a central dashboard - all changes propagate throughout the entire website automatically.

## Purpose
Solves the problem of creating time-consuming custom website demos for roofing contractors. Instead of building each demo from scratch, developers can now generate professional, personalized demos in minutes by simply updating configuration values.

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI, Wouter (routing), TanStack Query
- **Backend**: Express.js, Node.js
- **Storage**: In-memory storage (MemStorage)
- **Authentication**: Session-based admin authentication

## Key Features

### Public Website (Dutch Language)
- Professional hero section with embedded contact form
- Service showcase (6 standard roofing services)
- About section with team images
- Google Reviews section with 5-star ratings
- FAQ accordion section (5 common questions)
- Contact section with business details
- WhatsApp floating button (bottom right)
- "Offerte Aanvragen" floating button (left middle) - opens multi-step form sidebar
- Fully responsive design

### Admin Dashboard
- Protected login page (info@digiten.nl / digiten339584!)
- Configuration management:
  - Logo upload with preview
  - Business name (bulk updates across entire site)
  - Email address
  - Phone number
  - WhatsApp number (for floating button)
  - Physical address
- Real-time preview capability
- Logout functionality

### Multi-Step Quote Form
- Step 1: Service selection (radio buttons for 6 services)
- Step 2: Contact details (name, email, phone)
- Step 3: Project details (address, additional message)
- Progress indicator
- Smooth transitions
- Form validation with error messages

## Project Architecture

### Data Models (shared/schema.ts)
- **SiteConfig**: Business configuration (name, logo, contact details)
- **QuoteRequest**: Customer quote submissions
- **AdminUser**: Admin authentication

### Pages
- **/** - Public homepage (home.tsx)
- **/admin/login** - Admin login (admin-login.tsx)
- **/admin/dashboard** - Admin configuration panel (admin-dashboard.tsx)

### Components
- **WhatsAppButton** - Floating WhatsApp contact button
- **QuoteSidebar** - Multi-step quote request form (slides from right)
- **HeroForm** - Quick contact form in hero banner

### API Endpoints (Implemented)
- `POST /api/admin/login` - Admin authentication ✅
- `POST /api/admin/logout` - Admin logout ✅
- `GET /api/config` - Fetch site configuration ✅
- `PUT /api/config` - Update site configuration ✅
- `POST /api/quotes` - Submit quote request ✅

### Assets
- Hero image: Dutch house with pristine roof
- Team image: Roofing professionals at work
- Detail image: Close-up of roof tiles installation

## Design System

### Colors
- Primary: Navy blue (215 25% 27%) - Professional, trustworthy
- Accent: Forest green (142 76% 36%) - Growth, quality
- Background: White/Dark based on theme

### Typography
- Font: Inter (Google Fonts)
- Headings: Bold (700-800), sizes text-2xl to text-5xl
- Body: Regular (400-500), text-base to text-lg

### Layout
- Container: max-w-7xl
- Section spacing: py-16 on mobile, py-24 on desktop
- Grid systems: 2-col tablet, 3-col desktop for cards

## User Workflow

### Developer Creating Demo
1. Log in to admin dashboard
2. Upload client's logo
3. Update business name (e.g., "Amsterdam Dakdekkers")
4. Update contact details (phone, email, WhatsApp, address)
5. Save changes
6. Preview website - all changes reflected site-wide
7. Share preview link with client

### End Customer (Homeowner)
1. Visit public website
2. Browse services and reviews
3. Fill out quote form (hero banner or sidebar)
4. Contact via WhatsApp or phone
5. Receive follow-up from roofing company

## Development Status
- ✅ Phase 1: Schema & Frontend components completed
- ✅ Phase 2: Backend API implementation completed
- ✅ Phase 3: Integration & Testing completed
- ✅ All E2E tests passed successfully

## Recent Changes
- 2025-10-22: Initial project setup with all frontend components
- 2025-10-22: Created schema for site config and quote requests
- 2025-10-22: Built admin dashboard with logo upload functionality
- 2025-10-22: Implemented public Dutch roofing website with all sections
- 2025-10-22: Added WhatsApp integration and multi-step quote form
- 2025-10-22: Completed backend API with session authentication
- 2025-10-22: Integrated frontend with backend APIs using TanStack Query
- 2025-10-22: Added comprehensive data-testid attributes for all interactive elements
- 2025-10-22: Replaced all emojis with professional lucide-react icons
- 2025-10-22: Fixed icon import conflicts and Vite caching issues
- 2025-10-22: All E2E tests passed - admin auth, config updates, quote forms, WhatsApp integration
- 2025-10-22: Final architect approval received - production ready

## Notes
- All text content is in Dutch
- Design follows professional contractor website best practices
- Focus on trust, credibility, and clear CTAs
- Mobile-first responsive design
- Uses in-memory storage for fast prototyping

## Testing Results
- ✅ Admin authentication with correct credentials (info@digiten.nl / digiten339584!)
- ✅ Site configuration updates propagate to public website
- ✅ Hero banner quote form submissions
- ✅ Multi-step sidebar quote form (all 3 steps validated)
- ✅ WhatsApp floating button integration
- ✅ Services display with lucide-react icons
- ✅ FAQ accordion interactions
- ✅ All data-testid attributes working for automated testing

## Production Recommendations
For production deployment, consider:
1. Hash admin passwords using bcrypt
2. Move secrets to environment variables
3. Replace MemStorage with durable database (PostgreSQL recommended)
4. Add rate limiting for API endpoints
5. Implement HTTPS and secure cookies for sessions
