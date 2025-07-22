# Dhansamuh Agent Dashboard - Comprehensive Documentation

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
- Financial managers#
# Getting Started

### Prerequisites

- **Node.js**: v18 or higher
- **Package Manager**: pnpm (preferred) or npm
- **IDE**: Visual Studio Code (recommended)
- **Supabase Account**: For backend services

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd dhansamuh-agent-dashboard
```

2. **Install dependencies**
```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install
```

3. **Environment Configuration**
Create a `.env.local` file in the project root:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Start development server**
```bash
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
5. **Render Props**: For component composition##
 Project Structure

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
│   │   ├── use-media-query.ts # Media query hook
│   │   ├── use-mobile.tsx   # Mobile detection hook
│   │   └── use-toast.ts     # Toast notification hook
│   ├── lib/                 # Utility libraries
│   │   ├── supabase.ts      # Supabase client configuration
│   │   └── utils.ts         # General utility functions
│   ├── pages/               # Page components (routes)
│   │   ├── Committee.tsx    # Committee management page
│   │   ├── CommitteeDetails.tsx # Committee detail view
│   │   ├── Index.tsx        # Dashboard home page
│   │   ├── Login.tsx        # Authentication page
│   │   ├── MemberDetail.tsx # Member detail view
│   │   ├── Members.tsx      # Member management page
│   │   ├── NotFound.tsx     # 404 error page
│   │   ├── Notifications.tsx # Notifications page
│   │   ├── Payments.tsx     # Payment management page
│   │   ├── Profile.tsx      # User profile page
│   │   ├── Requests.tsx     # Service requests page
│   │   ├── Service.tsx      # Customer service page
│   │   └── Transactions.tsx # Transaction history page
│   ├── types/               # TypeScript type definitions
│   │   ├── committee.ts     # Committee-related types
│   │   ├── member.ts        # Member-related types
│   │   ├── notification.ts  # Notification types
│   │   ├── payment.ts       # Payment types
│   │   ├── request.ts       # Request types
│   │   ├── ticket.ts        # Support ticket types
│   │   └── transaction.ts   # Transaction types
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
TypeScript type definitions for all data models used in the application.## Core
 Features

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

### 6. Notifications

Provides system and user notifications.

**Key Features:**
- Real-time alerts
- Notification history
- Read/unread status
- Category filtering

**Implementation:**
- Main page: `src/pages/Notifications.tsx`
- Components in `src/components/notification/`
- Data model in `src/types/notification.ts`##
 Authentication & Authorization

### Authentication Flow

The application uses Supabase Auth for authentication with the following flow:

1. User enters credentials on the Login page
2. Credentials are validated against Supabase Auth
3. On successful authentication, a session is created
4. The AuthContext stores and provides the user session
5. Protected routes check for valid session

### Implementation Details

#### AuthContext

Located in `src/contexts/AuthContext.tsx`, this context provides:

```typescript
interface AuthContextType {
  user: User | null;  // Current authenticated user
  loading: boolean;   // Authentication loading state
}
```

The context initializes by:
1. Checking for existing sessions via `supabase.auth.getSession()`
2. Setting up a listener for auth state changes with `supabase.auth.onAuthStateChange()`
3. Providing the user object to the application

#### Protected Routes

The `ProtectedRoute` component (`src/components/auth/ProtectedRoute.tsx`) wraps routes that require authentication:

```typescript
export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
}
```

Usage in `App.tsx`:

```typescript
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

### Role-Based Access Control

While not fully implemented in the current codebase, the system is designed to support role-based access control:

- User roles are stored in the user profile
- Components can conditionally render based on user roles
- API calls can include role checks

## Data Models

### Key Data Types

#### Committee

```typescript
interface Committee {
  id: string;
  committee_id: string;
  committee_type: string;
  committee_code: string;
  committee_name: string;
  monthly_instalment: number;
  late_fine: number;
  loan_interest_rate: number;
  commission: number;
  total_member: number;
  seat_left: number;
  current_month: number;
  auction_date: string;
  start_date: string;
  instalment_date: string;
}
```

#### Member

```typescript
interface MemberType {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  status: "active" | "pending" | "inactive";
  memberType?: string;
  joinDate: string;
  committees?: string[];
  activities?: MemberActivity[];
  role?: string;
}

