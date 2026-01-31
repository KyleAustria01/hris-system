# HRIS Development Workflow

## Git Workflow

### Branch Strategy (GitFlow)

```
main (production)
  │
  └── develop (integration)
        │
        ├── feature/HRIS-XXX-feature-name
        ├── bugfix/HRIS-XXX-bug-description
        ├── hotfix/HRIS-XXX-critical-fix
        └── release/v1.0.0
```

### Branch Naming Convention

| Type | Pattern | Example |
|------|---------|---------|
| Feature | `feature/HRIS-{ticket}-{description}` | `feature/HRIS-101-employee-crud` |
| Bugfix | `bugfix/HRIS-{ticket}-{description}` | `bugfix/HRIS-102-login-validation` |
| Hotfix | `hotfix/HRIS-{ticket}-{description}` | `hotfix/HRIS-103-security-patch` |
| Release | `release/v{major}.{minor}.{patch}` | `release/v1.0.0` |

### Commit Message Format

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting, missing semicolons, etc.
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(attendance): add clock-in/clock-out API endpoints

- Implement POST /attendance/clock-in
- Implement POST /attendance/clock-out
- Add geolocation support

Closes HRIS-101
```

---

## Pull Request Process

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Feature
- [ ] Bug fix
- [ ] Refactoring
- [ ] Documentation

## Related Tickets
HRIS-XXX

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-reviewed the code
- [ ] Added/updated unit tests
- [ ] All tests passing
- [ ] Updated documentation
- [ ] No console.log or debug statements

## Screenshots (if applicable)
[Add screenshots for UI changes]

## Testing Instructions
1. Step 1
2. Step 2
```

### Review Process

1. **Developer** creates PR against `develop`
2. **Automated checks** run (lint, tests, build)
3. **Peer review** by another developer
4. **Dev Lead** final review and approval
5. **Merge** using squash and merge
6. **Delete** feature branch after merge

### Code Review Guidelines

**Reviewer Responsibilities:**
- Check code logic and correctness
- Verify adherence to coding standards
- Ensure proper error handling
- Validate test coverage
- Review security implications
- Check for performance issues

**Review Checklist:**
- [ ] Logic is correct and efficient
- [ ] Error handling is comprehensive
- [ ] Types are properly defined (TypeScript)
- [ ] No hardcoded values
- [ ] Follows DRY principles
- [ ] Security considerations addressed
- [ ] Tests cover edge cases

---

## Sprint Workflow

### Sprint Cycle (2 weeks)

```
Day 1: Sprint Planning
├── Review backlog
├── Story point estimation
├── Sprint goal definition
└── Task assignment

Days 2-9: Development
├── Daily standups (15 min)
├── Feature development
├── Code reviews
├── Bug fixes
└── Testing

Day 10: Code Freeze
├── Complete all development
├── Final code reviews
└── Merge to develop

Days 11-12: Testing
├── QA testing
├── Bug fixes
└── Regression testing

Day 13: UAT & Demo
├── User acceptance testing
├── Sprint demo
└── Stakeholder feedback

Day 14: Retrospective & Release
├── Sprint retrospective
├── Release preparation
└── Deploy to staging/production
```

### Story Point Estimation

| Points | Complexity | Time Estimate | Example |
|--------|------------|---------------|---------|
| 1 | Trivial | < 2 hours | Text change, config update |
| 2 | Simple | 2-4 hours | Simple form field, minor fix |
| 3 | Moderate | 4-8 hours | New component, API endpoint |
| 5 | Complex | 1-2 days | Feature with multiple components |
| 8 | Very Complex | 2-3 days | Large feature, integration |
| 13 | Epic | 3-5 days | Major feature, should be split |

---

## Feature Development Flow

### 1. Requirements Phase (BA)

```mermaid
graph LR
    A[Stakeholder Request] --> B[BA Analysis]
    B --> C[User Stories]
    C --> D[Acceptance Criteria]
    D --> E[Tech Review]
```

**Deliverables:**
- User story in Jira/backlog
- Acceptance criteria
- Business rules documented
- Priority assigned

### 2. Design Phase (UI/UX)

```mermaid
graph LR
    A[User Story] --> B[Wireframes]
    B --> C[Mockups]
    C --> D[Design Review]
    D --> E[Final Design]
```

