---
trigger: always_on
---

# SolarBest Energy — Money & Billing

## Source
Derived from the PRD payment, monetization, MVP, and risk sections.

## Revenue Model
The PRD identifies:
- product margin
- installation commission
- vendor subscription/listing fees
- maintenance subscriptions
- financing commission/revenue share

## Payment Providers
The PRD lists:
- Paystack
- Flutterwave
- Google Pay

The implementation must establish one internal payment abstraction so provider-specific logic does not spread throughout the application.

## Money Representation
Never use floating-point numbers for monetary accounting.

Store monetary values using integer minor units where the provider/currency model supports it, together with an explicit currency code.

Example:
- `amountMinor = 1500000`
- `currency = NGN`

## Order Amounts
An order should retain an immutable financial snapshot:
- subtotal
- shipping
- installation fee
- discounts
- tax/other applicable charges
- total
- currency

Never recalculate historical invoices from mutable product prices.

## Payment Lifecycle
Recommended internal states:
- pending
- processing
- successful
- failed
- cancelled
- refunded
- partially_refunded

Provider status must be mapped into internal states.

## Installments
The PRD requires installment/deposit + balance support. Model:
- agreement/plan
- amount due
- amount paid
- remaining balance
- due dates
- payment attempts
- status

Do not mark an order fully paid until the defined financial conditions are satisfied.

## Refunds
Refunds must be:
- authorized
- recorded
- idempotent
- linked to the original payment/order
- reflected in accounting records

## Invoices
Invoices should contain a historical snapshot of:
- customer
- seller/vendor
- line items
- quantities
- unit prices
- discounts
- fees
- total
- currency
- payment status
- issue date

## Reconciliation
Create a reconciliation process between:
- internal payment records
- provider transactions
- order state

Payment reconciliation is an operational control, not only a UI feature.

## Fraud Controls
PRD risks include payment fraud. Implement:
- webhook verification
- duplicate transaction protection
- suspicious payment monitoring
- administrative review for exceptional cases
- audit logs

## Important Product Decision
The PRD lists multiple payment providers but does not specify the final production provider-routing policy. That decision must be made before payment architecture is considered final.
