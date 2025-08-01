# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Development Commands

- **Development**: `pnpm dev` - Starts all apps in development mode using Turbo
- **Build**: `pnpm build` - Builds all packages and apps
- **Lint**: `pnpm lint` - Runs linting across all packages
- **Format**: `pnpm format` - Formats code using Prettier

### App-specific commands (run from apps/web):
- `pnpm typecheck` - Type checking for the web app
- `pnpm lint:fix` - Auto-fix linting issues

### UI Package commands (run from packages/ui):
- `pnpm lint` - Lint the UI package specifically

## Architecture Overview

This is a **Turborepo monorepo** using **PNPM workspaces** with the following structure:

### Apps
- **web**: Next.js 15 application using React 19 and Turbopack for development
  - Located in `apps/web/`
  - Uses App Router architecture
  - Imports UI components from `@workspace/ui`

### Packages
- **ui**: Shared shadcn/ui component library
  - Located in `packages/ui/`
  - Built on Radix UI primitives with Tailwind CSS
  - Components exported via barrel exports in package.json
  - Uses "new-york" style variant
  
- **eslint-config**: Shared ESLint configurations
  - Provides `base.js`, `next.js`, and `react-internal.js` configs
  
- **typescript-config**: Shared TypeScript configurations
  - Provides `base.json`, `nextjs.json`, and `react-library.json` configs

### Key Technologies
- **Turborepo**: Monorepo orchestration with intelligent caching
- **Next.js 15**: React framework with App Router
- **React 19**: Latest React version
- **Tailwind CSS v4**: Utility-first CSS framework
- **shadcn/ui**: Component system built on Radix UI
- **PNPM**: Fast, disk space efficient package manager
- **TypeScript**: Type safety across all packages

### Component Architecture (Atomic Design)

This project follows **Atomic Design principles**:

- **Atoms, Molecules, Organisms, Templates**: Created in `packages/ui/src/components/`
- **Screens/Pages**: Created at the app level in `apps/web/`

**Component Structure**:
- Each component has its own folder using **kebab-case** naming
- Main component defined in `index.tsx` inside the folder
- Example: `packages/ui/src/components/my-button/index.tsx`

### Adding shadcn/ui Components
Use the shadcn CLI to add components to the UI package:
```bash
pnpm dlx shadcn@latest add [component-name] -c apps/web
```
This places components in `packages/ui/src/components/` and they're imported as `@workspace/ui/components/[component-name]`.

### Workspace Dependencies
- Packages reference each other using `workspace:*` protocol
- UI components are consumed in the web app via `@workspace/ui/components/*`
- Shared configs are consumed via `@workspace/eslint-config` and `@workspace/typescript-config`

## Node.js Requirements
- Node.js >= 20 required
- PNPM 10.4.1+ as package manager

## Development Guidelines

### TypeScript Standards
- **Explicit Return Types**: All functions and methods must declare explicit return types
- **Type Declaration**: Create dedicated type declarations instead of inline `ReturnType<T>` patterns
- **Parameter Types**: Use `ReturnType<T>` utility type for parameters when referencing function return types

### Code Quality
- **Automated Linting**: Run `pnpm lint -- --fix` to resolve auto-fixable issues
- **Manual Review**: Non-critical linting violations can be addressed during code review cycles
- **Build Validation**: Ensure `pnpm build` passes before committing changes