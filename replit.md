# Curators Community Landing Page

## Overview

A cinematic, art gallery-inspired landing page for the Curators community - a creative movement for digital editors, storytellers, and artists. The application features a museum-like aesthetic with dark backgrounds, golden accents, and sophisticated animations inspired by institutions like MoMA and the Louvre. Built with React, TypeScript, and modern UI components, it provides an immersive experience that combines visual storytelling with community engagement.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast HMR and optimized production builds
- Wouter for lightweight client-side routing
- React Query (TanStack Query) for server state management and data fetching

**UI Component System**
- Shadcn/ui component library using Radix UI primitives for accessible, unstyled components
- Tailwind CSS for utility-first styling with custom theme configuration
- Class Variance Authority (CVA) for managing component variants
- Design system follows "New York" style preset with custom color palette

**Styling Approach**
- Dark mode by default, implementing museum/gallery aesthetic
- Custom color palette: Deep Navy Blue (#0B2545), Golden Yellow (#FFC857), Soft Gray (#E5E5E5), Rich Burgundy (#8B2E3B)
- Typography: Playfair Display for headings, Inter/Lato for body text, Montserrat for CTAs
- Tailwind custom theme with HSL color values for flexible theming

**Visual Effects & Interactions**
- Parallax scrolling effects for depth and immersion
- Intersection Observer API for scroll-triggered animations
- Smooth transitions and hover states following gallery exhibition patterns
- Custom elevation system (elevate-1, elevate-2) for layered interaction feedback

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript for type safety
- ESM module system throughout the stack
- Custom middleware for request logging and JSON body parsing
- Development and production build separation via esbuild

**Development Tooling**
- TSX for running TypeScript in development
- Esbuild for fast production builds with external package handling
- Vite plugins for Replit integration (runtime error overlay, cartographer, dev banner)

**Routing Strategy**
- API routes prefixed with `/api` for clear separation
- Static file serving through Vite in development
- Server-side rendering setup for HTML template injection

### Data Storage Solutions

**Database Configuration**
- Drizzle ORM as the type-safe database toolkit
- PostgreSQL as the database (via `@neondatabase/serverless` adapter)
- Schema-first approach with Drizzle-Zod integration for runtime validation
- Migration system configured via `drizzle-kit`

**Current Schema**
- Users table with UUID primary keys
- Username/password authentication fields
- Simple in-memory storage implementation (MemStorage) for development/testing
- Interface-based storage design (IStorage) for easy swapping between implementations

**Database Connection**
- Environment variable-based configuration (`DATABASE_URL`)
- Connection pooling through Neon serverless adapter
- Migration files stored in `/migrations` directory

### Authentication and Authorization

**Current Implementation**
- Basic user model with username/password fields
- Storage interface provides user lookup by ID and username
- Session management setup via `connect-pg-simple` for PostgreSQL session store
- Foundation laid for authentication but not yet fully implemented in routes

### Project Structure

**Monorepo Organization**
- `/client` - Frontend React application with Vite
- `/server` - Express backend with TypeScript
- `/shared` - Shared types and schemas (Drizzle, Zod)
- `/attached_assets` - Design guidelines and branding documents
- Path aliases configured for clean imports: `@/` (client), `@shared/` (shared), `@assets/` (assets)

**Component Organization**
- `/client/src/components/ui` - Shadcn UI component library
- `/client/src/pages` - Route-level page components
- `/client/src/hooks` - Custom React hooks (mobile detection, toast notifications)
- `/client/src/lib` - Utilities (cn, query client configuration)

## External Dependencies

### UI & Component Libraries
- **Radix UI** - Comprehensive suite of unstyled, accessible component primitives (accordion, dialog, dropdown, select, etc.)
- **Shadcn/ui** - Component system built on Radix UI with Tailwind styling
- **Lucide React** - Icon library for consistent iconography
- **React Icons** - Social media icons (Discord, Facebook, TikTok, Instagram)
- **Embla Carousel** - Touch-friendly carousel/slider component

### Styling & Design
- **Tailwind CSS** - Utility-first CSS framework with custom configuration
- **Class Variance Authority (CVA)** - Type-safe component variant management
- **clsx + tailwind-merge** - Utility for merging Tailwind classes efficiently
- **PostCSS + Autoprefixer** - CSS processing pipeline

### Data Management
- **TanStack Query (React Query)** - Async state management, caching, and data fetching
- **React Hook Form** - Performant form state management
- **Hookform Resolvers** - Validation resolvers for React Hook Form
- **Zod** - TypeScript-first schema validation
- **Drizzle-Zod** - Integration between Drizzle ORM and Zod

### Database & ORM
- **Drizzle ORM** - TypeScript ORM with SQL-like syntax
- **@neondatabase/serverless** - Neon PostgreSQL serverless driver
- **drizzle-kit** - CLI tool for migrations and schema management
- **connect-pg-simple** - PostgreSQL session store for Express

### Development Tools
- **Vite** - Next-generation frontend build tool
- **@vitejs/plugin-react** - Official React plugin for Vite
- **TSX** - TypeScript execution engine for development
- **esbuild** - Fast JavaScript/TypeScript bundler for production builds
- **@replit/vite-plugin-*** - Replit-specific development enhancements (runtime errors, cartographer, dev banner)

### Routing & Navigation
- **Wouter** - Minimalist routing library for React (lightweight alternative to React Router)

### Utilities
- **date-fns** - Modern JavaScript date utility library
- **nanoid** - Tiny, secure URL-friendly unique ID generator

### Design Guidelines Reference
The project includes comprehensive branding documentation defining:
- Museum/gallery aesthetic inspiration
- Color palette and typography system
- Spacing and layout principles
- Component design patterns
- Brand voice and messaging framework