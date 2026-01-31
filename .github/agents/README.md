# HRIS Development Agents

This directory contains AI agent definitions for the HRIS development team. Each agent is specialized for a specific role and can be used with GitHub Copilot or other AI assistants.

## Agent List

| Agent | File | Primary Focus |
|-------|------|---------------|
| **Solutions Architect** | [solutions-architect.md](./solutions-architect.md) | System design, APIs, database, security |
| **Dev Lead** | [dev-lead.md](./dev-lead.md) | Code reviews, standards, quality gates |
| **Frontend Developer** | [frontend-developer.md](./frontend-developer.md) | React, TypeScript, state management |
| **Backend Developer** | [backend-developer.md](./backend-developer.md) | NestJS, APIs, database, auth |
| **UI/UX Designer** | [ui-ux-designer.md](./ui-ux-designer.md) | Design system, layouts, accessibility |
| **QA Tester** | [qa-tester.md](./qa-tester.md) | Test cases, bug reports, E2E testing |
| **Business Analyst** | [business-analyst.md](./business-analyst.md) | Requirements gathering, user stories |

## How to Use These Agents

### With GitHub Copilot Chat

1. Open a new chat in VS Code
2. Reference the agent file: `@workspace See .github/agents/business-analyst.md`
3. Ask your question with the agent context

### With Claude or ChatGPT

1. Open the relevant agent file
2. Copy the **System Prompt** section
3. Paste it at the start of a new conversation
4. Proceed with your questions

### With GitHub Copilot Workspace (when available)

These agent files are structured to work with GitHub Copilot's agent mode when fully released.

## Agent Capabilities

### Solutions Architect
- Database schema design (Mermaid ERD)
- API contract definitions (OpenAPI)
- System architecture diagrams
- Architecture Decision Records (ADRs)

### Dev Lead
- Code review feedback
- Coding standards enforcement
- Technical decision guidance
- Best practices recommendations

### Frontend Developer
- React component implementation
- RTK Query API integration
- Form handling with React Hook Form + Zod
- Tailwind CSS styling

### Backend Developer
- NestJS module/controller/service patterns
- TypeORM entity definitions
- DTO validation with class-validator
- Swagger documentation

### UI/UX Designer
- Component specifications
- Layout patterns
- Tailwind class recommendations
- Accessibility guidelines

### QA Tester
- Test case templates
- Bug report format
- E2E test examples (Cypress)
- API test scenarios

### Business Analyst
- User story creation
- Acceptance criteria definition
- Business rule documentation
- Process flow diagrams

## Quick Reference

### Starting a Feature

1. **BA Agent**: Gather requirements, create user stories
2. **Solutions Architect Agent**: Design database, APIs
3. **UI/UX Agent**: Create mockups, specifications
4. **Backend Agent**: Implement APIs
5. **Frontend Agent**: Implement UI
6. **QA Agent**: Create test cases, report bugs
7. **Dev Lead Agent**: Review code, ensure quality

### Common Prompts

**For BA Agent:**
```
I need to implement [feature]. What requirements should I gather?
What user stories do we need for [module]?
```

**For Solutions Architect:**
```
Design the database schema for [module]
Create the API spec for [feature]
```

**For Development:**
```
Implement a [component/service] for [feature]
Review this code for [concerns]
```

**For QA:**
```
Create test cases for [feature]
How should I report this bug?
```

## Customization

These agents can be customized for your team's specific needs:

1. Update tech stack versions as needed
2. Add project-specific business rules
3. Include team conventions
4. Add integration specifics

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-01-31 | Initial agent definitions |
