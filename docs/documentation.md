# Dhansamuh Agent Dashboard Documentation

## Table of Contents
1. [Introduction](#introduction)
2. [Getting Started](#getting-started)
3. [Architecture Overview](#architecture-overview)
4. [Project Structure](#project-structure)
5. [Core Features](#core-features)
6. [Authentication & Authorization](#authentication--authorization)
7. [Data Models](#data-models)
8. [API Integration](#api-integration)
9. [UI Components](#ui-components)
10. [State Management](#state-management)
11. [Routing](#routing)
12. [Styling & Theming](#styling--theming)
13. [Development Workflow](#development-workflow)
14. [Deployment](#deployment)
15. [Troubleshooting](#troubleshooting)
16. [Best Practices](#best-practices)

## Introduction

The **Dhansamuh Agent Dashboard** is a web-based platform for managing committee-based financial groups (ROSCAs - Rotating Savings and Credit Associations). It provides agents with tools to manage committees, members, transactions, and customer service requests.

### Purpose

This dashboard enables agents to:
- Create and manage financial committees
- Track member participation and payments
- Process financial transactions
- Handle customer support tickets
- Monitor financial performance

### Target Users

- Financial agents
- Committee administrators
- Customer support representatives
- Financial managers

## Getting Started

### Prerequisites

- **Node.js**: v18 or higher
- **Package Manager**: pnpm (preferred) or npm
- **IDE**: Visual Studio Code (recommended)
- **Supabase Account**: For backend services

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd dhansamuh-agent-dashboard

# Install dependencies
pnpm install

# Create .env.local file with:
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Start development server
pnpm dev
```

The application will be available at `http://localhost:8080`

### First-time Setup

1. **Login**: Use your provided credentials to log in
2. **Dashboard Overview**: Familiarize yourself with the main dashboard
3. **Navigation**: Use the sidebar to access different sections

## Architecture Overview

### Tech Stack

#### Frontend
- **Framework**: React 18.3.1 with TypeScript
- **Build Tool**: Vite 5.4.1
- **Routing**: React Router DOM 6.26.2
- **State Management**: React Query + React Context
- **UI Components**: Shadcn UI (built on Radix UI)
- **Styling**: Tailwind CSS 3.4.11
- **Forms**: React Hook Form with Zod validation

#### Backend
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth
- **API**: Supabase REST API
- **Real-time**: Supabase Realtime

### Key Design Patterns

1. **Component-Based Architecture**: Modular UI components
2. **Container/Presentational Pattern**: Separation of data and presentation
3. **Context API**: For global state management
4. **Custom Hooks**: For reusable logic
5. **Render Props**: For component composition

## Project Structure

```
dhansamuh-agent-dashboard/
├── public/                  # Static assets
├── src/
│   ├── api/                 # API integration functions
│   ├── components/          # Reusable UI components
│   │   ├── auth/            # Authentication components
│   │   ├── committee/       # Committee-specific components
│   │   ├── dashboard/       # Dashboard components
│   │   ├── layout/          # Layout components
│   │   ├── members/         # Member management components
│   │   ├── notification/    # Notification components
│   │   ├── payments/        # Payment components
│   │   ├── requests/        # Request handling components
│   │   ├── service/         # Customer service components
│   │   ├── transactions/    # Transaction components
│   │   ├── ui/              # Base UI components (Shadcn)
│   │   └── utils/           # Utility components
│   ├── contexts/            # React contexts
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility libraries
│   ├── pages/               # Page components (routes)
│   ├── types/               # TypeScript type definitions
│   ├── App.tsx              # Main application component
│   ├── index.css            # Global CSS and Tailwind imports
│   └── main.tsx             # Application entry point
├── .env.local               # Environment variables (not in repo)
├── components.json          # Shadcn/ui configuration
├── package.json             # Dependencies and scripts
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite build configuration
```

### Key Directories Explained

#### `/src/api`
Contains all API integration functions organized by domain. Each file corresponds to a specific data entity and contains functions for CRUD operations.

#### `/src/components`
Houses all React components, organized by feature domain. The `ui` subdirectory contains base UI components from Shadcn UI.

#### `/src/contexts`
Contains React context providers for global state management.

#### `/src/hooks`
Custom React hooks for reusable logic across components.

#### `/src/pages`
Top-level page components that correspond to routes in the application.

#### `/src/types`
TypeScript type definitions for all data models used in the application.

## Core Features

### 1. Dashboard Overview

The dashboard provides a comprehensive overview of the system's status and key metrics.

**Key Components:**
- Summary statistics (committees, members, transactions)
- Recent activity feed
- Quick action buttons
- Performance charts

**Implementation:**
- Located in `src/pages/Index.tsx`
- Uses `DashboardPage` component from `src/components/dashboard/DashboardPage.tsx`

### 2. Committee Management

Allows agents to create, view, and manage financial committees.

**Key Features:**
- Committee creation and configuration
- Member assignment
- Financial tracking
- Status management

**Implementation:**
- Main page: `src/pages/Committee.tsx`
- Detail view: `src/pages/CommitteeDetails.tsx`
- Components in `src/components/committee/`
- Data model in `src/types/committee.ts`

### 3. Member Management

Provides tools for managing committee members.

**Key Features:**
- Member registration
- Profile management
- Committee assignment
- Activity tracking

**Implementation:**
- Main page: `src/pages/Members.tsx`
- Detail view: `src/pages/MemberDetail.tsx`
- Components in `src/components/members/`
- Data model in `src/types/member.ts`

### 4. Transaction Processing

Handles financial transactions within the system.

**Key Features:**
- Payment recording
- Transaction history
- Financial reporting
- Payment verification

**Implementation:**
- Main page: `src/pages/Transactions.tsx`
- Components in `src/components/transactions/`
- Data model in `src/types/transaction.ts`

### 5. Customer Service

Manages support tickets and customer inquiries.

**Key Features:**
- Ticket creation and tracking
- Status management
- Communication thread
- Priority handling

**Implementation:**
- Main page: `src/pages/Service.tsx`
- Components in `src/components/service/`
- Key component: `TicketDetail.tsx` for viewing and managing individual tickets
- Data model in `src/types/ticket.ts`

## Authentication & Authorization

### Authentication Flow

The application uses Supabase Auth for authentication with the following flow:

1. User enters credentials on the Login page
2. Credentials are validated against Supabase Auth
3. On successful authentication, a session is created
4. The AuthContext stores and provides the user session
5. Protected routes check for valid session

### Implementation Details

The AuthContext provides user authentication state throughout the application.
Protected routes ensure that only authenticated users can access certain pages.

### Role-Based Access Control

While not fully implemented in the current codebase, the system is designed to support role-based access control:

- User roles are stored in the user profile
- Components can conditionally render based on user roles
- API calls can include role checks

## Data Models

### Key Data Types

#### Committee

The Committee type represents a financial committee in the system.

- **id**: Unique identifier
- **committee_name**: Name of the committee
- **monthly_instalment**: Monthly payment amount
- **total_member**: Total number of members
- **current_month**: Current month of the committee cycle

#### Member

The Member type represents a user who can participate in committees.

- **id**: Unique identifier
- **firstName**, **lastName**: Member's name
- **email**: Contact email
- **status**: "active", "pending", or "inactive"
- **committees**: List of committees the member belongs to

#### Ticket

The Ticket type represents a customer support ticket.

- **id**: Unique identifier
- **title**, **description**: Ticket details
- **status**: "Open", "In Progress", "Resolved", or "Closed"
- **priority**: "Low", "Medium", "High", or "Urgent"
- **comments**: Communication thread on the ticket

## API Integration

### Supabase Integration

The application uses Supabase as its backend service, configured in `src/lib/supabase.ts`.

### API Layer Structure

The API layer is organized in the `src/api` directory, with separate files for each domain:

- `members.ts`: Member management
- `notifications.ts`: Notification handling
- `payments.ts`: Payment processing
- `requests.ts`: Service request management
- `tickets.ts`: Support ticket handling
- `transactions.ts`: Transaction processing

### React Query Integration

The application uses React Query (TanStack Query) for data fetching, caching, and state management.

Key benefits include automatic caching, background refetching, pagination support, and optimistic updates.

## UI Components

### Component Architecture

The UI is built using a layered component architecture:

1. **Base UI Components**: Shadcn UI components in `src/components/ui/`
2. **Feature Components**: Domain-specific components in respective directories
3. **Page Components**: Top-level components in `src/pages/`

### Key UI Components

#### Layout Components

- **AppLayout**: Main application layout with sidebar and topbar
- **Sidebar**: Navigation sidebar
- **TopBar**: Top navigation bar

#### Service Components

- **TicketList**: Displays list of support tickets
- **TicketDetail**: Detailed view of a support ticket

### Shadcn UI Integration

The application uses Shadcn UI, a collection of reusable components built on top of Radix UI primitives.

Key components include Button, Card, Dialog, Form, Input, Select, Tabs, and Toast.

## State Management

### State Management Strategy

The application uses a hybrid approach to state management:

1. **Server State**: React Query (TanStack Query)
2. **Global UI State**: React Context API
3. **Component State**: React's useState and useReducer
4. **Form State**: React Hook Form

### Context API for Global State

React Context is used for global UI state:

1. **AuthContext**: Authentication state
2. **ThemeContext**: Theme preferences

## Routing

### React Router Setup

The application uses React Router DOM for routing.

### Route Structure

The application has the following route structure:

- `/login`: Authentication page
- `/`: Dashboard home
- `/committee`: Committee management
- `/committees/:id`: Committee details
- `/members`: Member management
- `/members/:id`: Member details
- `/transactions`: Transaction history
- `/service`: Customer service
- `/requests`: Service requests
- `/notifications`: Notifications
- `/profile`: User profile

## Styling & Theming

### Tailwind CSS Integration

The application uses Tailwind CSS for styling, configured in `tailwind.config.ts`.

### CSS Variables for Theming

The application uses CSS variables for theming, defined in `src/index.css`.

### Theme Context

The application uses a ThemeContext for theme management, supporting both light and dark modes.

## Development Workflow

### Available Scripts

- `pnpm dev`: Start development server
- `pnpm build`: Production build
- `pnpm build:dev`: Development build
- `pnpm lint`: Run linting
- `pnpm preview`: Preview production build

### Git Workflow

1. **Branch Naming Convention**: feature/, bugfix/, hotfix/, refactor/, docs/
2. **Commit Message Format**: [type]: description
3. **Pull Request Process**: Create PR, request review, address comments, merge after approval

## Deployment

### Build Process

The build process compiles TypeScript, bundles modules with Vite, optimizes assets, and generates production-ready files in `dist/`.

### Deployment Environments

#### Staging
- URL: https://staging.dhansamuh.com
- Automatically deployed from the `develop` branch

#### Production
- URL: https://agent.dhansamuh.com
- Manually deployed from the `main` branch

## Troubleshooting

### Common Issues and Solutions

#### 1. Authentication Issues

**Solutions:**
- Check Supabase URL and anon key in `.env.local`
- Verify user exists in Supabase Auth
- Check browser console for auth errors

#### 2. API Connection Issues

**Solutions:**
- Verify Supabase connection
- Check network tab for failed requests
- Ensure correct API endpoints

#### 3. Build Failures

**Solutions:**
- Run `pnpm lint` to identify issues
- Check TypeScript errors with `tsc --noEmit`
- Clear node_modules and reinstall dependencies

## Best Practices

### Code Organization

- Group files by feature/domain
- Keep related files close together
- Use consistent naming conventions
- Limit file size (< 300 lines recommended)

### Performance Optimization

- Use React's memoization hooks (useMemo, useCallback)
- Avoid unnecessary re-renders
- Use proper dependency arrays in hooks
- Implement virtualization for long lists

### Accessibility

- Use proper semantic HTML elements
- Provide proper ARIA attributes when needed
- Ensure keyboard navigation works
- Test with screen readers

### Security Best Practices

- Use Supabase Auth for secure authentication
- Validate all user inputs
- Never commit sensitive information
- Use environment variables for secrets

---

Last Updated: July 22, 2025  
Contact: tech@dhansamuh.com