interface MemberActivity {
  title: string;
  date: string;
  description?: string;
}
```

#### Ticket

```typescript
interface TicketType {
  id: string;
  title: string;
  description: string;
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  priority: "Low" | "Medium" | "High" | "Urgent";
  category: "Bug" | "Feature Request" | "Account" | "Billing" | "General";
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  comments?: TicketComment[];
}

interface TicketComment {
  id: string;
  ticketId: string;
  message: string;
  createdBy: string;
  createdAt: string;
  isStaff: boolean;
}
```## A
PI Integration

### Supabase Integration

The application uses Supabase as its backend service. The Supabase client is configured in `src/lib/supabase.ts`:

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
```

### API Layer Structure

The API layer is organized in the `src/api` directory, with separate files for each domain:

- `members.ts`: Member management
- `notifications.ts`: Notification handling
- `payments.ts`: Payment processing
- `requests.ts`: Service request management
- `tickets.ts`: Support ticket handling
- `transactions.ts`: Transaction processing

### API Implementation Pattern

Each API file follows a consistent pattern:

1. Import necessary types
2. Define API functions that interact with Supabase
3. Handle errors and return typed responses

Example from `tickets.ts`:

```typescript
// Get all tickets
export const fetchTickets = async (): Promise<TicketType[]> => {
  // In production, this would use Supabase:
  // const { data, error } = await supabase
  //   .from('tickets')
  //   .select('*')
  //   .order('created_at', { ascending: false });
  // 
  // if (error) throw error;
  // return data;

  // Currently using mock data for development
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_TICKETS);
    }, 800);
  });
};
```

### React Query Integration

The application uses React Query (TanStack Query) for data fetching, caching, and state management:

```typescript
// Example from Service.tsx
const { data: tickets = [], isLoading: isLoadingTickets } = useQuery({
  queryKey: ["tickets"],
  queryFn: fetchTickets
});

const { data: selectedTicket, isLoading: isLoadingTicketDetail } = useQuery({
  queryKey: ["ticket", selectedTicketId],
  queryFn: () => selectedTicketId ? fetchTicketById(selectedTicketId) : null,
  enabled: !!selectedTicketId
});
```

### Data Mutation Pattern

For data mutations (create, update, delete), the application uses React Query's mutation hooks:

```typescript
// Example pattern (not from actual code)
const queryClient = useQueryClient();

const updateTicketMutation = useMutation({
  mutationFn: (data: { id: string, status: string }) => 
    updateTicket(data.id, { status: data.status }),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["tickets"] });
  }
});

// Usage
updateTicketMutation.mutate({ id: "ticket-001", status: "Resolved" });
```

### Error Handling

API errors are handled consistently:

1. Supabase errors are caught and processed
2. Error states are managed in React Query
3. User-friendly error messages are displayed via toast notifications#
# UI Components

### Component Architecture

The UI is built using a layered component architecture:

1. **Base UI Components**: Shadcn UI components in `src/components/ui/`
2. **Feature Components**: Domain-specific components in respective directories
3. **Page Components**: Top-level components in `src/pages/`

### Key UI Components

#### Layout Components

- **AppLayout** (`src/components/layout/AppLayout.tsx`): Main application layout with sidebar and topbar
- **Sidebar** (`src/components/layout/Sidebar.tsx`): Navigation sidebar
- **TopBar** (`src/components/layout/TopBar.tsx`): Top navigation bar

#### Service Components

- **TicketList** (`src/components/service/TicketList.tsx`): Displays list of support tickets
- **TicketDetail** (`src/components/service/TicketDetail.tsx`): Detailed view of a support ticket

Example of `TicketDetail` component:

```typescript
interface TicketDetailProps {
  ticket: TicketType;
  isLoading?: boolean;
  onBack: () => void;
  onUpdateStatus: (ticketId: string, status: TicketType["status"]) => void;
  onAddComment: (ticketId: string, message: string) => void;
}

export const TicketDetail: React.FC<TicketDetailProps> = ({ 
  ticket, 
  isLoading = false,
  onBack,
  onUpdateStatus,
  onAddComment
}) => {
  // Component implementation
}
```

