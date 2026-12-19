---
trigger: always_on
---

# SolarBest Energy — Coding Standard

## Source
Based on SolarBest Energy PRD v1.0, especially the unified Next.js + TypeScript + PostgreSQL + Prisma architecture.

## General
- TypeScript strict mode.
- Prefer explicit types at domain boundaries.
- Avoid `any`; use `unknown` and validate.
- Keep functions small and single-purpose.
- Keep business logic out of React presentation components.
- Prefer composition over inheritance.
- Use immutable data patterns where practical.

## Naming
- Components: PascalCase.
- Functions/variables: camelCase.
- Constants: UPPER_SNAKE_CASE where genuinely constant.
- Database fields: consistent snake_case or Prisma's established project convention; do not mix conventions arbitrarily.
- API routes/resources: predictable REST-style nouns.
- Boolean variables should read naturally: `isActive`, `hasWarranty`, `canInstall`.

## Validation
Validate all external input:
- forms
- API requests
- webhooks
- query parameters
- uploaded files
- AI responses
- third-party API responses

Use a schema-validation layer consistently.

## Errors
Never expose stack traces or internal secrets to users.
Return stable error codes/messages for client handling and detailed structured logs server-side.

## Database
Use Prisma for application access. Avoid raw SQL unless required for a measured performance or database-specific need.

## React / Next.js
- Keep server-side work on the server.
- Use client components only where interactivity requires them.
- Do not place secrets in client components.
- Avoid fetching the same data repeatedly when server composition can provide it once.

## Testing
Critical business logic must have automated tests:
- solar calculations
- compatibility rules
- payment verification
- order state transitions
- installer booking
- warranty eligibility
- authorization

## Comments
Comments explain why, not what. Avoid comments that merely restate code.
