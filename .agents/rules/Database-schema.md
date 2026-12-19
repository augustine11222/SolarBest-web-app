---
trigger: always_on
---

# SolarBest Energy — Database Schema

## Source
The PRD explicitly identifies Users, Products, Orders, Installers, Bookings, AI Conversations, Tracking Logs, and Warranties as core tables. This document preserves those domains and expands only where required to make the stated workflows representable.

## Core Entities

### User
Fields:
- id
- role
- email
- phone
- password_hash/reference
- profile data
- created_at
- updated_at

Roles:
customer | installer | vendor | admin

### Product
Fields:
- id
- vendor_id
- category_id
- name
- description
- wattage
- price_minor
- currency
- stock
- warranty information
- compatibility rules
- status
- created_at
- updated_at

### Order
Fields:
- id
- user_id
- payment_status
- delivery_status
- tracking_status
- installer_tracking_id
- subtotal_minor
- fees_minor
- discount_minor
- total_minor
- currency
- created_at
- updated_at

### OrderItem
Required to represent ecommerce line items:
- id
- order_id
- product_id
- quantity
- unit_price_minor
- currency
- product_snapshot

### Installer
Fields from PRD:
- id
- user/user_id
- certifications
- ratings
- completed_jobs
- availability
- current_latitude
- current_longitude
- service_radius

### Booking
- id
- installer_id
- customer_id
- order_id where applicable
- scheduled_date
- status
- service_price
- created_at
- updated_at

### AIConversation
PRD fields:
- id
- user_id
- prompt
- response
- created_at

Production implementation should additionally consider conversation/session identifiers and model/provider metadata.

### TrackingLog
PRD fields:
- id
- installer_id
- latitude
- longitude
- timestamp
- order_id

### Warranty
PRD fields:
- id
- order_item_id
- user_id
- expiry_date
- claim_status
- created_at
- updated_at

Warranties are linked to the purchased order item, not the catalog product, so each warranty instance tracks a specific customer's purchased unit.

## Supporting Tables
The stated PRD workflows also require:
- categories
- vendors
- addresses
- payments
- payment_events
- refunds
- invoices
- reviews
- warranty_claims
- notifications
- audit_logs
- uploaded_files
- installer_service_areas

These support the PRD's ecommerce, vendor, payment, review, warranty, tracking, admin, and upload workflows.

## Relationships
- User 1:N Orders
- Order 1:N OrderItems
- Product 1:N OrderItems
- Vendor 1:N Products
- User/Installer 1:N Bookings
- Order 0:N Bookings
- Installer 1:N TrackingLogs
- Order 1:N TrackingLogs
- OrderItem 0:1 Warranty
- User 1:N AIConversations

## Integrity
Use foreign keys, unique constraints, indexes, and transactional writes for critical state transitions.

Index high-volume access paths:
- user_id
- order_id
- installer_id
- payment/provider reference
- booking scheduled date
- tracking timestamp
- product category/status
