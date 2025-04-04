# Dhansamuh Agent Dashboard

Internal documentation for the Committee Management System dashboard application.

## Overview

The Dhansamuh Agent Dashboard is a web-based platform for managing committee-based financial groups (ROSCAs). This documentation is intended for internal development and maintenance teams.

## Development Setup

### Prerequisites
- Node.js (v18 or higher)
- pnpm (preferred) or npm
- Supabase account access
- IDE (VS Code recommended)

### Local Environment Setup

1. **Clone the repository from Azure DevOps**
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
VITE_SUPABASE_URL=<from-1password>
VITE_SUPABASE_ANON_KEY=<from-1password>
```

4. **Start development server**
```bash
pnpm dev
```

The application will be available at `http://localhost:8080`

## Architecture Overview

### Tech Stack
- **Frontend Framework**: React with Vite
- **Language**: TypeScript
- **State Management**: React Query + Context
- **UI Components**: Shadcn UI
- **Styling**: Tailwind CSS
- **Backend**: Supabase
- **Authentication**: Supabase Auth

### Key Features
- Committee management and tracking
- Member management
- Payment processing
- Financial calculations
- Real-time updates
- Dark/Light mode

## Project Structure

```
src/
├── api/          # API integration functions
├── components/   # Reusable UI components
├── contexts/     # React contexts
├── hooks/        # Custom hooks
├── lib/          # Utility functions and configurations
├── pages/        # Main page components
├── types/        # TypeScript type definitions
└── utils/        # Helper functions
```

## Core Components

### Pages
- `Index.tsx` - Dashboard overview
- `Committee.tsx` - Committee management
- `Members.tsx` - Member management
- `Transactions.tsx` - Transaction history
- `Payments.tsx` - Payment processing
- `Service.tsx` - Customer support
- `Profile.tsx` - User profile management

### Reusable Components
- `CommitteeList` - Committee listing with filters
- `CommitteeDetails` - Committee information display
- `MemberList` - Member management interface
- `PaymentHistory` - Transaction records
- `AppLayout` - Main application layout

## Database Schema

### Key Tables

#### committees
```sql
- id: UUID (PK)
- committee_type: varchar
- committee_code: varchar
- committee_name: varchar
- monthly_instalment: numeric
- total_member: int
- current_month: int
- status: enum
```

#### committee_members
```sql
- id: UUID (PK)
- committee_id: UUID (FK)
- user_id: UUID (FK)
- payment_status: enum
- last_payment_date: date
```

## Authentication

- Protected routes using `ProtectedRoute` component
- Role-based access control
- Session management through Supabase

## State Management

- Global state: React Context (`AuthContext`, `ThemeContext`)
- Server state: React Query
- Local state: React useState/useReducer
- Real-time updates: Supabase subscriptions

## API Integration

All API calls are made through the Supabase client (`src/lib/supabase.ts`).

### Example Usage:
```typescript
import supabase from '@/lib/supabase';

const fetchCommittees = async () => {
  const { data, error } = await supabase
    .from('committees')
    .select('*');
  if (error) throw error;
  return data;
};
```

## Deployment

### Staging
- URL: https://staging.dhansamuh.com
- Automatic deployment on merge to `develop`

### Production
- URL: https://agent.dhansamuh.com
- Manual deployment from `main` branch
- Requires approval from team lead

## Common Issues & Solutions

1. **Supabase Connection Issues**
   - Check environment variables
   - Verify network connectivity
   - Ensure proper authentication

2. **Build Failures**
   - Run `pnpm clean` and reinstall dependencies
   - Check TypeScript errors
   - Verify import paths

## Monitoring & Logging

- Error tracking: Sentry
- Analytics: Google Analytics
- Performance monitoring: Vercel Analytics

## Support & Contacts

- **Technical Lead**: [Name] (name@dhansamuh.com)
- **Backend Team**: backend@dhansamuh.com
- **DevOps**: devops@dhansamuh.com

## Development Guidelines

1. **Code Style**
   - Follow ESLint configuration
   - Use TypeScript strictly
   - Follow component naming conventions

2. **Git Workflow**
   - Branch naming: feature/, bugfix/, hotfix/
   - Commit message format: [type]: description
   - Required reviews: 1 team member

3. **Testing**
   - Write unit tests for utilities
   - Test components in isolation
   - Run E2E tests before deployment

## Security Considerations

- Never commit environment variables
- Use proper role-based access
- Validate all user inputs
- Follow OWASP security guidelines

---

Last updated: [Current Date]
Contact: tech@dhansamuh.com