### Shadcn UI Integration

The application uses Shadcn UI, a collection of reusable components built on top of Radix UI primitives. These components are configured in `components.json` and stored in `src/components/ui/`.

Key Shadcn UI components used:
- Button
- Card
- Dialog
- Form
- Input
- Select
- Tabs
- Toast

### Component Composition Pattern

Components are composed using a consistent pattern:

1. Define props interface
2. Implement component with typed props
3. Use composition for complex UIs
4. Leverage Tailwind CSS for styling

Example:

```typescript
interface CardProps {
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ title, children, footer }) => {
  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow">
      <div className="p-6">
        <h3 className="text-lg font-medium">{title}</h3>
        <div className="mt-4">{children}</div>
      </div>
      {footer && <div className="border-t p-4">{footer}</div>}
    </div>
  );
};
```

### Responsive Design

The application is fully responsive, using:

- Tailwind CSS breakpoints
- Flexbox and Grid layouts
- Mobile-first approach
- Media queries via the `use-media-query` hook

Example of responsive handling:

```typescript
const isDesktop = useMediaQuery("(min-width: 768px)");

// Conditional rendering based on screen size
{isDesktop ? (
  <DesktopView />
) : (
  <MobileView />
)}
```#
# State Management

### State Management Strategy

The application uses a hybrid approach to state management:

1. **Server State**: React Query (TanStack Query)
2. **Global UI State**: React Context API
3. **Component State**: React's useState and useReducer
4. **Form State**: React Hook Form

### React Query for Server State

React Query is used for all data fetching, caching, and server state management:

```typescript
// QueryClient setup in App.tsx
const queryClient = new QueryClient();

// Wrapped around the application
<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>

// Usage in components
const { data, isLoading, error } = useQuery({
  queryKey: ['committees'],
  queryFn: fetchCommittees
});
```

Key benefits:
- Automatic caching
- Background refetching
- Pagination support
- Optimistic updates
- Mutation handling

### Context API for Global State

React Context is used for global UI state:

1. **AuthContext**: Authentication state
2. **ThemeContext**: Theme preferences

Example of AuthContext usage:

```typescript
// In a component
const { user } = useAuth();

if (user) {
  // User is authenticated
}
```

### Component State

Local component state is managed with React's built-in hooks:

```typescript
// Simple state
const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

// Complex state
const [filters, setFilters] = useState({
  status: 'all',
  priority: 'all',
  dateRange: 'all'
});

// Update functions
const updateFilter = (key, value) => {
  setFilters(prev => ({
    ...prev,
    [key]: value
  }));
};
```

### Form State with React Hook Form

Form state is managed with React Hook Form and validated with Zod:

```typescript
// Example pattern
const formSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  priority: z.enum(["Low", "Medium", "High", "Urgent"])
});

const form = useForm<z.infer<typeof formSchema>>({
  resolver: zodResolver(formSchema),
  defaultValues: {
    title: "",
    description: "",
    priority: "Medium"
  }
});

// Form submission
const onSubmit = (data: z.infer<typeof formSchema>) => {
  // Handle form submission
};
```

## Routing

### React Router Setup

The application uses React Router DOM for routing:

```typescript
// App.tsx
<BrowserRouter>
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route
      path="/"
      element={
        <ProtectedRoute>
          <Index />
        </ProtectedRoute>
      }
    />
    {/* Other routes */}
  </Routes>
</BrowserRouter>
```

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

### Route Protection

Protected routes are wrapped with the `ProtectedRoute` component:

```typescript
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

### Navigation

Navigation is handled through:

1. **Sidebar**: Main navigation menu
2. **Links**: React Router's `Link` and `NavLink` components
3. **Programmatic Navigation**: Using the `useNavigate` hook

Example:

```typescript
const navigate = useNavigate();

