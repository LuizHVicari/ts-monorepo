# Web App

A modern Next.js 15 application featuring authentication functionality and a comprehensive design system.

## Features

- **🔐 Authentication System**: Complete sign-up and sign-in flows with form validation
- **🎨 Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **⚡ Performance**: Next.js 15 with App Router and Turbopack for fast development
- **🏗️ Clean Architecture**: Domain-driven design with clear separation of concerns
- **📱 Responsive Design**: Mobile-first approach with responsive layouts
- **🔧 Form Handling**: React Hook Form with Zod schema validation
- **🎯 Type Safety**: Full TypeScript coverage

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **UI**: React 19 + shadcn/ui components
- **Styling**: Tailwind CSS v4
- **Forms**: React Hook Form + Zod validation
- **State Management**: TanStack Query
- **Icons**: Lucide React
- **Theming**: next-themes for dark/light mode

## Getting Started

### Prerequisites

- Node.js >= 20
- PNPM 10.4.1+

### Development

```bash
# Install dependencies (from monorepo root)
pnpm install

# Start development server
pnpm dev

# Or run specifically for web app
cd apps/web
pnpm dev
```

### Building

```bash
# Build the application
pnpm build

# Start production server
pnpm start
```

## Available Scripts

- `pnpm dev` - Start development server with Turbopack
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm lint:fix` - Fix ESLint issues automatically
- `pnpm typecheck` - Run TypeScript type checking

## Project Structure

```
apps/web/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication routes
│   │   ├── sign-in/       # Sign-in page
│   │   └── sign-up/       # Sign-up page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── src/                   # Source code
│   ├── domain/            # Domain layer
│   │   ├── schemas/       # Zod schemas
│   │   └── types/         # TypeScript types
│   ├── infrastructure/    # Infrastructure layer
│   │   └── container/     # Dependency injection
│   └── presentation/      # Presentation layer
│       ├── hooks/         # Custom hooks
│       ├── screens/       # Screen components
│       └── view-models/   # View model hooks
└── components/            # App-specific components
```

## Architecture

The application follows **Clean Architecture** principles:

- **Domain Layer**: Contains business logic, types, and schemas
- **Infrastructure Layer**: Handles external dependencies and services
- **Presentation Layer**: UI components, hooks, and view models

## Authentication

The app includes a complete authentication system:

- **Sign Up**: User registration with email and password
- **Sign In**: User login functionality
- **Form Validation**: Real-time validation using Zod schemas
- **Error Handling**: User-friendly error messages

## UI Components

All UI components are imported from the shared `@workspace/ui` package, which includes:

- Form components (inputs, buttons, cards)
- Layout components (stacks, containers)
- Atomic design components (atoms, molecules, organisms)

## Development

This app is part of a Turborepo monorepo. Changes to the UI package will automatically hot-reload in the development server.