# Room Mood Analyzer

## Overview

The Room Mood Analyzer is a React-based web application that uses uploaded images to analyze spaces and provide insights about how they affect your mental state and productivity. The app accepts image uploads and examines visual elements like colors, lighting, and complexity to generate mood analysis scores and recommendations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The application uses a modern React stack with TypeScript:

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: Shadcn/ui components built on Radix UI primitives
- **State Management**: React Query (TanStack Query) for server state
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod resolvers

### Backend Architecture

The backend is built with Express.js and follows a simple REST API pattern:

- **Framework**: Express.js with TypeScript
- **Build Process**: ESBuild for production bundling
- **Development**: tsx for TypeScript execution
- **Architecture**: Modular structure with separate routes and storage layers

### Data Storage Solutions

The application currently uses in-memory storage but is configured for PostgreSQL:

- **Development**: MemStorage class for in-memory data persistence
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **Migration Management**: Drizzle Kit for schema migrations
- **Database Provider**: Neon Database (serverless PostgreSQL)

## Key Components

### Image Analysis Engine

The core functionality revolves around client-side image analysis:

- **ImageAnalyzer**: Processes uploaded images to extract visual data (color temperature, brightness, visual complexity, dominant colors)
- **MoodAnalyzer**: Converts visual data into psychological insights and mood scores
- **Image Upload**: Uses HTML5 File API for image file handling and processing

### UI Components

- **ImageUpload**: Handles file selection and image upload for room analysis
- **AnalysisResults**: Displays mood scores, psychological factors, and recommendations
- **LoadingState**: Provides feedback during analysis processing

### Analysis Features

The app generates four key mood scores:
- **Energy**: How stimulating and energizing the environment is
- **Focus**: How conducive it is to concentrated work
- **Creativity**: How inspiring it is for brainstorming
- **Relaxation**: How calming and restful the space feels

## Data Flow

1. **Image Upload**: User selects and uploads an image file from their device
2. **Image Processing**: Uploaded image is loaded into HTML5 Canvas for analysis
3. **Visual Analysis**: ImageAnalyzer processes pixel data to extract visual properties
4. **Mood Analysis**: MoodAnalyzer applies psychological algorithms to generate insights
5. **Results Display**: Scores, descriptions, and recommendations are presented to user
6. **New Analysis**: User can upload and analyze different room images

## External Dependencies

### Frontend Dependencies

- **UI Framework**: React ecosystem (React, React DOM, React Query)
- **UI Components**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS, class-variance-authority for component variants
- **Utilities**: date-fns for date handling, clsx for conditional classes
- **Icons**: Lucide React for consistent iconography

### Backend Dependencies

- **Server**: Express.js for HTTP server
- **Database**: Drizzle ORM with PostgreSQL dialect
- **Session Management**: connect-pg-simple for PostgreSQL session store
- **Validation**: Zod for runtime type checking
- **Development**: tsx for TypeScript execution

### Analysis Dependencies

All image analysis is performed client-side using:
- **Canvas API**: For image data extraction and processing
- **File API**: For handling image uploads and file processing
- **Color Analysis**: Custom algorithms for color temperature and complexity calculation

## Deployment Strategy

### Development Environment

- **Dev Server**: Vite development server with HMR
- **Backend**: tsx with hot reloading
- **Database**: Drizzle Kit for schema management

### Production Build

- **Frontend**: Vite builds optimized static assets to `dist/public`
- **Backend**: ESBuild bundles server code to `dist/index.js`
- **Deployment**: Single Node.js process serving both API and static files
- **Database**: PostgreSQL with connection via DATABASE_URL environment variable

### Key Architectural Decisions

1. **Client-Side Analysis**: All image processing happens locally for privacy and performance
2. **No External APIs**: Self-contained analysis algorithms based on environmental psychology research
3. **Responsive Design**: Mobile-first approach with image upload optimized for all devices
4. **Type Safety**: Full TypeScript coverage with shared schemas between client and server
5. **Component Architecture**: Modular, reusable components with clear separation of concerns

The application prioritizes user privacy by performing all analysis locally, requires no internet connection for core functionality, and provides immediate results without data transmission. Users can upload images from their device gallery or take new photos for analysis.

## Recent Changes (January 2025)

### User-Friendly Language Update
- **Simplified Language**: Removed technical jargon (CCT, lux, luminance) and replaced with everyday language
- **User-Friendly Descriptions**: 
  - Energy: "Bright, cool lighting makes this space feel energizing" instead of technical terminology
  - Focus: "Great lighting and clean space make it easy to concentrate" instead of cognitive load theory
  - Creativity: "Lots of visual interest and warm lighting create an inspiring atmosphere" instead of divergent thinking research
  - Relaxation: "Perfect chill vibes with soft, warm lighting" instead of stress physiology terms
- **Neutral Disclaimers**: Simple "Results are for reference only" messaging without over-emphasizing entertainment
- **Casual Recommendations**: Simplified suggestions like "Add More Light" and "Declutter Your Space"
- **Accessible Factor Names**: Changed psychological factors to casual terms like "Sleep Rhythm", "Wake Up Vibes", "Brain Overload", "Chill Mode"
- **Clean Interface**: Removed privacy/tracking statements to focus on core functionality

### Image Cropping and Advertisement Integration
- **Full Image Display**: Users can now see their full photo before analysis instead of auto-fitted preview
- **Crop Selection**: Added interactive square crop tool for selecting specific room areas to analyze
- **Drag and Resize**: Users can drag the crop area around and resize it from the corner handle
- **Advertisement Spaces**: Added placeholder ad spaces throughout the app (top banner, within crop component, bottom banner)
- **File Validation**: Confirmed 10MB limit for JPG, PNG, WebP files is correctly implemented