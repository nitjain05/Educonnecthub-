# EduConnect Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from mission-driven education platforms like Khan Academy, Code.org, and social impact sites like Charity: water. These references excel at creating trust, inspiring action, and making complex educational content approachable.

**Core Design Principles**:
- Accessibility-first: Educational content must be readable and navigable for all users
- Trust-building: Visual hierarchy that emphasizes credibility and community impact
- Action-oriented: Clear pathways for volunteers and students to engage
- Warmth & optimism: Design should feel welcoming and encouraging, not corporate

---

## Typography System

**Font Families** (via Google Fonts):
- **Primary (Headings)**: Poppins (600, 700) - Friendly, modern, approachable
- **Secondary (Body)**: Inter (400, 500) - Highly readable, professional
- **Accent (Stats/Numbers)**: Poppins (800) - Bold impact for metrics

**Type Scale**:
- Hero headline: text-5xl md:text-6xl lg:text-7xl (bold)
- Section headings: text-3xl md:text-4xl lg:text-5xl
- Subsection headings: text-2xl md:text-3xl
- Card titles: text-xl md:text-2xl
- Body text: text-base md:text-lg (leading-relaxed for readability)
- Small text/captions: text-sm

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16, 20, 24** for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-16 md:py-24 lg:py-32
- Card gaps: gap-6 md:gap-8
- Form field spacing: space-y-6

**Container Strategy**:
- Full-width sections: w-full with max-w-7xl mx-auto px-6 md:px-8
- Content sections: max-w-6xl mx-auto
- Text-heavy content: max-w-4xl mx-auto
- Forms: max-w-2xl mx-auto

**Grid Patterns**:
- Features: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Testimonials: grid-cols-1 md:grid-cols-2
- Resources: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Event cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

---

## Component Library

### Navigation
- Sticky header with logo left, navigation center/right
- Desktop: Horizontal menu with "Join as Volunteer" and "Find Learning Support" prominent CTAs
- Mobile: Hamburger menu with full-screen overlay navigation
- Navigation items: Home, Resources, Events, How It Works, Testimonials, Contact

### Hero Section (Home Page)
- **Large Hero Image**: Full-width, high-quality photo showing diverse students and volunteers engaged in learning together - vibrant classroom or outdoor learning environment
- Image treatment: Subtle gradient overlay (dark at bottom) for text legibility
- Height: min-h-[600px] md:min-h-[700px] lg:min-h-[800px]
- Content overlay: Centered, max-w-4xl
- Headline + supporting text + dual CTA buttons (primary: "Join as Volunteer", secondary: "Find Learning Support")
- Buttons on image: backdrop-blur-md with semi-transparent backgrounds
- Include floating impact stats cards (e.g., "5,000+ Students Helped", "1,200+ Active Volunteers") positioned at bottom corners

### How It Works Section
- Three-column layout (Desktop) / Single column (Mobile)
- Each column: Large number badge → Icon → Heading → Description
- Icons: Education-themed (book, handshake, growth chart) via Heroicons
- Connective elements: Arrows or dotted lines between steps on desktop

### Registration Forms (Volunteer & Student)
- Two-column split layout on desktop (Form | Benefits/Testimonial)
- Form fields: Full-width inputs with consistent height (h-12)
- Input styling: Rounded-lg, border with focus states, clear labels above fields
- Multi-step form indicator at top showing progress
- Form sections: Personal Info → Preferences (subjects, availability) → Goals/Experience → Review
- Preference tags: Multi-select pill-style tags with add/remove functionality
- Submit button: Full-width on mobile, auto-width on desktop, prominent placement

### Learning Resources Library
- Search bar at top: Large, prominent, with filter dropdown
- Filter sidebar (Desktop) / Collapsible filters (Mobile)
- Resource cards in 3-4 column grid
- Each card: Thumbnail/icon → Title → Category badge → Level indicator → Brief description → "Access Resource" link
- Pagination or "Load More" at bottom