// Navigate programmatically
const handleClick = () => {
  navigate(`/committees/${committeeId}`);
};
```## Styling
 & Theming

### Tailwind CSS Integration

The application uses Tailwind CSS for styling, configured in `tailwind.config.ts`:

```typescript
export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        // Additional colors...
      },
      // Additional theme extensions...
    }
  },
  plugins: [require("tailwindcss-animate")],
}
```

### CSS Variables for Theming

The application uses CSS variables for theming, defined in `src/index.css`:

```css
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221.2 83.2% 53.3%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    /* Additional dark mode variables... */
  }
}
```

### Theme Context

The application uses a ThemeContext for theme management:

```typescript
// src/contexts/ThemeContext.tsx
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={theme}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
```

### Utility Classes

The application uses utility functions for class name composition:

```typescript
// src/lib/utils.ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

Usage:

```typescript
<div className={cn(
  "base-class",
  condition && "conditional-class",
  variant === "primary" ? "primary-class" : "secondary-class"
)}>
  Content
</div>
```

### Component-Specific Styling

Components use a combination of:

1. **Tailwind Classes**: For most styling needs
2. **CSS Variables**: For theme-aware styling
3. **Conditional Classes**: For state-dependent styling

Example from `TicketDetail.tsx`:

```typescript
const getStatusColor = (status: TicketType["status"]) => {
  switch (status) {
    case "Open":
      return "bg-blue-100 text-blue-800";
    case "In Progress":
      return "bg-yellow-100 text-yellow-800";
    case "Resolved":
      return "bg-green-100 text-green-800";
    case "Closed":
      return "bg-gray-100 text-gray-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Usage
<Badge className={cn(getStatusColor(ticket.status))}>
  {ticket.status}
</Badge>
```## Deve
lopment Workflow

### Available Scripts

```json
{
  "scripts": {
    "dev": "vite",                    // Start development server
    "build": "vite build",           // Production build
    "build:dev": "vite build --mode development", // Development build
    "lint": "eslint .",              // Run linting
    "preview": "vite preview"        // Preview production build
  }
}
```

### Development Server

```bash
pnpm dev
```

This starts the development server at `http://localhost:8080` with:
- Hot Module Replacement (HMR)
- Error overlay
- Fast refresh

### Code Quality Tools

#### ESLint

The project uses ESLint for code linting:

```bash
pnpm lint
```

#### TypeScript

TypeScript provides static type checking:

```bash
# Type check without emitting files
pnpm tsc --noEmit
```

### Git Workflow

1. **Branch Naming Convention**:
   - `feature/`: New features
   - `bugfix/`: Bug fixes
   - `hotfix/`: Urgent fixes
   - `refactor/`: Code refactoring
   - `docs/`: Documentation updates

2. **Commit Message Format**:
   - `[type]: description`
   - Example: `[feature]: Add ticket filtering`

3. **Pull Request Process**:
   - Create PR against the appropriate branch
   - Request review from team members
   - Address review comments
   - Merge after approval

### Development Best Practices

1. **Component Development**:
   - One component per file
   - Clear prop interfaces
   - Consistent naming conventions
   - Proper TypeScript typing

2. **State Management**:
   - Use React Query for server state
   - Use Context for global UI state
   - Use local state for component-specific state
   - Avoid prop drilling

3. **Performance Optimization**:
   - Memoize expensive calculations
   - Use React.memo for pure components
   - Optimize re-renders
   - Lazy load components when appropriate

## Deployment

### Build Process

```bash
# Production build
pnpm build

# Preview build locally
pnpm preview
```

The build process:
1. Compiles TypeScript
2. Bundles modules with Vite
3. Optimizes assets
4. Generates production-ready files in `dist/`

### Environment Configuration

Environment variables are managed through `.env` files:

- `.env`: Default environment variables
- `.env.local`: Local overrides (not committed)
- `.env.development`: Development-specific variables
- `.env.production`: Production-specific variables

### Deployment Environments

#### Staging

- URL: https://staging.dhansamuh.com
- Automatically deployed from the `develop` branch
- Used for testing and QA

#### Production

- URL: https://agent.dhansamuh.com
- Manually deployed from the `main` branch
- Requires approval from team lead

### Deployment Checklist

1. Run tests: `pnpm test` (when implemented)
2. Run linting: `pnpm lint`
3. Build for production: `pnpm build`
4. Preview locally: `pnpm preview`
5. Deploy to staging for final testing
6. Deploy to production## Tro
ubleshooting

### Common Issues and Solutions

#### 1. Authentication Issues

