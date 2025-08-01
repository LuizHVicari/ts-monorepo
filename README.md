# shadcn/ui Monorepo

A modern full-stack monorepo built with Next.js 15, React 19, and a comprehensive design system powered by shadcn/ui components.

## Features

- **🎨 Design System**: Comprehensive UI component library built on shadcn/ui and Radix UI primitives
- **🏗️ Atomic Design**: Components organized following atomic design principles (atoms, molecules, organisms, templates)
- **🔐 Authentication**: Complete authentication system with sign-up and sign-in forms
- **⚡ Performance**: Turborepo for intelligent build caching and parallel execution
- **🔧 Developer Experience**: Hot reloading, TypeScript, ESLint, and Prettier configured out of the box
- **📱 Responsive**: Mobile-first design with Tailwind CSS v4

## Tech Stack

- **Framework**: Next.js 15 with App Router and Turbopack
- **UI Library**: React 19 with shadcn/ui components
- **Styling**: Tailwind CSS v4
- **Package Manager**: PNPM with workspaces
- **Build System**: Turborepo
- **Type Safety**: TypeScript across all packages
- **Form Handling**: React Hook Form with Zod validation

## Quick Start

### Prerequisites

- Node.js >= 20
- PNPM 10.4.1+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd next-monorepo

# Install dependencies
pnpm install
```

### Development

```bash
# Start all apps in development mode
pnpm dev

# Build all packages and apps
pnpm build

# Run linting across all packages
pnpm lint

# Format code
pnpm format
```

## Project Structure

This monorepo uses **Turborepo** with **PNPM workspaces**:

### Apps
- **web**: Next.js 15 application with authentication features

### Packages
- **ui**: Shared component library with shadcn/ui components
- **eslint-config**: Shared ESLint configurations
- **typescript-config**: Shared TypeScript configurations

## Adding Components

Use the shadcn CLI to add new components:

```bash
pnpm dlx shadcn@latest add [component-name] -c apps/web
```

Components are automatically added to the UI package and can be imported as:
```tsx
import { ComponentName } from "@workspace/ui/components/component-name"
```

## Scripts

- `pnpm dev` - Start development servers
- `pnpm build` - Build all packages and apps
- `pnpm lint` - Run linting
- `pnpm format` - Format code with Prettier

## Contributing

1. Create a feature branch
2. Make your changes following the existing code style
3. Run `pnpm lint` and `pnpm build` to ensure everything works
4. Submit a pull request
