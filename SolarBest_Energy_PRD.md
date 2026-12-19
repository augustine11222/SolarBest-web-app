Product Requirements Document (PRD)
SolarBest Energy — AI-Powered Solar Commerce & Installation Platform
Version: 1.0 Prepared By: Senior Product Management & Software Architecture Team Date: May 2026 Product Type: Ecommerce + Installer Marketplace + Solar Advisory Platform

1. Executive Summary
Product Name
SolarBest Energy
Alternative Internal Brand Variations:
SolarBest

2. Product Overview
SolarBest is a digital platform that enables users to:
buy solar products
calculate solar power requirements
book professional installers
track orders and installations
manage warranties
access financing/installment payments
The platform combines:
ecommerce
solar advisory
installer marketplace
logistics coordination
after-sales support
into one unified experience.

3. Problem Statement
Millions of users in Nigeria and Africa face:
unstable electricity
poor access to reliable solar products
difficulty understanding solar sizing
lack of trusted installers
fake or incompatible products
lack of financing options
Current solar buying experiences are fragmented and mostly handled manually through WhatsApp or offline vendors.
Users struggle to:
know what products to buy
estimate power requirements
compare solutions
trust installers
track installations

4. Product Vision
To become the easiest and most trusted platform for transitioning homes and businesses to solar energy.

5. Product Goals
Business Goals
Increase solar adoption
Digitize solar commerce
Build recurring revenue streams
Become a trusted installer marketplace
Enable scalable vendor partnerships

User Goals
Users should be able to:
understand their solar needs
purchase correct products
book trusted installers
pay flexibly
track installations
manage warranties easily

6. Target Users
Primary Users
A. Homeowners
Needs:
backup electricity
inverter systems
affordable financing
trusted installation

B. Small Businesses
Needs:
reliable power
operational continuity
commercial solar packages
Examples:
salons
pharmacies
restaurants
shops
offices

C. Installers
Needs:
job opportunities
earnings dashboard
lead generation
scheduling system

D. Vendors
Needs:
product listing
inventory management
sales analytics

7. Product Scope
In Scope (MVP)
user onboarding
solar calculator
ecommerce functionality
product catalog
order management
payment processing
installment payment support
installer booking
installer management
order tracking
WhatsApp support
warranty tracking
admin dashboard

Out of Scope (Post-MVP)
IoT monitoring
AR roof preview
smart panel diagnostics
advanced AI recommendations

8. Core Features
8.1 User Authentication
Description
Secure user account creation and login.
Features
email registration
phone registration
OTP verification
Google login
password reset
role-based access
Roles
customer
installer
vendor
admin

8.2 Onboarding Flow
For installer
Vendor
customer
Description
Personalized onboarding experience.
User Inputs
home type
apartment size
business type
appliances used
electricity challenges
budget range
Goals
personalize recommendations
collect energy requirements
improve conversions

8.3 Solar Calculator
Description
Calculates recommended solar setup.
Inputs
appliances
quantity
usage hours
Outputs
inverter size
battery requirement
panel quantity
estimated backup duration
estimated cost
Example
Input:
1 fridge
2 TVs
5 bulbs
2 fans
Output:
3kVA inverter
2 batteries
4 panels

8.4 Product Catalog
Description
Displays solar products and bundles.
Product Categories
inverters
batteries
solar panels
charge controllers
cables
accessories
solar kits
Solar light
Features
product search
category filtering
compatibility recommendations
sorting
reviews
ratings
stock availability

8.5 Curated Solar Kits
Description
Pre-configured solar packages.
Examples
Starter Home Kit
Small Shop Kit
Duplex Kit
Commercial Office Kit
Benefits
simplifies buying
improves trust
increases conversion

8.6 Product Details Page
Required Information
specifications
wattage
compatibility
warranty
backup duration
installation availability
reviews
delivery information
Additional Features
product images
video demos
FAQs

8.7 Smart Compatibility Engine
Description
Prevents incompatible purchases.
Example Rules
incompatible battery voltage warning
insufficient panel wattage warning
inverter overload warning
Benefits
reduces refunds
improves trust
reduces support tickets

