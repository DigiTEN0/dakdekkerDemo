# Design Guidelines: Dutch Roofing Website Demo Generator

## Design Approach
**Reference-Based**: Drawing inspiration from successful contractor and service provider websites (HomeAdvisor, Houzz, local Dutch contractor sites), emphasizing trust, professionalism, and clear conversion paths. Focus on showcasing craftsmanship and reliability.

## Core Design Principles
1. **Trust & Credibility**: Professional appearance with social proof prominently displayed
2. **Clear CTAs**: Multiple conversion points throughout the page
3. **Visual Showcase**: High-quality imagery demonstrating roofing work
4. **Mobile-First**: Optimized for on-the-go homeowners researching contractors

## Color Palette

### Light Mode
- **Primary**: 215 25% 27% (Professional navy blue - trustworthy, stable)
- **Secondary**: 220 15% 96% (Light gray for backgrounds)
- **Accent**: 142 76% 36% (Forest green - growth, quality)
- **Text**: 222 47% 11% (Dark blue-gray)
- **Background**: 0 0% 100% (White)

### Dark Mode
- **Primary**: 215 50% 60% (Lighter blue)
- **Background**: 222 47% 11% (Dark blue-gray)
- **Surface**: 215 25% 20% (Slightly lighter surface)
- **Text**: 0 0% 95% (Off-white)

## Typography
- **Primary Font**: Inter (Google Fonts) - Modern, clean, professional
- **Headings**: Font weights 700-800, sizes from text-2xl to text-5xl
- **Body**: Font weight 400-500, text-base to text-lg for readability
- **Buttons/CTAs**: Font weight 600, uppercase for primary actions

## Layout System
- **Spacing Units**: Tailwind units 4, 6, 8, 12, 16, 20, 24 (p-4, h-8, m-12, py-20, etc.)
- **Container**: max-w-7xl for main content sections
- **Section Padding**: py-16 on mobile, py-24 on desktop
- **Grid Systems**: 2-column on tablet (md:), 3-column on desktop (lg:) for service cards

## Component Library

### Navigation
- Sticky header with logo (left), navigation links (center), contact button (right)
- Mobile: Hamburger menu with full-screen overlay
- Background: White with subtle shadow on scroll

### Hero Section
- Full-width hero image (high-quality roofing project - happy homeowner, beautiful roof)
- **Large hero image**: Yes - Professional roofing work showcasing craftsmanship
- Height: 85vh on desktop, 70vh on mobile
- Overlay: Dark gradient (from top) for text readability
- Content: Centered headline, subheadline, dual CTAs (Primary: "Offerte Aanvragen", Secondary: "Onze Diensten")
- Integrated form: Contact form in banner (Name, Phone, Email, Message fields with submit button)

### Floating Elements
- **WhatsApp Button**: Fixed bottom-right (bottom-6 right-6), green circular button with icon, z-50
- **Offerte Button**: Fixed left-middle (left-6 top-1/2 -translate-y-1/2), primary color, rounded-r-full, arrow icon, z-40

### Service Cards
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Each card: Icon, service name, brief description, "Meer info" link
- Hover: Subtle lift (shadow-lg transform scale-105)
- Services: Dakbedekking, Dakreparatie, Dakisolatie, Zinkwerk, Dakgoten, Dakonderhoud

### Multi-Step Form Sidebar
- Slide from right, full-height overlay
- Width: w-full md:w-96
- Steps: Dienst selecteren → Contactgegevens → Details → Bevestiging
- Progress indicator at top
- Smooth transitions between steps

### Google Reviews Section
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Cards with 5-star rating, review text (max 3 lines), reviewer name, date
- Average rating display prominently
- Google logo for credibility

### FAQ Section
- Accordion style (collapsed by default)
- Questions: Wat kost een nieuw dak?, Hoe lang duurt een dakproject?, etc.
- Smooth expand/collapse animations
- Icon rotation on toggle

### Footer
- 3-column layout: Bedrijfsinfo, Diensten links, Contact gegevens
- Social media icons
- Copyright notice
- Responsive: Stack on mobile

## Images
1. **Hero**: Wide-angle roofing project shot - modern home with pristine roof, blue sky (1920x1080)
2. **Services**: Individual service icons (64x64) - roof tile, tools, insulation symbols
3. **About/Trust**: Team photo or professional workspace (800x600)
4. **Reviews**: Small circular customer avatars (60x60)
5. **Projects**: Gallery grid of completed roofing projects (600x400 each)

## Animations
- Minimal, purposeful animations only
- Fade-in on scroll for sections
- Smooth sidebar transitions
- Hover states on cards and buttons
- No distracting parallax or complex effects

## Conversion Elements
- Primary CTAs in hero, after services, before footer
- Phone number clickable (tel: link) throughout
- Email clickable (mailto: link)
- Form prominently placed in banner and sidebar
- Trust badges: Years of experience, certifications, insurance

## Dutch Content Placeholders
- Headlines: "Professionele Dakdekker in [STAD]", "Kwaliteit en Vakmanschap"
- Services: Standard roofing services in Dutch
- CTA: "Gratis Offerte Aanvragen", "Bel Ons Direct"
- Social proof: "Meer dan 500 tevreden klanten"

## Dashboard Requirements
- Clean admin interface for logo upload and business name update
- Real-time preview capability
- Bulk replace functionality for business name across all pages
- Simple, intuitive controls