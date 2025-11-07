# EduConnect

## Overview
EduConnect is a modern, responsive website that spreads awareness about free education programs and connects volunteers with underprivileged students. The platform provides access to learning resources, event listings, testimonials, and registration forms for both volunteers and students.

## Recent Changes
**Date: 2024-11-04**
- Initial project setup with comprehensive data models
- Implemented beautiful, responsive UI with bright uplifting color palette
- Created all core pages and components
- Configured design system with Poppins (headings) and Inter (body) fonts
- Generated hero image for home page
- Set up navigation with mobile menu and theme toggle
- Built multi-step registration forms for volunteers and students

## Project Architecture

### Frontend Stack
- React with TypeScript
- Wouter for routing
- React Hook Form + Zod for form validation
- TanStack Query for data fetching
- Tailwind CSS + Shadcn UI components
- Poppins (headings) and Inter (body) fonts

### Backend Stack
- Express.js server
- In-memory storage (MemStorage)
- Type-safe API with Zod validation
- Shared schema definitions

### Data Models
1. **Volunteers**: Name, email, phone, location, subjects, availability, experience, motivation
2. **Students**: Name, email, phone, location, grade, subjects, learning goals, preferred schedule
3. **Resources**: Title, description, category, level, type, URL
4. **Events**: Title, description, date, time, location, category, format
5. **Testimonials**: Name, role, photo, story, impact
6. **Contact Submissions**: Name, email, subject, message

## Pages & Features

### 1. Home (`/`)
- Hero section with generated image and prominent CTAs
- Mission statement
- Impact statistics (5,000+ students, 1,200+ volunteers, etc.)
- "How It Works" 3-step process
- Call-to-action sections

### 2. Volunteer Registration (`/register/volunteer`)
- Multi-step form with progress indicator
- Step 1: Personal information
- Step 2: Teaching preferences (subjects, availability)
- Step 3: Experience and motivation
- Success confirmation screen

### 3. Student Registration (`/register/student`)
- Multi-step form with progress indicator
- Step 1: Personal information and grade level
- Step 2: Learning preferences (subjects, schedule)
- Step 3: Learning goals
- Success confirmation screen

### 4. Resources (`/resources`)
- Searchable library of free learning materials
- Filter by category (Math, Science, English, etc.)
- Filter by level (Beginner, Intermediate, Advanced)
- Card-based grid layout
- External links to resources

### 5. Events (`/events`)
- Upcoming workshops, webinars, and awareness events
- Filter by event type and format (Online/In-Person)
- Date badges and event details
- Registration buttons

### 6. Testimonials (`/testimonials`)
- Success stories from volunteers and students
- Card-based layout with quotes
- Impact metrics for each testimonial
- Call-to-action to share stories

### 7. Contact (`/contact`)
- Contact form with subject dropdown
- Contact information (email, phone, hours, location)
- Success message on submission
- Response time commitment

## Design System

### Colors (Bright & Uplifting)
- **Primary**: Blue (#1D9BF0) - Trust, education
- **Secondary**: Green (#22C55E) - Growth, success
- **Accent**: Yellow (#FBBF24) - Energy, optimism
- **Background**: Light gray for light mode, dark blue-gray for dark mode
- **Cards**: Pure white in light mode, elevated dark in dark mode

### Typography
- **Headings**: Poppins (600, 700, 800 weights)
- **Body**: Inter (400, 500 weights)
- **Font scale**: Responsive sizing with mobile-first approach

### Spacing
- Consistent padding: p-6 to p-8 for cards
- Section spacing: py-16 md:py-24 lg:py-32
- Grid gaps: gap-6 md:gap-8

### Components
- Cards with hover elevation effects
- Rounded-full buttons for CTAs
- Badge components for tags and categories
- Avatar components with fallback initials
- Responsive navigation with mobile menu
- Multi-step form progress indicators

## User Preferences
- Theme toggle (light/dark mode) with localStorage persistence
- Responsive design prioritized for mobile, tablet, and desktop
- Clean, inspiring aesthetic focused on education and community

## File Structure
```
client/
├── src/
│   ├── components/
│   │   ├── ui/              # Shadcn components
│   │   ├── Navigation.tsx   # Main navigation with mobile menu
│   │   ├── Footer.tsx       # Footer with links and newsletter
│   │   └── ThemeToggle.tsx  # Dark/light mode toggle
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── RegisterVolunteer.tsx
│   │   ├── RegisterStudent.tsx
│   │   ├── Resources.tsx
│   │   ├── Events.tsx
│   │   ├── Testimonials.tsx
│   │   ├── Contact.tsx
│   │   └── not-found.tsx
│   ├── App.tsx              # Main app with routing
│   └── index.css            # Global styles and design tokens
shared/
└── schema.ts                # Shared data models and Zod schemas
server/
├── routes.ts                # API endpoints (to be implemented)
├── storage.ts               # In-memory storage interface
└── index.ts                 # Express server setup
```

## Next Steps
1. Implement backend API endpoints for all data operations
2. Connect frontend forms to backend APIs
3. Add React Query data fetching for resources, events, and testimonials
4. Implement form submission handling with success/error states
5. Test all user journeys and interactions
