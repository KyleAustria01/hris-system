# HRIS Coding Standards & Conventions

## Overview

This document establishes coding standards and conventions for the HRIS project to ensure consistency, maintainability, and quality across the codebase.

---

## General Principles

1. **Readability over cleverness** - Code should be easy to understand
2. **Consistency** - Follow established patterns throughout the codebase
3. **DRY (Don't Repeat Yourself)** - Extract common logic into reusable functions
4. **SOLID Principles** - Follow object-oriented design principles
5. **Type Safety** - Use TypeScript strictly, avoid `any`

---

## TypeScript Standards

### General Rules

```typescript
// ✅ Good - Explicit types
function calculateOvertimeHours(attendance: Attendance): number {
  const workingHours = attendance.totalWorkingHours ?? 0;
  return Math.max(0, workingHours - 8);
}

// ❌ Bad - Using any
function calculateOvertimeHours(attendance: any): any {
  return attendance.totalWorkingHours - 8;
}
```

### Type Definitions

```typescript
// ✅ Good - Use interfaces for objects
interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

// ✅ Good - Use types for unions/intersections
type EmployeeStatus = 'ACTIVE' | 'INACTIVE' | 'TERMINATED';

// ✅ Good - Use enums for fixed sets
enum LeaveStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

// ❌ Bad - Magic strings
const status = 'pending'; // Use LeaveStatus.PENDING
```

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Variables | camelCase | `employeeCount`, `isActive` |
| Functions | camelCase (verb prefix) | `getEmployee`, `calculateOvertime` |
| Classes | PascalCase | `EmployeeService`, `AttendanceController` |
| Interfaces | PascalCase | `Employee`, `LeaveRequest` |
| Types | PascalCase | `EmployeeStatus`, `ClockMethod` |
| Enums | PascalCase | `Gender`, `LeaveType` |
| Constants | UPPER_SNAKE_CASE | `MAX_LEAVE_DAYS`, `API_BASE_URL` |
| Files | kebab-case | `employee-service.ts`, `leave-request.dto.ts` |
| React Components | PascalCase | `EmployeeList.tsx`, `LeaveForm.tsx` |

### Null Handling

```typescript
// ✅ Good - Use optional chaining and nullish coalescing
const managerName = employee.manager?.name ?? 'No Manager';

// ✅ Good - Explicit null checks when needed
if (employee.dateOfLeaving != null) {
  calculateTenure(employee);
}

// ❌ Bad - Truthy/falsy checks for value types
if (employee.overtimeHours) { ... } // Fails for 0

// ✅ Good - Explicit check for numbers
if (employee.overtimeHours != null && employee.overtimeHours > 0) { ... }
```

---

## Frontend Standards (React/TypeScript)

### Component Structure

```typescript
// ✅ Good - Functional component with proper typing
import { FC, useState, useCallback } from 'react';
import { Employee } from '@hris/shared-types';

interface EmployeeCardProps {
  employee: Employee;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const EmployeeCard: FC<EmployeeCardProps> = ({
  employee,
  onEdit,
  onDelete
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleEdit = useCallback(() => {
    onEdit?.(employee.id);
  }, [employee.id, onEdit]);

  return (
    <div className="employee-card">
      <h3>{employee.firstName} {employee.lastName}</h3>
      <p>{employee.designation.title}</p>
      <button onClick={handleEdit}>Edit</button>
    </div>
  );
};

export default EmployeeCard;
```

### File Organization

```
src/views/employees/
├── index.ts                 # Barrel export
├── EmployeeList.tsx         # Main list view
├── EmployeeDetail.tsx       # Detail view
├── EmployeeForm.tsx         # Add/Edit form
├── components/              # Sub-components
│   ├── EmployeeCard.tsx
│   ├── EmployeeTable.tsx
│   └── EmployeeFilter.tsx
├── hooks/                   # Custom hooks
│   ├── useEmployees.ts
│   └── useEmployeeForm.ts
└── utils/                   # View-specific utils
    └── employeeValidation.ts
```

### State Management (Redux Toolkit)

```typescript
// ✅ Good - RTK Query for API calls
import { createApi } from '@reduxjs/toolkit/query/react';
import { Employee } from '@hris/shared-types';

export const employeeApi = createApi({
  reducerPath: 'employeeApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Employee'],
  endpoints: (builder) => ({
    getEmployees: builder.query<Employee[], void>({
      query: () => '/employees',
      providesTags: ['Employee']
    }),
    createEmployee: builder.mutation<Employee, Partial<Employee>>({
      query: (body) => ({
        url: '/employees',
        method: 'POST',
        body
      }),
      invalidatesTags: ['Employee']
    })
  })
});

export const { useGetEmployeesQuery, useCreateEmployeeMutation } = employeeApi;
```

### Form Handling

```typescript
// ✅ Good - React Hook Form with Zod validation
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const employeeSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  departmentId: z.string().uuid('Please select a department')
});

type EmployeeFormData = z.infer<typeof employeeSchema>;

const EmployeeForm: FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema)
  });

  const onSubmit = (data: EmployeeFormData) => {
    // Handle submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('firstName')} />
      {errors.firstName && <span>{errors.firstName.message}</span>}
    </form>
  );
};
```

### Styling (Tailwind CSS)

```tsx
// ✅ Good - Use Tailwind utility classes
<div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md">
  <Avatar src={employee.avatar} className="h-12 w-12" />
  <div className="flex-1">
    <h3 className="text-lg font-semibold text-gray-900">{employee.name}</h3>
    <p className="text-sm text-gray-500">{employee.designation}</p>
  </div>
</div>

// ✅ Good - Extract common patterns to components
<Card>
  <Card.Header>Employee Details</Card.Header>
  <Card.Body>...</Card.Body>
</Card>

// ❌ Bad - Inline styles
<div style={{ display: 'flex', padding: '16px' }}>...</div>
```

---

## Backend Standards (NestJS)

### Module Structure

```
src/
├── modules/
│   └── employees/
│       ├── employees.module.ts      # Module definition
│       ├── employees.controller.ts  # HTTP handlers
│       ├── employees.service.ts     # Business logic
│       ├── employees.repository.ts  # Data access
│       ├── dto/                     # Data transfer objects
│       │   ├── create-employee.dto.ts
│       │   ├── update-employee.dto.ts
│       │   └── employee-response.dto.ts
│       ├── entities/                # Database entities
│       │   └── employee.entity.ts
│       └── tests/                   # Unit tests
│           ├── employees.controller.spec.ts
│           └── employees.service.spec.ts
```

### Controller Pattern

```typescript
// ✅ Good - Clean controller with proper decorators
import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EmployeesService } from './employees.service';
import { CreateEmployeeDto, UpdateEmployeeDto, EmployeeResponseDto } from './dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('employees')
@Controller('employees')
@UseGuards(JwtAuthGuard)
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all employees' })
  @ApiResponse({ status: 200, type: [EmployeeResponseDto] })
  async findAll(@Query() query: EmployeeQueryDto): Promise<EmployeeResponseDto[]> {
    return this.employeesService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get employee by ID' })
  @ApiResponse({ status: 200, type: EmployeeResponseDto })
  @ApiResponse({ status: 404, description: 'Employee not found' })
  async findOne(@Param('id') id: string): Promise<EmployeeResponseDto> {
    return this.employeesService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create new employee' })
  @ApiResponse({ status: 201, type: EmployeeResponseDto })
  async create(@Body() dto: CreateEmployeeDto): Promise<EmployeeResponseDto> {
    return this.employeesService.create(dto);
  }
}
```

### Service Pattern

```typescript
// ✅ Good - Service with proper error handling
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from './entities/employee.entity';
import { CreateEmployeeDto, UpdateEmployeeDto } from './dto';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,
  ) {}

  async findOne(id: string): Promise<Employee> {
    const employee = await this.employeeRepository.findOne({
      where: { id },
      relations: ['department', 'designation', 'manager']
    });

    if (!employee) {
      throw new NotFoundException(`Employee with ID ${id} not found`);
    }

    return employee;
  }

  async create(dto: CreateEmployeeDto): Promise<Employee> {
    // Check for duplicate email
    const existing = await this.employeeRepository.findOne({
      where: { email: dto.email }
    });

    if (existing) {
      throw new ConflictException('Employee with this email already exists');
    }

    const employee = this.employeeRepository.create(dto);
    return this.employeeRepository.save(employee);
  }
}
```

### DTO Validation

```typescript
// ✅ Good - DTO with class-validator
import { IsString, IsEmail, IsUUID, IsEnum, IsOptional, MinLength, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Gender, EmploymentType } from '@hris/shared-types';

export class CreateEmployeeDto {
  @ApiProperty({ example: 'John' })
  @IsString()
  @MinLength(2)
  firstName: string;

  @ApiProperty({ example: 'Doe' })
  @IsString()
  @MinLength(2)
  lastName: string;

  @ApiProperty({ example: 'john.doe@company.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ enum: Gender })
  @IsEnum(Gender)
  gender: Gender;

  @ApiProperty({ example: '1990-01-15' })
  @IsDateString()
  dateOfBirth: string;

  @ApiProperty()
  @IsUUID()
  departmentId: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  reportingManagerId?: string;
}
```

### Entity Definition

```typescript
// ✅ Good - TypeORM entity with proper decorators
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Gender, EmployeeStatus, EmploymentType } from '@hris/shared-types';
import { Department } from '../../departments/entities/department.entity';

@Entity('employees')
export class Employee {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'employee_id', unique: true })
  employeeId: string;

  @Column({ name: 'first_name' })
  firstName: string;

  @Column({ name: 'last_name' })
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column({ type: 'enum', enum: Gender })
  gender: Gender;

  @Column({ name: 'date_of_birth', type: 'date' })
  dateOfBirth: Date;

  @Column({ name: 'date_of_joining', type: 'date' })
  dateOfJoining: Date;

  @Column({ type: 'enum', enum: EmployeeStatus, default: EmployeeStatus.ACTIVE })
  status: EmployeeStatus;

  @ManyToOne(() => Department)
  @JoinColumn({ name: 'department_id' })
  department: Department;

  @Column({ name: 'department_id' })
  departmentId: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
```

---

## Testing Standards

### Unit Test Structure

```typescript
// ✅ Good - Descriptive test structure
describe('EmployeesService', () => {
  let service: EmployeesService;
  let repository: MockType<Repository<Employee>>;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        EmployeesService,
        {
          provide: getRepositoryToken(Employee),
          useFactory: repositoryMockFactory
        }
      ]
    }).compile();

    service = module.get<EmployeesService>(EmployeesService);
    repository = module.get(getRepositoryToken(Employee));
  });

  describe('findOne', () => {
    it('should return an employee when found', async () => {
      const mockEmployee = createMockEmployee();
      repository.findOne.mockResolvedValue(mockEmployee);

      const result = await service.findOne('test-id');

      expect(result).toEqual(mockEmployee);
      expect(repository.findOne).toHaveBeenCalledWith({
        where: { id: 'test-id' },
        relations: expect.any(Array)
      });
    });

    it('should throw NotFoundException when employee not found', async () => {
      repository.findOne.mockResolvedValue(null);

      await expect(service.findOne('non-existent'))
        .rejects.toThrow(NotFoundException);
    });
  });
});
```

### React Component Tests

```typescript
// ✅ Good - Testing behavior, not implementation
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EmployeeList } from './EmployeeList';

describe('EmployeeList', () => {
  it('should display employees when loaded', async () => {
    render(<EmployeeList />);

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });
  });

  it('should filter employees by search term', async () => {
    render(<EmployeeList />);
    
    const searchInput = screen.getByPlaceholderText('Search employees...');
    await userEvent.type(searchInput, 'John');

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.queryByText('Jane Smith')).not.toBeInTheDocument();
    });
  });

  it('should call onEdit when edit button clicked', async () => {
    const onEdit = jest.fn();
    render(<EmployeeList onEdit={onEdit} />);

    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByTestId('edit-btn-1'));
    expect(onEdit).toHaveBeenCalledWith('employee-1');
  });
});
```

### Test Coverage Requirements

| Category | Minimum Coverage |
|----------|-----------------|
| Services | 80% |
| Controllers | 70% |
| Utilities | 90% |
| React Components | 70% |
| Critical Paths | 95% |

---

## API Design Standards

### RESTful Conventions

| Action | HTTP Method | URL Pattern | Example |
|--------|-------------|-------------|---------|
| List | GET | /resources | GET /employees |
| Get One | GET | /resources/:id | GET /employees/123 |
| Create | POST | /resources | POST /employees |
| Update (full) | PUT | /resources/:id | PUT /employees/123 |
| Update (partial) | PATCH | /resources/:id | PATCH /employees/123 |
| Delete | DELETE | /resources/:id | DELETE /employees/123 |
| Action | POST | /resources/:id/action | POST /employees/123/terminate |

### Response Format

```typescript
// ✅ Good - Consistent response structure
// Success Response
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100
  }
}

// Error Response
{
  "success": false,
  "error": {
    "code": "EMPLOYEE_NOT_FOUND",
    "message": "Employee with ID 123 not found",
    "details": null
  }
}

// Validation Error Response
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      { "field": "email", "message": "Invalid email format" },
      { "field": "firstName", "message": "First name is required" }
    ]
  }
}
```

### HTTP Status Codes

| Code | Usage |
|------|-------|
| 200 | Successful GET, PUT, PATCH |
| 201 | Successful POST (created) |
| 204 | Successful DELETE (no content) |
| 400 | Bad request / Validation error |
| 401 | Unauthorized (not logged in) |
| 403 | Forbidden (no permission) |
| 404 | Resource not found |
| 409 | Conflict (duplicate) |
| 422 | Unprocessable entity |
| 500 | Internal server error |

---

## Error Handling

### Frontend Error Handling

```typescript
// ✅ Good - Centralized error handling
import { toast } from 'react-hot-toast';

export const handleApiError = (error: unknown): void => {
  if (isApiError(error)) {
    switch (error.code) {
      case 'VALIDATION_ERROR':
        toast.error('Please check your input');
        break;
      case 'UNAUTHORIZED':
        // Redirect to login
        window.location.href = '/login';
        break;
      case 'FORBIDDEN':
        toast.error('You do not have permission for this action');
        break;
      default:
        toast.error(error.message || 'An error occurred');
    }
  } else {
    toast.error('An unexpected error occurred');
    console.error(error);
  }
};
```

### Backend Error Handling

```typescript
// ✅ Good - Custom exception filter
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let errorResponse = {
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'An unexpected error occurred',
        details: null
      }
    };

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      
      errorResponse.error = {
        code: this.getErrorCode(exception),
        message: exception.message,
        details: typeof exceptionResponse === 'object' 
          ? (exceptionResponse as any).details 
          : null
      };
    }

    response.status(status).json(errorResponse);
  }
}
```

---

## Security Standards

### Authentication

```typescript
// ✅ Good - Protected routes
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.HR_MANAGER, Role.ADMIN)
@Controller('employees')
export class EmployeesController {
  // ...
}
```

### Input Validation

```typescript
// ✅ Good - Always validate and sanitize input
@Post()
async create(@Body(ValidationPipe) dto: CreateEmployeeDto) {
  // Input is validated before reaching this point
}
```

### Sensitive Data

```typescript
// ✅ Good - Exclude sensitive fields
@Entity()
export class User {
  @Column()
  @Exclude() // Never return in API responses
  passwordHash: string;

  @Column()
  @Exclude()
  refreshToken: string;
}
```

---

## Documentation Standards

### Code Comments

```typescript
// ✅ Good - Explain WHY, not WHAT
/**
 * Calculate overtime hours based on attendance policy.
 * 
 * Overtime is only counted after the first 8 hours of work.
 * Part-time employees have a 4-hour threshold instead.
 * 
 * @param attendance - The attendance record to calculate overtime for
 * @param policy - The applicable attendance policy
 * @returns The number of overtime hours (0 if none)
 */
function calculateOvertimeHours(
  attendance: Attendance,
  policy: AttendancePolicy
): number {
  const threshold = policy.isPartTime ? 4 : 8;
  return Math.max(0, (attendance.totalWorkingHours ?? 0) - threshold);
}

// ❌ Bad - Stating the obvious
// Add 1 to counter
counter++;
```

### JSDoc for Public APIs

```typescript
/**
 * @description Retrieves paginated list of employees with filtering
 * @param options - Query options for filtering and pagination
 * @returns Promise resolving to paginated employee list
 * @throws {UnauthorizedException} If user is not authenticated
 * @throws {ForbiddenException} If user lacks required permissions
 * 
 * @example
 * const employees = await employeeService.findAll({
 *   page: 1,
 *   limit: 20,
 *   departmentId: 'dept-123'
 * });
 */
async findAll(options: EmployeeQueryOptions): Promise<PaginatedResult<Employee>> {
  // Implementation
}
```

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-01-31 | Team | Initial standards |
