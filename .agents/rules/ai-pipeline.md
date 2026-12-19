---
trigger: always_on
---

# SolarBest Energy — AI Pipeline

## Source
Derived from PRD section 8.10. The PRD defines AI Solar Recommendation Assistant, AI Customer Support Assistant, AI Quote Generator, AI Upsell/Cross-Sell Engine, and safety controls.

## AI Architecture Principle
AI is an assistance layer, not the authoritative source for financial, compatibility, authorization, or safety-critical decisions.

## Pipeline
1. Receive user request.
2. Authenticate user where required.
3. Apply input validation.
4. Apply prompt filtering/moderation.
5. Retrieve trusted SolarBest data.
6. Run deterministic solar calculations where applicable.
7. Build constrained model context.
8. Call approved AI provider.
9. Validate model output against a schema.
10. Apply business-rule validation.
11. Return safe response.
12. Log required telemetry without unnecessarily storing sensitive data.

## Solar Recommendation
The PRD expects recommendations for:
- inverter size
- battery capacity
- panel quantity
- compatible accessories
- estimated installation cost

The deterministic calculator should establish the technical baseline. AI may explain, personalize, compare, and guide the user.

## Customer Support
AI can assist with:
- FAQs
- order assistance
- warranty guidance
- installation support
- product recommendations

For account/payment/order actions, the assistant must call authorized server-side tools rather than inventing status.

## Quote Generator
AI-generated quotes must be grounded in:
- approved product catalog
- current pricing
- compatibility rules
- installation pricing rules
- applicable fees

Final totals must be calculated by application code.

## Upsell/Cross-Sell
Recommendations must respect compatibility and availability rules before being displayed.

## Providers
The PRD mentions Claude, DeepSeek, and OpenAI APIs. Provider selection/routing is a product/architecture decision and must be centralized behind an AI provider interface.

## AI Safety
Required by PRD:
- prompt filtering
- moderation layer
- rate limiting
- logging
- monitoring

## Hallucination Controls
Never let the model:
- invent product specifications
- invent prices
- claim payment success
- claim installer arrival without system evidence
- change authorization
- create unsupported warranties

## Observability
Track:
- provider
- model
- latency
- success/failure
- token/cost metrics where available
- safety blocks
- user feedback

Do not log raw sensitive information unnecessarily.