**Symptoms**:
- Unable to log in
- Unexpected logouts
- "Unauthorized" errors

**Solutions**:
- Check Supabase URL and anon key in `.env.local`
- Verify user exists in Supabase Auth
- Check browser console for auth errors
- Clear browser cookies and local storage

#### 2. API Connection Issues

**Symptoms**:
- Data not loading
- API errors in console
- Timeout errors

**Solutions**:
- Verify Supabase connection
- Check network tab for failed requests
- Ensure correct API endpoints
- Verify RLS policies in Supabase

#### 3. Build Failures

**Symptoms**:
- Build process fails
- TypeScript errors
- Module resolution errors

**Solutions**:
- Run `pnpm lint` to identify issues
- Check TypeScript errors with `tsc --noEmit`
- Clear node_modules and reinstall dependencies
- Check for circular dependencies

#### 4. UI Rendering Issues

**Symptoms**:
- Components not rendering correctly
- Layout problems
- Style inconsistencies

**Solutions**:
- Check browser console for React errors
- Verify component props
- Inspect CSS with browser dev tools
- Test on different browsers and devices

### Debugging Tools

#### Browser DevTools

- **React DevTools**: Inspect component hierarchy and props
- **Network Tab**: Monitor API requests
- **Console**: Check for errors and warnings
- **Application Tab**: Inspect local storage and cookies

#### Logging

- Use `console.log()` for basic debugging
- Use `console.error()` for error logging
- Use `console.table()` for structured data

#### React Query DevTools

When enabled, React Query DevTools provide:
- Cache inspection
- Query status monitoring
- Refetch controls
- Query timing information

### Error Handling Best Practices

1. **API Error Handling**:
```typescript
try {
  const { data, error } = await supabase.from('table').select('*');
  if (error) throw error;
  return data;
} catch (err) {
  console.error('API Error:', err);
  toast({
    title: 'Error',
    description: 'Failed to fetch data. Please try again.',
    variant: 'destructive',
  });
}
```

2. **Component Error Boundaries**:
```typescript
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  
  componentDidCatch(error, info) {
    console.error('Component Error:', error, info);
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

3. **Form Validation Errors**:
```typescript
const formSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

// Display validation errors in the UI
{form.formState.errors.email && (
  <p className="text-red-500">{form.formState.errors.email.message}</p>
)}
```## Best 
Practices

### Code Organization

1. **File Structure**:
   - Group files by feature/domain
   - Keep related files close together
   - Use consistent naming conventions
   - Limit file size (< 300 lines recommended)

2. **Component Structure**:
   - Define interfaces/types at the top
   - Declare hooks before other logic
   - Keep JSX clean and readable
   - Extract complex logic to helper functions

3. **Import Order**:
   - React and libraries first
   - Components second
   - Hooks third
   - Utilities and types last

### Performance Optimization

1. **Memoization**:
   - Use `React.memo()` for pure components
   - Use `useMemo()` for expensive calculations
   - Use `useCallback()` for function references

   ```typescript
   const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
   const memoizedCallback = useCallback(() => doSomething(a, b), [a, b]);
   ```

2. **Render Optimization**:
   - Avoid unnecessary re-renders
   - Use proper dependency arrays in hooks
   - Implement virtualization for long lists
   - Lazy load components when appropriate

   ```typescript
   const LazyComponent = React.lazy(() => import('./LazyComponent'));
   
   // Usage
   <Suspense fallback={<Loading />}>
     <LazyComponent />
   </Suspense>
   ```

3. **Data Fetching**:
   - Use React Query's caching capabilities
   - Implement pagination for large datasets
   - Use optimistic updates for better UX
   - Prefetch data when possible

### Accessibility

1. **Semantic HTML**:
   - Use proper HTML elements (`button`, `nav`, `main`, etc.)
   - Provide proper ARIA attributes when needed
   - Ensure proper heading hierarchy

2. **Keyboard Navigation**:
   - Ensure all interactive elements are keyboard accessible
   - Implement proper focus management
   - Test with keyboard-only navigation

3. **Screen Readers**:
   - Provide alt text for images
   - Use aria-label for elements without visible text
   - Test with screen read202522,  July  Updated:st

La
---muh.com).
sach@dhanilto:tecom](mansamuh. [tech@dhament team atlopct the deveease conta, plentations docum thivered int coissues noions or uestany q

For nce. maintenaent andlopmver deactices fot prnd besdetails, aementation implfeatures, re,  architectucovers the. It icationoard applgent Dashbh Amuthe Dhansa of  overviewprehensivevides a comroon p documentati
Thision
nclus

## Conts

---t variant componen Docume
   -lesmpde usage exarovi
   - P propsmponentt coumen*:
   - Documentation* Docomponent*C *ture

3.oject struc pr - Explains
  iptscrle nt availab   - Documeructions
 instr setupvide clea*:
   - ProEADME*s

2. **Rcomponentnd ons aunctioc for f JSD  - Usehat"
 y" not "w"whain xpl   - Egic
lex loocument comp D*:
   -ments*Com*Code 

1. *ionumentat

### Doc browsersleultipest on might
   - T Playwrress or Cyp - Use
  r flowsmplete useTest co  - ests**:
 d-to-End TEn **nses

4.spoock API re
   - Momponentsow between ct data fl   - Tess
tionnteraccomponent i - Test 
  Tests**:n tegratios

3. **Instated error dge cases an - Test ecies
  l dependenMock externaions
   - interactering and onent rendcomp - Test s**:
  nent Test
2. **Compotation
mplemen, not iaviorn behFocus oy
   - ing LibrarTestand React st e Je - Usnd hooks
  ons afunctial ividu - Test indsts**:
  . **Unit Te:

1oach isprapsting  terecommendedmented, the  implecurrentlyWhile not ategy

esting StrE_`

