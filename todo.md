# Lead Management Application - MVP Development Plan

## Project Overview
Building a Linkbird.ai-style lead management application with authentication, leads management, and campaigns overview.

## Tech Stack
- React + TypeScript + Vite
- shadcn/ui components
- TanStack Query for data fetching
- Zustand for state management
- Better Auth for authentication
- Local storage for MVP data persistence

## File Structure Plan

### 1. Authentication System
- `src/lib/auth.ts` - Better Auth configuration
- `src/components/auth/LoginForm.tsx` - Login form component
- `src/components/auth/RegisterForm.tsx` - Registration form component
- `src/pages/Login.tsx` - Login page
- `src/pages/Register.tsx` - Register page

### 2. Layout Components
- `src/components/layout/Sidebar.tsx` - Collapsible sidebar navigation
- `src/components/layout/Header.tsx` - Header with breadcrumbs
- `src/components/layout/Layout.tsx` - Main layout wrapper
- `src/components/layout/ProtectedRoute.tsx` - Route protection

### 3. Leads Management
- `src/components/leads/LeadsTable.tsx` - Main leads table with infinite scroll
- `src/components/leads/LeadDetailSheet.tsx` - Side sheet for lead details
- `src/components/leads/LeadFilters.tsx` - Search and filter components
- `src/pages/Leads.tsx` - Leads page

### 4. Campaigns Management
- `src/components/campaigns/CampaignsTable.tsx` - Campaigns overview table
- `src/components/campaigns/CampaignStats.tsx` - Campaign statistics cards
- `src/pages/Campaigns.tsx` - Campaigns page

### 5. State Management & Data
- `src/store/useAuthStore.ts` - Authentication state
- `src/store/useUIStore.ts` - UI state (sidebar, modals)
- `src/lib/mockData.ts` - Mock data for MVP
- `src/types/index.ts` - TypeScript type definitions

## Implementation Priority
1. Basic layout and navigation
2. Mock data and type definitions
3. Leads table and detail sheet
4. Campaigns overview
5. Authentication integration
6. Polish and optimization

## MVP Limitations
- Using localStorage instead of real database for simplicity
- Mock authentication for initial development
- Basic responsive design
- Essential features only