# Overview

This is a full-stack fortune telling application that provides personalized fortune readings based on five sacred divination methods. The app combines ancient Chinese I Ching, Western astrology, tarot cards, numerology, and Norse runes to generate comprehensive fortune predictions across different life categories and timeframes.

The application features a modern React frontend with a clean, mystical UI and an Express.js backend that handles fortune calculations using sophisticated algorithms. Users can input their birth details and receive detailed fortune readings with daily scores and insights.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state management
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom cosmic/mystical theming
- **Build Tool**: Vite with custom configuration for development and production

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API with single fortune calculation endpoint
- **Data Validation**: Zod schemas for request/response validation
- **Storage**: In-memory storage with interface for future database integration
- **Fortune Calculation**: Five separate calculation engines (I Ching, Astrology, Tarot, Numerology, Runes)

## Data Storage Solutions
- **Current**: In-memory storage using Maps for development
- **Planned**: PostgreSQL with Drizzle ORM (configuration present)
- **Schema**: Defined database tables for users and fortune readings
- **Migration**: Drizzle Kit for database migrations

## Fortune Calculation System
- **I Ching (易经)**: Ancient Chinese divination using 64 hexagrams, changing lines, and elemental influences based on birth data
- **Western Astrology**: Zodiac signs, planetary influences, house systems, and current transits
- **Tarot**: Major Arcana cards with three-card spreads (past, present, future)
- **Numerology**: Pythagorean numerology with life path numbers, expression numbers, soul urge numbers, and karmic influences
- **Runes**: Norse Elder Futhark runic divination with past-present-future casting and seasonal influences
- **Scoring**: Normalized 1-100 scoring system with weighted averages across all five methods and daily variations

## Application Flow
1. **Birth Details Form**: Collects date, time, and optional location
2. **Category Selection**: Money, Life, Love, Career, Problem, or All
3. **Timespan Selection**: Week, Month, or Year predictions
4. **Fortune Calculation**: Processes input through all five sacred divination systems
5. **Results Display**: Shows scores, daily predictions, and insights

## UI/UX Design Patterns
- **Progressive Disclosure**: Multi-step form flow
- **Glassmorphism**: Translucent cards with backdrop blur effects
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Loading States**: Proper loading indicators during calculations
- **Error Handling**: User-friendly error messages and validation

# External Dependencies

## Core Technologies
- **React Ecosystem**: React 18, React DOM, React Query for data fetching
- **TypeScript**: Full type safety across frontend and backend
- **Express.js**: Backend web framework with middleware support
- **Vite**: Modern build tool with hot reload and optimization

## UI Framework
- **Radix UI**: Headless UI primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide Icons**: Icon library for consistent iconography
- **Class Variance Authority**: Type-safe component variants

## Database & ORM
- **Drizzle ORM**: Type-safe SQL query builder
- **PostgreSQL**: Primary database (via @neondatabase/serverless)
- **Drizzle Kit**: Database migrations and schema management

## Development Tools
- **ESBuild**: Fast JavaScript bundler for production
- **TSX**: TypeScript execution engine for development
- **PostCSS**: CSS processing with Tailwind integration
- **Replit Integration**: Development environment optimization

## Fortune Calculation Libraries
- **Date-fns**: Date manipulation for astrological calculations
- **Crypto**: UUID generation for unique identifiers
- **Zod**: Runtime type validation and parsing

## Additional Features
- **Session Management**: Connect-pg-simple for PostgreSQL sessions
- **Form Handling**: React Hook Form with Zod resolvers
- **Toast Notifications**: Custom toast system for user feedback
- **Carousel Components**: Embla Carousel for interactive displays