### Twith `VITs le-side variabentix clis
   - Prefsecretr es font variablnmese enviro  - Uformation
 ensitive in sommit   - Never cles**:
ent Variab*Environm
3. *ation
alida vor schem Use Zod f   -splaying
fore dia bee dat - Sanitizputs
  ine all user atlidVa
   - dation**:Vali. **Data 
2
PI calls for all ATPS
   - Use HTagementsession manproper ent plem  - Imcation
 ure authentih for sec Autseba- Use Supa
   tion**:**Authenticaices

1. Pract Best Securityers

### ##
 Best Practices

### Code Organization

1. **File Structure**:
   - Group files by feature/domain
   - Keep related files close together
   - Use consistent naming conventions
   - Limit file size (< 300 lines recommended)

2. **Component Structure**:
   - Define interfaces/types at the top
   - Declare hooks before other logic
   - Keep JSX clean and readable
   - Extract complex logic to helper functions

3. **Import Order**:
   - React and libraries first
   - Components second
   - Hooks third
   - Utilities and types last###
 Performance Optimization

1. **Memoization**:
   - Use `React.memo()` for pure components
   - Use `useMemo()` for expensive calculations
   - Use `useCallback()` for function references

   ```typescript
   const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
   const memoizedCallback = useCallback(() => doSomething(a, b), [a, b]);
   ```

2. **Render Optimization**:
   - Avoid unnecessary re-renders
   - Use proper dependency arrays in hooks
   - Implement virtualization for long lists
   - Lazy load components when appropriate

3. **Data Fetching**:
   - Use React Query's caching capabilities
   - Implement pagination for large datasets
   - Use optimistic updates for better UX
   - Prefetch data when possible#
## Accessibility

1. **Semantic HTML**:
   - Use proper HTML elements (`button`, `nav`, `main`, etc.)
   - Provide proper ARIA attributes when needed
   - Ensure proper heading hierarchy

2. **Keyboard Navigation**:
   - Ensure all interactive elements are keyboard accessible
   - Implement proper focus management
   - Test with keyboard-only navigation

3. **Screen Readers**:
   - Provide alt text for images
   - Use aria-label for elements without visible text
   - Test with screen readers

### Security Best Practices

1. **Authentication**:
   - Use Supabase Auth for secure authentication
   - Implement proper session management
   - Use HTTPS for all API calls

2. **Data Validation**:
   - Validate all user inputs
   - Sanitize data before displaying
   - Use Zod for schema validation

3. **Environment Variables**:
   - Never commit sensitive information
   - Use environment variables for secrets
   - Prefix client-side variables with `VITE_`