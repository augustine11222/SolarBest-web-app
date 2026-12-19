---
trigger: always_on
---

# SolarBest Energy — Engineering Conventions

## Product Terminology
Use the PRD terminology consistently:
- Customer
- Installer
- Vendor
- Admin
- Product
- Solar Kit
- Order
- Booking
- Warranty
- AI Assistant
- Tracking
- Quote

Avoid creating synonyms for domain entities without a documented reason.

## Application Organization
A recommended unified Next.js structure:

app/
  (customer)/
  installer/
  vendor/
  admin/
  api/

components/
lib/
  auth/
  payments/
  ai/
  maps/
  storage/
  notifications/
  solar/
  compatibility/

prisma/
tests/

## Domain Boundaries
Keep these concerns isolated:
- authentication/authorization
- commerce
- solar calculations
- compatibility
- payments
- installers/bookings
- tracking
- warranties
- AI
- storage
- notifications

## State Transitions
State-changing operations should be explicit and validated. Do not allow arbitrary status updates from the client.

## API Convention
Each API operation must define:
- input
- authorization
- validation
- domain action
- response
- error behavior
- audit behavior where applicable

## Time
Store timestamps in UTC. Convert to local time only at presentation boundaries.

## IDs
Use non-sequential identifiers for externally exposed resources where appropriate.

## Configuration
All environment-specific configuration belongs in environment variables or managed configuration. Never commit secrets.

## Documentation
When domain behavior changes, update the relevant context document and tests.
