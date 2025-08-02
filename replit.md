# ZenQuote - Random Quote Generator

## Overview

ZenQuote is a modern, minimalistic random quote generator application built as a full-stack web application. The project serves inspirational quotes through a clean, card-based UI with smooth animations and interactive features. Users can fetch random quotes, submit their own quotes, copy quotes to clipboard, share quotes on Twitter, and browse a gallery of recent quotes. The application features both light and dark themes, auto-refresh functionality, and responsive design optimized for all devices.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built using React with TypeScript, leveraging Vite as the build tool for fast development and optimized production builds. The UI framework is based on shadcn/ui components with Radix UI primitives, providing accessible and customizable components. Styling is handled through Tailwind CSS with CSS variables for theme support, enabling seamless light/dark mode switching.

**Key Frontend Decisions:**
- **React with TypeScript**: Chosen for type safety, component reusability, and robust development experience
- **Vite**: Selected over Create React App for faster builds and better development performance
- **shadcn/ui + Radix UI**: Provides accessible, well-tested components while maintaining design flexibility
- **Tailwind CSS**: Utility-first approach for rapid UI development and consistent design system
- **Framer Motion**: Handles smooth animations and transitions for quote changes and UI interactions
- **TanStack Query**: Manages server state, caching, and API interactions with built-in loading and error states

### Backend Architecture
The server is built with Express.js using TypeScript and follows a RESTful API design. The application uses an in-memory storage system for development with a clear interface that can be easily swapped for database integration.

**Key Backend Decisions:**
- **Express.js**: Lightweight and flexible web framework suitable for API development
- **TypeScript**: Ensures type safety across the entire application stack
- **RESTful API Design**: Clear, predictable endpoints following REST conventions
- **Interface-based Storage**: `IStorage` interface allows easy switching between storage implementations
- **Modular Route Structure**: Clean separation of concerns with dedicated route handlers

### Data Storage Solutions
Currently implements in-memory storage with predefined quotes for development. The system is designed with database integration in mind through the storage interface pattern.

**Storage Design:**
- **Memory Storage**: Fast development iteration with pre-seeded quote data
- **Interface Pattern**: `IStorage` interface abstracts storage implementation details
- **Drizzle ORM Ready**: Configuration exists for PostgreSQL integration via Drizzle ORM
- **Schema Definition**: Shared schema types ensure consistency between client and server

### Authentication and Authorization
The current implementation does not include user authentication, operating as an open platform where anyone can submit quotes. The architecture supports future authentication integration through middleware patterns.

### API Structure
The REST API provides comprehensive quote management functionality:

**Quote Endpoints:**
- `GET /api/quotes` - Retrieve all quotes with sorting
- `GET /api/quotes/random` - Fetch a random quote
- `GET /api/quotes/recent` - Get recently added quotes with limit parameter
- `POST /api/quotes` - Submit new quotes with validation

**API Design Principles:**
- Consistent error handling with proper HTTP status codes
- Request/response validation using Zod schemas
- JSON-based communication with proper Content-Type headers
- Query parameter support for filtering and limiting results

## External Dependencies

### Core Framework Dependencies
- **React 18**: Frontend framework for component-based UI development
- **Express.js**: Backend web framework for API server
- **TypeScript**: Type system for both frontend and backend code
- **Vite**: Build tool and development server for frontend

### UI and Styling Dependencies
- **shadcn/ui**: Component library built on Radix UI primitives
- **Radix UI**: Accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Framer Motion**: Animation library for smooth UI transitions
- **Lucide React**: Icon library for consistent iconography

### Data Management Dependencies
- **TanStack Query**: Server state management and data fetching
- **Drizzle ORM**: Type-safe ORM for database operations (configured but not actively used)
- **Zod**: Schema validation for API requests and responses
- **React Hook Form**: Form state management with validation

### Development and Build Dependencies
- **Vite Plugins**: Runtime error overlay and development tools
- **PostCSS**: CSS processing with Autoprefixer
- **ESBuild**: Fast JavaScript bundler for production builds

### Database and Storage
- **Neon Database**: Serverless PostgreSQL provider (configured for future use)
- **Connect PG Simple**: PostgreSQL session store for Express

### Additional Utilities
- **date-fns**: Date manipulation and formatting
- **clsx + class-variance-authority**: Conditional CSS class management
- **next-themes**: Theme management for light/dark mode support

The application is structured to support easy migration from in-memory storage to PostgreSQL when needed, with all necessary database configuration already in place.