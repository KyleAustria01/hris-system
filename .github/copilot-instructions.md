# HRIS Project - GitHub Copilot Instructions

This file provides context to GitHub Copilot for the HRIS (Human Resource Information System) project.

## Project Overview

**Name**: HRIS - Human Resource Information System  
**Type**: Enterprise web application (similar to Ramco HRM)  
**Architecture**: Monorepo with frontend and backend

## Tech Stack

### Frontend (`apps/frontend/`)
- React 18+ with TypeScript (strict mode)
- Redux Toolkit + RTK Query for state management
- Tailwind CSS for styling
- React Hook Form + Zod for forms
- Vite for bundling
- Jest + React Testing Library for testing
- Elstar Admin Template as UI foundation

### Backend (`apps/backend/`)
- Node.js 20+ with TypeScript
- NestJS framework
- PostgreSQL with TypeORM
- JWT + Passport for authentication
- class-validator for DTOs
- Swagger/OpenAPI for documentation
- Jest for testing

### Shared (`packages/shared-types/`)
- TypeScript type definitions shared between frontend and backend
- Employee, Attendance, Leave, and Shift types

## Modules

1. **Employee Management** - Employee CRUD, org chart, documents
2. **Attendance Tracking** - Clock in/out, geolocation, policies
3. **Leave Management** - Leave requests, approvals, balances
4. **Shift Management** - Shift assignment, rotation, swap
5. **Reports & Dashboard** - Analytics, exports, metrics

## Coding Standards

### TypeScript
- Use strict mode (`strict: true`)
- No `any` types - use proper typing
- Use interfaces for objects, types for unions
- camelCase for variables/functions, PascalCase for classes/interfaces

### React
- Functional components with hooks
- Use RTK Query for API calls
- React Hook Form + Zod for forms
- Tailwind CSS for styling (no inline styles)

### NestJS
- Module-based architecture
- DTOs with class-validator decorators
- Swagger decorators on all endpoints
- Proper HTTP status codes
- Custom exception filters

### Testing
- Minimum 80% coverage for services
- Test behavior, not implementation
- Use meaningful test descriptions

## File Naming

| Type | Convention | Example |
|------|------------|---------|
| React Components | PascalCase | `EmployeeList.tsx` |
| Backend Services | kebab-case | `employee.service.ts` |
| Types | kebab-case | `employee.types.ts` |
| Constants | kebab-case | `api.constant.ts` |

## Available Agents

See `.github/agents/` for role-specific AI assistants:

- `solutions-architect.md` - System design, architecture
- `dev-lead.md` - Code reviews, standards
- `frontend-developer.md` - React, TypeScript, UI
- `backend-developer.md` - NestJS, APIs, database
- `ui-ux-designer.md` - Design, accessibility
- `qa-tester.md` - Testing, bug reports
- `business-analyst.md` - Requirements, user stories

## Common Patterns

### API Response Format
```typescript
{
  success: true,
  data: { ... },
  meta: { page, limit, total }
}
```

### Error Response Format
```typescript
{
  success: false,
  error: {
    code: 'ERROR_CODE',
    message: 'Human readable message',
    details: []
  }
}
```

### RTK Query Endpoint
```typescript
getItems: builder.query<Item[], void>({
  query: () => '/items',
  providesTags: ['Item']
})
```

### NestJS Controller Method
```typescript
@Get(':id')
@ApiOperation({ summary: 'Get item by ID' })
@ApiResponse({ status: 200, type: ItemResponseDto })
async findOne(@Param('id', ParseUUIDPipe) id: string) {
  return this.service.findOne(id);
}
```

## Key Directories

```
apps/
├── frontend/src/
│   ├── views/          # Page components
│   ├── components/     # Reusable components
│   ├── store/          # Redux store
│   └── services/       # API services
└── backend/src/
    ├── modules/        # Feature modules
    ├── common/         # Shared utilities
    └── database/       # Migrations
packages/
└── shared-types/       # Shared TypeScript types
docs/
├── team/              # Team documentation
├── api-specs/         # OpenAPI specs
└── architecture/      # Architecture docs
```

## Commit Message Format

```
<type>(<scope>): <subject>

Types: feat, fix, docs, style, refactor, test, chore
Scope: employee, attendance, leave, shift, auth, common
```

Example: `feat(employee): add bulk import functionality`