**Deliverables:**
- Figma designs
- Component specifications
- Responsive breakpoints
- Interaction notes

### 3. Architecture Phase (SA + Dev Lead)

```mermaid
graph LR
    A[Requirements] --> B[Tech Spec]
    B --> C[API Design]
    C --> D[DB Schema]
    D --> E[Architecture Review]
```

**Deliverables:**
- Technical specification
- API contract (OpenAPI)
- Database schema changes
- Sequence diagrams (if needed)

### 4. Development Phase

```mermaid
graph LR
    A[Create Branch] --> B[Backend Dev]
    A --> C[Frontend Dev]
    B --> D[Unit Tests]
    C --> E[Unit Tests]
    D --> F[PR + Review]
    E --> F
    F --> G[Merge]
```

**Parallel Development:**
- Backend: API endpoints, business logic
- Frontend: UI components, integration
- Both: Unit tests, documentation

### 5. Testing Phase (QA)

```mermaid
graph LR
    A[Dev Complete] --> B[Deploy Staging]
    B --> C[Functional Test]
    C --> D{Pass?}
    D -->|No| E[Bug Report]
    E --> F[Fix]
    F --> C
    D -->|Yes| G[Regression Test]
    G --> H[Sign-off]
```

**Testing Types:**
- Functional testing
- Regression testing
- API testing
- Cross-browser testing
- Accessibility testing

### 6. Release Phase

```mermaid
graph LR
    A[QA Sign-off] --> B[UAT]
    B --> C[Release Notes]
    C --> D[Deploy Production]
    D --> E[Smoke Test]
    E --> F[Monitor]
```

---

## Environment Strategy

| Environment | Branch | Purpose | Deployment |
|-------------|--------|---------|------------|
| Development | `develop` | Integration testing | Auto on merge |
| Staging | `release/*` | UAT, QA testing | Manual trigger |
| Production | `main` | Live system | Manual with approval |

### Environment URLs

```
Development: https://dev-hris.company.com
Staging:     https://staging-hris.company.com
Production:  https://hris.company.com
```

---

## CI/CD Pipeline

### Pipeline Stages

```yaml
stages:
  - lint          # Code linting
  - test          # Unit tests
  - build         # Build applications
  - security      # Security scanning
  - deploy        # Deploy to environment
  - e2e           # E2E tests (staging)
```

### Quality Gates

| Gate | Requirement |
|------|-------------|
| Lint | 0 errors, 0 warnings |
| Unit Tests | All passing |
| Coverage | >= 80% on new code |
| Build | Successful |
| Security | No high/critical vulnerabilities |
| E2E | All critical paths passing |

---

## Handoff Documentation

### Dev to QA Handoff

**Required Information:**
```markdown
## Feature: [Feature Name]
## Ticket: HRIS-XXX
## Developer: [Name]
## Date: [Date]

### Feature Description
Brief description of what was implemented

### Test Credentials
- URL: [Staging URL]
- User: [Test user]
- Password: [Test password]

### Test Scenarios to Cover
1. Scenario 1
2. Scenario 2
3. Edge cases

### Known Limitations
- Limitation 1
- Limitation 2

### Related Documentation
- API docs: [Link]
- Design: [Figma link]
```

### QA to BA/UAT Handoff

**Required Information:**
```markdown
## Feature: [Feature Name]
## Ticket: HRIS-XXX
## QA Tester: [Name]
## Date: [Date]

### Test Summary
- Total test cases: X
- Passed: X
- Failed: X
- Blocked: X

### Issues Found
| ID | Severity | Status |
|----|----------|--------|
| Bug-1 | High | Fixed |
| Bug-2 | Low | Open |

### Ready for UAT
- [ ] All critical bugs fixed
- [ ] Regression testing complete
- [ ] UAT test scripts prepared

### UAT Instructions
1. Step 1
2. Step 2
```

---

## Emergency Procedures

### Hotfix Process

1. Create hotfix branch from `main`
2. Implement fix with minimal changes
3. Get expedited review from Dev Lead
4. Deploy to staging for quick validation
5. Deploy to production
6. Merge back to `develop` and `main`

### Rollback Process

1. Identify issue in production
2. Notify team lead immediately
3. Revert to previous release if critical
4. Document incident
5. Schedule post-mortem

---

## Version History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-01-31 | Team | Initial workflow documentation |