8.8 Shopping Cart & Checkout
Features
add to cart
quantity management
shipping calculation
compatibility alerts
promo codes
installment options
order summary

8.9 Payments
Payment Providers
Paystack
Flutterwave
Google Pay
Payment Methods
card payments
bank transfer
USSD
installment payment
deposit + balance
Features
payment verification
split payment support
invoice generation

8.10 AI Integration System
Description
AI-powered assistance integrated across the platform to improve customer experience, recommendation accuracy, support automation, and operational efficiency.
AI Features
A. AI Solar Recommendation Assistant
Users can interact with an AI assistant by typing:
appliances they own
electricity problems
budget range
expected backup duration
The AI recommends:
inverter size
battery capacity
number of panels
compatible accessories
estimated installation cost

B. AI Customer Support Assistant
Features:
automated FAQs
order assistance
warranty guidance
installation support
product recommendation assistance

C. AI Quote Generator
Automatically generates:
smart quotations
system recommendations
estimated energy consumption
installation estimates

D. AI Upsell & Cross-Sell Engine
The system recommends:
compatible batteries
upgraded inverters
additional panels
maintenance subscriptions

Recommended AI APIs
Claude API
DeepSeek API
OpenAI API

AI Safety Requirements
prompt filtering
moderation layer
rate limiting
logging & monitoring
8.11 Map & Tracking System
Description
Real-time location and logistics tracking system.
Features
A. Installer Live Tracking
Customers can:
view installer location
track installer ETA
receive arrival notifications

B. Delivery Tracking
Customers can:
monitor product delivery
receive dispatch notifications
track shipment progress

C. Service Area Mapping
The system should:
display installer coverage areas
suggest nearest installers
optimize route planning

D. GPS Verification
Installers must:
confirm arrival via GPS
verify installation completion
upload geo-tagged images

Recommended Map APIs
Google Maps API
Mapbox API
OpenStreetMap

Tracking Features
live location updates
route estimation
geofencing
distance calculation
navigation support

8.12 Installer Booking
Description
Allows users to schedule installations.
Features
installer selection
installer ratings
available dates
booking calendar
service pricing
installation tracking

8.13 Installer Dashboard
Features
Installer should have login onboarding flow
assigned jobs
earnings dashboard
schedule management
navigation support
job completion upload
customer communication
availability status

8.14 Order Tracking
Features
processing status
dispatched status
delivery updates
installer arrival updates
proof of delivery

8.15 Warranty Management
Features
digital warranty cards
warranty expiration tracking
warranty claims
support ticket system

8.16 WhatsApp Support Integration
Features
customer support chat
order inquiries
quotation requests
abandoned cart reminders
Integration Options
WhatsApp Cloud API
Twilio WhatsApp API

8.17 Reviews & Ratings
Features
product reviews
installer reviews
image uploads
verification badges

8.18 Admin Dashboard
Features
user management
installer approval
inventory management
vendor management
order management
payment tracking
analytics dashboard
refund management
dispute resolution

9. Non-Functional Requirements
Performance
page load under 3 seconds
scalable backend architecture
optimized mobile experience
optimized web app experience

Security
encrypted payments
JWT authentication
role-based authorization
audit logs
fraud detection
HTTPS everywhere

Scalability
System should support:
1M+ users
multi-vendor support
future regional expansion

Reliability
99.9% uptime target
automated backups
disaster recovery strategy

10. Unified Full-Stack Architecture
Architecture Strategy
SolarBest Energy will use a unified full-stack architecture where frontend and backend are combined into one application ecosystem.
This approach reduces:
development complexity
deployment overhead
maintenance cost
API duplication
authentication inconsistencies
It also accelerates MVP delivery.

10.1 Recommended Full-Stack Framework
Primary Recommendation
Next.js
Why Next.js
Next.js supports:
frontend UI
backend APIs
server-side rendering
authentication
file uploads
AI integrations
real-time features
inside one codebase.

10.2 Frontend + Backend Combined Structure
Unified Monorepo Structure
Example:
/apps /web /app /components /api /dashboard /installer /admin
This architecture allows:
customer dashboard
installer dashboard
vendor dashboard
admin dashboard
inside one scalable application.

