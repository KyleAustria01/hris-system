# GitHub Copilot Coding Agent - Custom Agents

This directory contains custom agent profiles for GitHub Copilot Coding Agent. These specialized agents can be assigned to issues to autonomously work on HRIS-related tasks.

## Available Agents

| Agent | Description | Use For |
|-------|-------------|---------|
| `solutions-architect` | System design & architecture | Database schemas, API design, security architecture, ADRs |
| `dev-lead` | Technical leadership | Code reviews, coding standards, technical decisions |
| `frontend-developer` | React/TypeScript UI | Components, Redux/RTK Query, forms, accessibility |
| `backend-developer` | NestJS API development | REST APIs, TypeORM, authentication, business logic |
| `ui-ux-designer` | User experience & design | Wireframes, design system, Tailwind CSS, accessibility |
| `qa-tester` | Quality assurance | Test cases, E2E tests, API tests, bug reports |
| `business-analyst` | Requirements gathering | User stories, acceptance criteria, business rules |

## How to Use

### In GitHub Issues

1. Create an issue describing the task
2. Assign the issue to `@copilot` (GitHub Copilot)
3. Optionally mention the specific agent in the issue body:
   ```
   @copilot use solutions-architect
   Design the database schema for the leave management module
   ```

### In Pull Requests

Copilot will use the appropriate agent based on the files being modified.

## Agent Profile Format

Each agent follows the GitHub Copilot Coding Agent format:

```markdown
---
name: agent-name
description: Brief description of the agent's purpose
---

Prompt instructions and context...
```

## Requirements

- GitHub Copilot Pro, Pro+, Business, or Enterprise plan
- Copilot Coding Agent enabled for the repository

## Learn More

- [About Custom Agents](https://docs.github.com/en/copilot/concepts/agents/coding-agent/about-custom-agents)
- [Creating Custom Agents](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-custom-agents)
