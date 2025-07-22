# Dhansamuh Agent Dashboard

A comprehensive web application for managing committee-based financial groups (ROSCAs - Rotating Savings and Credit Associations).

![Dhansamuh Dashboard](public/dashboard-preview.png)

## Overview

The Dhansamuh Agent Dashboard is a modern web platform that enables financial agents to manage committees, track member participation, process transactions, and handle customer support requests. Built with React, TypeScript, and Supabase, it provides a robust solution for ROSCA management.

## Features

- **Committee Management**: Create, configure, and track financial committees
- **Member Management**: Register members, manage profiles, and track participation
- **Transaction Processing**: Record payments, view history, and generate reports
- **Customer Service**: Handle support tickets with priority-based workflow
- **Real-time Updates**: Get instant notifications on important events
- **Dark/Light Mode**: Choose your preferred theme for better usability
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

### Frontend
- **Framework**: React 18.3.1 with TypeScript
- **Build Tool**: Vite 5.4.1
- **Routing**: React Router DOM 6.26.2
- **State Management**: TanStack Query (React Query) + React Context
- **UI Components**: Shadcn UI (built on Radix UI)
- **Styling**: Tailwind CSS 3.4.11
- **Forms**: React Hook Form with Zod validation

### Backend
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth
- **API**: Supabase REST API
- **Real-time**: Supabase Realtime

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- pnpm (preferred) or npm
- Supabase account access
- IDE (VS Code recommended)

### Local Environment Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd dhansamuh-agent-dashboard
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Configure environment variables**
Create `.env.local`:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Start development server**
```bash
pnpm dev
```

The application will be available at `http://localhost:8080`

## Project Structure

```
dhansamuh-agent-dashboard/
├── public/                  # Static assets
├── src/
│   ├── api/                 # API integration functions
│   │   ├── members.ts       # Member-related API calls
│   │   ├── notifications.ts # Notification API
│   │   ├── payments.ts      # Payment processing API
│   │   ├── requests.ts      # Service request API
│   │   ├── tickets.ts       # Support ticket API
│   │   └── transactions.ts  # Transaction API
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
│   │   ├── AuthContext.tsx  # Authentication context
│   │   └── ThemeContext.tsx # Theme management context
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility libraries
│   ├── pages/               # Page components (routes)
│   ├── types/               # TypeScript type definitions
│   ├── App.tsx              # Main application component
│   ├── index.css            # Global CSS and Tailwind imports
│   └── main.tsx             # Application entry point
├── docs/                    # Documentation
├── .env.local               # Environment variables (not in repo)
├── components.json          # Shadcn/ui configuration
├── package.json             # Dependencies and scripts
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite build configuration
```

## Key Pages

- **Dashboard** (`/`): Overview with key metrics and recent activity
- **Committees** (`/committee`): Committee management interface
- **Committee Details** (`/committees/:id`): Detailed view of a specific committee
- **Members** (`/members`): Member management interface
- **Member Details** (`/members/:id`): Detailed view of a specific member
- **Transactions** (`/transactions`): Transaction history and management
- **Service** (`/service`): Customer support ticket management
- **Requests** (`/requests`): Service request handling
- **Notifications** (`/notifications`): System notifications
- **Profile** (`/profile`): User profile management

## Available Scripts

- `pnpm dev`: Start development server
- `pnpm build`: Production build
- `pnpm build:dev`: Development build
- `pnpm lint`: Run linting
- `pnpm preview`: Preview production build

## Deployment

### Staging
- URL: https://staging.dhansamuh.com
- Automatically deployed from the `develop` branch

### Production
- URL: https://agent.dhansamuh.com
- Manually deployed from the `main` branch
- Requires approval from team lead

## Documentation

For more detailed documentation, see:

- [Comprehensive Documentation](docs/documentation.md): Complete guide to the application
- [API Documentation](docs/api.md): API endpoints and usage
- [Component Library](docs/components.md): UI component documentation

## Development Guidelines

### Code Style
- Follow ESLint configuration
- Use TypeScript strictly
- Follow component naming conventions

### Git Workflow
- Branch naming: feature/, bugfix/, hotfix/, refactor/, docs/
- Commit message format: [type]: description
- Required reviews: 1 team member

### Performance Optimization
- Use React's memoization hooks (useMemo, useCallback)
- Avoid unnecessary re-renders
- Use proper dependency arrays in hooks
- Implement virtualization for long lists

## Troubleshooting

### Common Issues

1. **Authentication Issues**
   - Check Supabase URL and anon key in `.env.local`
   - Verify user exists in Supabase Auth
   - Check browser console for auth errors

2. **API Connection Issues**
   - Verify Supabase connection
   - Check network tab for failed requests
   - Ensure correct API endpoints

3. **Build Failures**
   - Run `pnpm lint` to identify issues
   - Check TypeScript errors with `tsc --noEmit`
   - Clear node_modules and reinstall dependencies

## Support & Contact

For questions or support, contact:
- Email: tech@dhansamuh.com

## License

Proprietary - All rights reserved

---

Last updated: July 22, 2025