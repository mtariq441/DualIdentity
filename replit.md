# Vienna Tourism & Education Experience Platform

## Overview

This is a full-stack web application for a Vienna-based tourism and education company that offers experiential learning programs. The platform showcases "dual greatness" experiences combining Vienna's historical leadership heritage with modern sustainability initiatives. It targets two main audiences: companies/conferences seeking leadership development and schools/youth groups focused on sustainability education.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and API interactions
- **UI Components**: Radix UI primitives with custom theming supporting dual brand identity (primary blue for leadership, urban green for sustainability)
- **Animations**: Framer Motion for smooth page transitions and interactive elements

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for contact inquiries and newsletter subscriptions
- **Storage Interface**: Abstract storage layer with in-memory implementation (designed for future database integration)
- **Development Setup**: Integrated Vite development server with Express for seamless full-stack development

### Data Storage Solutions
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: PostgreSQL (via Neon serverless) with connection pooling
- **Schema**: Three main entities - users (authentication), contact inquiries (form submissions), and newsletter subscriptions
- **Migrations**: Drizzle Kit for database schema management

### Authentication and Authorization
- **Current State**: Basic user schema defined but no active authentication implementation
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Architecture**: Prepared for future authentication implementation with user table and password storage

### Component Architecture
- **Design System**: Premium, elegant styling inspired by luxury travel (Jacada) and thought leadership (TEDx)
- **Dual Identity**: Visual distinction between "Personal Greatness" (leadership) and "Urban Greatness" (sustainability) using color coding
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Accessibility**: ARIA labels and semantic HTML structure

## External Dependencies

### Core Framework Dependencies
- **Vite**: Build tool and development server with React plugin
- **Express.js**: Web framework for API routes and static file serving
- **TypeScript**: Type safety across frontend and backend

### Database and ORM
- **@neondatabase/serverless**: Serverless PostgreSQL connection
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-zod**: Schema validation integration

### UI and Styling
- **@radix-ui/***: Comprehensive primitive component library for accessibility
- **tailwindcss**: Utility-first CSS framework
- **framer-motion**: Animation library for interactive elements
- **class-variance-authority**: Component variant management

### Form Handling and Validation
- **react-hook-form**: Form state management and validation
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation for API endpoints

### Development Tools
- **Replit Integration**: Custom Vite plugins for Replit environment support
- **PostCSS**: CSS processing with Tailwind CSS integration
- **esbuild**: Fast JavaScript bundler for production builds

### Font Integration
- **Google Fonts**: Inter (sans-serif), Playfair Display (serif) for typography hierarchy
- **Font Loading**: Optimized font loading with preconnect hints