10.3 Recommended Technology Stack
Full-Stack Framework
Next.js
TypeScript
Database
PostgreSQL
ORM
Prisma ORM
Authentication
NextAuth
Real-Time Features
Socket.io OR
Pusher
Caching
Redis
Storages
Cloudinary

10.4 Infrastructure
Cloud Providers
AWS
Google Cloud
DigitalOcean
Services
object storage
CDN
push notifications
monitoring

10.5 APIs
Third-Party APIs
Paystack API
Flutterwave API
WhatsApp API
Google Maps API
OpenAI API
Claude API
Deepseek
Mapbox API
Resend API
11. Database Design
Core Tables
Users
id
role
email
phone
password
profile data

Products
id
category
wattage
price
stock
warranty
compatibility rules

Orders
id
user_id
payment_status
delivery_status
tracking_status
installer_tracking_id
total_amount

Installers
id
certifications
ratings
completed_jobs
availability
current_latitude
current_longitude
service_radius

Bookings
id
installer_id
customer_id
scheduled_date
status

AI Conversations
id
user_id
prompt
response
created_at

Tracking Logs
id
installer_id
latitude
longitude
timestamp
order_id

Warranties
id
product_id
expiry_date
claim_status

12. User Flows
12.1 Customer Journey
User downloads app
User completes onboarding
User uses solar calculator
System recommends package
User purchases products
User books installer
Order processed
Installer completes setup
User tracks warranty

12.2 Installer Journey
Installer registers
Admin verifies installer
Installer receives jobs
Installer completes installation
Customer rates installer
Installer receives payment

13. Analytics & Reporting
Business Analytics
total sales
top products
installer performance
conversion rate
abandoned cart rate
repeat customers

Operational Analytics
delivery time
installation success rate
refund rate
inventory turnover

14. Monetization Strategy
Revenue Streams
Product Margin
Profit from product sales.

Installation Commission
Percentage from installer bookings.

Vendor Subscription
Vendor listing fees.

Maintenance Subscription
Recurring maintenance plans.

Financing Commission
Revenue share from financing partners.

15. MVP Definition
MVP Features
onboarding
solar calculator
ecommerce store
payments
AI assistant integration
map & GPS tracking
installation booking
order tracking
WhatsApp support
reviews
warranty tracking
admin dashboard

MVP Timeline
Estimated: 6–10 weeks

16. Future Roadmap
Phase 2
installer marketplace
financing system
predictive AI recommendations
route optimization
vendor onboarding
advanced analytics

Phase 3
IoT monitoring
smart energy dashboard
AI recommendations
AR roof estimation

17. Risks & Mitigation
Risk: Fake Installers
Mitigation:
KYC verification
certification review
customer ratings

Risk: Product Compatibility Issues
Mitigation:
compatibility engine
guided checkout

Risk: Payment Fraud
Mitigation:
payment verification
fraud monitoring
escrow systems
Fraud detection system

Risk: Logistics Delays
Mitigation:
delivery tracking
logistics partnerships

18. Success Metrics
Product Metrics
monthly active users
order completion rate
conversion rate
repeat purchase rate
installation completion rate

Business Metrics
GMV
revenue
customer acquisition cost
customer lifetime value
installer retention rate

19. Competitive Advantage
SolarBest differentiates itself through:
guided solar purchasing
integrated installation booking
financing support
compatibility recommendations
trusted installer ecosystem
education-first experience

20. Final Product Positioning
Positioning Statement
SolarBest is not just a solar ecommerce platform.
It is: "The easiest and most trusted way for homes and businesses to switch to solar energy."

21. Recommended Development Team
Product Team
Product Manager
UI/UX Designer
Product Designer

Engineering Team
Full-Stack Engineer
Next.js Engineer
AI Integration Engineer
DevOps Engineer
QA Engineer

Operations Team
Customer Support
Vendor Manager
Installer Operations Manager

22. Final Recommendation
Focus first on:
simplicity
trust
guided experience
installer quality
financing
Do not overbuild advanced technology early.
The biggest opportunity is solving: "confidence in solar adoption"
not simply: "online product sales."
