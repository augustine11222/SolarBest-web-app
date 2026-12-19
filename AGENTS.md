# SolarBest Energy — AGENTS.md

## Purpose
This file defines the engineering operating rules for SolarBest Energy. It is derived from the SolarBest Energy PRD v1.0 (May 2026), which defines the product as an AI-powered solar commerce, installer marketplace, and solar advisory platform.

## Product Source of Truth
The PRD is the product source of truth. The platform must support:
- solar product commerce
- solar sizing/calculation
- installer booking and management
- order and installation tracking
- warranty management
- payments/installments
- AI assistance
- WhatsApp support
- admin/vendor/installer/customer workflows

PRD reference: Executive Summary and Product Overview.

## Architecture
Use the PRD's unified full-stack architecture:
- Next.js
- TypeScript
- PostgreSQL
- Prisma ORM
- NextAuth
- Redis
- Cloudinary/object storage
- Socket.io or Pusher for real-time features

Keep frontend and backend capabilities in one application ecosystem. Avoid creating unnecessary independent services during MVP.

## Core Engineering Principles
1. Type safety first.
2. Server-side authorization is mandatory.
3. Business rules must live in reusable domain/service modules, not UI components.
4. Payment state is verified server-to-server.
5. Product compatibility must be deterministic and auditable.
6. AI recommendations must not silently replace deterministic solar calculations.
7. Every important operational transition must be traceable.
8. Prefer simple, maintainable MVP implementations over premature infrastructure.
9. Design for the PRD's future scale target of 1M+ users without overbuilding.
10. Never expose secrets, payment keys, AI keys, or privileged database credentials to clients.

## Roles
The PRD defines:
- customer
- installer
- vendor
- admin

Every protected route/action must enforce the appropriate role and ownership checks.

## Feature Priority
MVP includes onboarding, solar calculator, ecommerce, payments, AI assistant, map/GPS tracking, installation booking, order tracking, WhatsApp support, reviews, warranty tracking, and admin dashboard.

Out-of-scope features such as IoT monitoring, AR roof preview, smart diagnostics, and advanced AI recommendations must not be added to MVP unless explicitly approved.

## Definition of Done
A feature is not complete until:
- requirements are mapped to the PRD;
- authorization is tested;
- validation and error states exist;
- relevant audit events exist;
- mobile UX is considered;
- tests cover critical business logic;
- observability is sufficient for production debugging;
- documentation is updated where behavior changes.

## Senior Review Gate
Before merging a major feature, review:
- security
- data integrity
- payment correctness
- failure/retry behavior
- performance
- accessibility
- mobile behavior
- operational supportability
- alignment with PRD scope