### Event Calendar
- Month view with date grid showing event indicators
- List view toggle option
- Event cards: Date badge (large, styled) → Event title → Time & location → Category tag → "Register" button
- Upcoming events highlighted section at top
- Filter by: Date range, Event type, Format (online/in-person)

### Testimonials Section
- Alternating layout: Image left/text right, then image right/text left
- Large quote marks as design element
- Each testimonial: Photo (rounded-full, large) → Name → Role (Volunteer/Student) → Story text → Impact metric
- Carousel for mobile, grid for desktop
- Background pattern or subtle illustration elements

### Impact Statistics Section
- Full-width section with eye-catching background treatment
- Four-column grid of key metrics (Desktop) / 2-column (Tablet) / 1-column (Mobile)
- Each stat: Large number (text-5xl) → Label → Icon
- Animated count-up on scroll (implement with simple JavaScript)
- Examples: Students helped, Volunteer hours, Resources shared, Success stories

### Contact Section
- Two-column layout: Contact form (left) | Contact information + Map (right)
- Form: Name, Email, Subject dropdown, Message textarea
- Contact info: Office hours, Response time, Email, Phone, Social media links
- Social media: Icon buttons with hover states

### Footer
- Three-column layout (Desktop) / Stacked (Mobile)
- Column 1: Logo + Mission statement snippet + Social icons
- Column 2: Quick links (navigation)
- Column 3: Newsletter signup + Trust badges (if applicable)
- Bottom bar: Copyright © Privacy Policy | Terms of Service

---

## Images Strategy

**Hero Image**: Large, high-quality photograph of diverse students and volunteers collaborating in a learning environment. Should convey warmth, engagement, and community.

**Section Images**:
- How It Works: Illustrative icons representing each step
- Testimonials: Authentic photos of volunteers and students (portrait style, high-quality)
- Resources: Category thumbnails or icons for different subject areas
- Events: Event-specific photos or generic educational setting images
- About section: Team photo or community gathering image

**Image Treatment**:
- Border radius: rounded-lg (8px) for cards, rounded-xl (12px) for larger images
- Aspect ratios: 16:9 for featured images, 1:1 for profile photos, 4:3 for cards
- Loading: Use proper lazy loading and placeholder states

---

## Interactive Elements

**Buttons**:
- Primary CTA: Large (px-8 py-3 md:px-10 md:py-4), rounded-full, text-lg font-semibold
- Secondary CTA: Outline style, same sizing
- Icon buttons: Square or circular, consistent h-10 w-10 or h-12 w-12
- Form submit: Full-width mobile, auto-width desktop

**Cards**:
- Border radius: rounded-xl
- Shadow: shadow-md with hover:shadow-xl transition
- Padding: p-6 md:p-8
- Hover state: Subtle lift (transform scale) or shadow increase

**Form Inputs**:
- Height: h-12 consistently
- Border radius: rounded-lg
- Focus state: Ring effect with brand color
- Error states: Red border + error message below field
- Success states: Green checkmark icon

**Navigation Links**:
- Underline effect on hover (animated from center)
- Active state clearly indicated
- Mobile menu: Smooth slide-in animation

---

## Accessibility Standards

- All form inputs have associated labels (not just placeholders)
- Focus indicators visible on all interactive elements
- Color contrast ratios meet WCAG AA standards minimum
- Alt text for all images
- Keyboard navigation fully supported
- Screen reader friendly: Proper heading hierarchy (h1 → h2 → h3), ARIA labels where needed
- Form validation: Clear error messages, inline validation feedback

---

## Responsive Breakpoints

- Mobile: Base (< 768px)
- Tablet: md (768px+)
- Desktop: lg (1024px+)
- Large Desktop: xl (1280px+)

**Mobile-First Considerations**:
- Touch targets minimum 44px × 44px
- Navigation transitions to hamburger menu
- Multi-column grids stack to single column
- Reduce vertical spacing on mobile (py-12 vs py-24)
- Forms: Full-width inputs, larger touch-friendly controls