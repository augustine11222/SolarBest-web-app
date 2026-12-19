---
trigger: always_on
---

# SolarBest Energy — Security Standard

## Source
Derived from the PRD Security and Risk sections: HTTPS everywhere, JWT authentication, RBAC, audit logs, fraud detection, encrypted payments, payment verification, KYC/certification review, and fraud monitoring.

## Security Model
Use defense in depth:
1. Authentication
2. Authorization
3. Input validation
4. Secure data access
5. Auditability
6. Rate limiting
7. Monitoring
8. Incident response

## Authentication
The PRD requires:
- email registration
- phone registration
- OTP
- Google login
- password reset
- role-based access

Sessions/tokens must be securely managed. Never store raw passwords. Password reset and OTP tokens must be short-lived, single-use, and protected against enumeration.

## Authorization
RBAC roles:
- customer
- installer
- vendor
- admin

Authorization must also check resource ownership. A valid customer session must not permit access to another customer's order, warranty, booking, or personal data.

## Payments
Never trust client-side payment status. Verify provider transactions server-side and process provider webhooks idempotently.

## Webhooks
- Verify signatures where supported.
- Reject malformed/unauthenticated events.
- Store event identifiers to prevent replay/duplicate processing.
- Make handlers idempotent.

## AI Security
The PRD requires:
- prompt filtering
- moderation
- rate limiting
- logging and monitoring

AI output must be treated as untrusted data. Never allow AI output to directly execute privileged actions.

## Upload Security
- Validate MIME type and file signature where feasible.
- Enforce file-size limits.
- Generate safe object keys.
- Store private operational documents privately.
- Use signed URLs for controlled access.
- Scan or quarantine risky uploads before operational use.

## Audit Logs
Audit high-risk actions:
- role changes
- installer approval
- vendor changes
- payment state changes
- refunds
- warranty claims
- booking state changes
- admin actions
- sensitive data access

## Privacy
Collect only data needed for product functionality. Location tracking must be purpose-bound and retained only as long as operationally necessary.

## Production Requirements
- HTTPS
- secrets in environment/secret management
- least-privilege credentials
- database backups
- monitoring and alerting
- dependency/security updates
- disaster recovery plan
