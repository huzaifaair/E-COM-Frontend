# E-com Frontend

A modern, neon-themed e-commerce frontend application built with Next.js, featuring advanced prediction capabilities, admin analytics, user authentication, and interactive dashboards.

## Project Overview

This application provides a comprehensive e-commerce platform frontend with the following key features:
- User authentication and registration
- Product prediction and analytics
- Admin dashboard with user management and analytics
- Interactive charts and data visualization
- Neon-themed UI components with animations
- File upload and image preview functionality
- Performance monitoring and FPS tracking

## Tech Stack

### Frontend Framework
- **Next.js 14** - React framework for production
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript

### Styling & UI
- **Tailwind CSS 4** - Utility-first CSS framework
- **SCSS** - Custom styling with neon theme
- **Framer Motion** - Animation library
- **GSAP** - Advanced animations
- **Three.js & React Three Fiber** - 3D graphics and effects

### State Management & Data
- **Zustand** - Lightweight state management
- **TanStack React Query** - Data fetching and caching
- **Axios** - HTTP client
- **Zod** - Schema validation

### Charts & Visualization
- **Chart.js** - Chart library
- **Recharts** - React chart library
- **Victory** - Additional chart components

### Development Tools
- **Jest** - Testing framework
- **ESLint** - Code linting
- **TypeScript** - Type checking

## Prerequisites

- Node.js (version 18 or higher)
- npm, yarn, pnpm, or bun

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecom-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.local` and configure your API endpoints and secrets

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code linting
- `npm run test` - Run Jest tests

## Project Structure

```
src/
├── app/                 # Next.js app router pages
│   ├── admin/          # Admin dashboard pages
│   ├── auth/           # Authentication pages
│   ├── dashboard/      # User dashboard
│   └── history/        # Prediction history
├── components/         # Reusable UI components
│   ├── neon/          # Neon-themed components
│   ├── charts/        # Chart components
│   └── effects/       # Visual effects
├── hooks/             # Custom React hooks
├── services/          # API service functions
├── stores/            # Zustand state stores
├── styles/            # SCSS stylesheets
├── types/             # TypeScript type definitions
└── utils/             # Utility functions
```

## Features

- **Authentication**: Secure login and registration system
- **Predictions**: AI-powered product predictions with history tracking
- **Admin Panel**: User management and analytics dashboard
- **Responsive Design**: Mobile-first approach with neon aesthetics
- **Real-time Updates**: Live data fetching and state management
- **Performance Monitoring**: Built-in FPS and performance tracking
- **File Upload**: Drag-and-drop file upload with preview
- **Interactive Charts**: Multiple chart types for data visualization

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `npm run test`
5. Run linting: `npm run lint`
6. Submit a pull request

## License

This project is private and proprietary.
