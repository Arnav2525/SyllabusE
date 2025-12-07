# Syllabus Extractor

## Overview

Syllabus Extractor is an AI-powered web application that analyzes academic syllabi and extracts structured information from uploaded PDF files or pasted text. The application uses OpenAI's GPT-5 model to intelligently parse syllabus content and organize it into categories including instructor information, office hours, grading breakdowns, major deadlines, weekly topics, and course policies.

The application features a modern, polished interface inspired by Notion and Linear design principles, with a nostalgic aesthetic using purple and blue color schemes on a dark background.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast Hot Module Replacement (HMR)
- Wouter for lightweight client-side routing
- React Query (@tanstack/react-query) for server state management and API caching

**UI Component System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Class Variance Authority (CVA) for managing component variants
- Custom theming system with CSS variables for colors and spacing

**Design System**
- Dark mode as default theme
- Custom color palette featuring Deep Purple (#6B46C1), Electric Blue (#3B82F6), and Rich Black (#0F0F0F)
- Typography using Inter/DM Sans for body text and Space Grotesk/Outfit for headings
- Consistent spacing scale and border radius conventions defined in Tailwind config

**File Upload & Processing**
- Dual input methods: PDF file upload (drag-and-drop or file picker) and direct text paste
- Client-side file validation (PDF only, 10MB limit)
- Form data submission via multipart/form-data for file uploads

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- Custom request logging middleware with timestamp formatting
- HTTP server using Node's native `http` module

**API Design**
- RESTful endpoint pattern (`/api/extract`)
- Single POST endpoint accepting either PDF files or raw text
- Multer middleware for handling multipart form data and file uploads
- File size limit: 10MB
- File type validation: PDF only

**PDF Processing**
- pdf-parse library for extracting text content from PDF buffers
- Server-side text extraction before AI analysis

**AI Integration**
- OpenAI GPT-5 API for syllabus content analysis
- Structured JSON output using OpenAI's response_format parameter
- Custom system prompt designed to extract specific syllabus sections
- Error handling for missing API credentials and failed AI requests

**Data Validation**
- Zod schemas for runtime type validation
- Strict typing between frontend and backend using shared schema definitions
- Response validation to ensure AI output matches expected structure

### Database & Storage

**Current Implementation**
- In-memory storage implementation for user data (MemStorage class)
- No persistent database currently configured
- Database configuration present (Drizzle ORM with PostgreSQL) but not actively used for core functionality

**Database Setup (Configured but Inactive)**
- Drizzle ORM as the database toolkit
- PostgreSQL dialect configured
- Migration support with schema defined in `shared/schema.ts`
- Connection via `DATABASE_URL` environment variable

### Build & Deployment

**Build Process**
- Custom build script using esbuild for server bundling
- Vite for client-side bundling with code splitting
- Server dependencies bundled to reduce syscalls and improve cold start times
- Allowlist for specific dependencies to bundle (OpenAI, Express, Drizzle, etc.)
- External dependencies for native modules and dev tools

**Development Environment**
- Separate dev and production modes
- TSX for running TypeScript server code in development
- Development-only Replit plugins (cartographer, dev banner, runtime error overlay)
- Static file serving from `dist/public` in production

**Module System**
- ES Modules throughout the codebase
- Path aliases configured for clean imports (@/, @shared/, @assets/)
- TypeScript with strict mode enabled

## External Dependencies

### AI Services
- **OpenAI API**: GPT-5 model for natural language processing and syllabus analysis
  - Requires `OPENAI_API_KEY` environment variable
  - Structured JSON output for predictable parsing
  - 4096 token completion limit

### Third-Party Libraries

**Frontend**
- React Query for API state management
- Radix UI for accessible component primitives (accordion, dialog, dropdown, etc.)
- React Hook Form with Zod resolvers for form validation
- Lucide React for icons
- date-fns for date formatting

**Backend**
- Express for HTTP server
- Multer for file upload handling
- pdf-parse for PDF text extraction
- Drizzle ORM for database operations (configured)
- connect-pg-simple for PostgreSQL session store (configured)

**Development Tools**
- Vite with React plugin
- esbuild for server bundling
- TypeScript compiler
- Tailwind CSS with PostCSS
- Replit-specific development plugins

### Environment Variables
- `OPENAI_API_KEY`: Required for AI-powered syllabus analysis
- `DATABASE_URL`: PostgreSQL connection string (configured but optional for core functionality)
- `NODE_ENV`: Environment mode (development/production)