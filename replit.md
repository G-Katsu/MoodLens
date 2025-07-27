# Room Mood Analyzer

## Overview

The Room Mood Analyzer is a React-based web application that uses your device's camera to analyze spaces and provide insights about how they affect your mental state and productivity. The app captures a moment from your camera and examines visual elements like colors, lighting, and complexity to generate mood analysis scores and recommendations.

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

- **ImageAnalyzer**: Processes video frames to extract visual data (color temperature, brightness, visual complexity, dominant colors)
- **MoodAnalyzer**: Converts visual data into psychological insights and mood scores
- **Camera Integration**: Uses WebRTC MediaDevices API for camera access

### UI Components

- **CameraCapture**: Handles camera permissions and video stream management
- **AnalysisResults**: Displays mood scores, psychological factors, and recommendations
- **LoadingState**: Provides feedback during analysis processing

### Analysis Features

The app generates four key mood scores:
- **Energy**: How stimulating and energizing the environment is
- **Focus**: How conducive it is to concentrated work
- **Creativity**: How inspiring it is for brainstorming
- **Relaxation**: How calming and restful the space feels

## Data Flow

1. **Camera Activation**: User grants camera permission and video stream starts
2. **Image Capture**: Current video frame is captured to HTML5 Canvas
3. **Visual Analysis**: ImageAnalyzer processes pixel data to extract visual properties
4. **Mood Analysis**: MoodAnalyzer applies psychological algorithms to generate insights
5. **Results Display**: Scores, descriptions, and recommendations are presented to user
6. **New Analysis**: User can reset and analyze different spaces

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
- **WebRTC**: For camera access via getUserMedia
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
3. **Responsive Design**: Mobile-first approach with camera access optimized for mobile devices
4. **Type Safety**: Full TypeScript coverage with shared schemas between client and server
5. **Component Architecture**: Modular, reusable components with clear separation of concerns

The application prioritizes user privacy by performing all analysis locally, requires no internet connection for core functionality, and provides immediate results without data transmission.