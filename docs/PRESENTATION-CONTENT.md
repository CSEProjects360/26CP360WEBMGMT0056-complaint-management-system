# Presentation Content

## Project

Complaint Management System

## Slide 1: Title

Complaint Management System

Final Year Major Project using HTML + Tailwind, NestJS, PostgreSQL, Swagger, Docker, and config-driven generation.

## Slide 2: Problem Statement

Manual handling of Complaint Properties, Complaint Tenants, Complaint Leases, Complaint Maintenance Tickets, and Complaint Utility Bills causes delays, duplicate entries, weak reporting, and poor tracking in the complaint domain.

## Slide 3: Objectives

Provide secure login, domain workflows, analytics dashboard, reports, audit history, seed data, documented APIs, and student-ready project material.

## Slide 4: Existing System

Existing work is usually managed using paper registers, spreadsheets, or disconnected tools with limited validation and reporting.

## Slide 5: Proposed System

Complaint Management System centralizes Complaint Properties, Complaint Tenants, Complaint Leases, Complaint Maintenance Tickets, and Complaint Utility Bills in one web application with a frontend dashboard, backend REST API, and PostgreSQL storage.

## Slide 6: Technology Stack

Frontend: HTML + Tailwind
Backend: NestJS
Database: PostgreSQL
API Docs: Swagger
Runtime: Docker Compose

## Slide 7: System Architecture

Browser frontend communicates with the NestJS API. The API validates requests, applies authentication, stores data in PostgreSQL, and exposes Swagger documentation.

## Slide 8: Modules

- Dashboard
- Complaint Properties
- Complaint Tenants
- Complaint Leases
- Complaint Maintenance Tickets
- Complaint Utility Bills
- Assign Tenant
- Renew Lease
- Resolve Complaint
- Reports
- Audit Trail

## Slide 9: Database Design

The data model includes users, roles, audit logs, and domain collections for Complaint Properties, Complaint Tenants, Complaint Leases, Complaint Maintenance Tickets, Complaint Utility Bills. Key fields include Complaint Properties with Complaint Property Code, Complaint Property Name, Complaint Category, Property & Real Estate Management Owner, Complaint Property Status, Complaint Property Code, Complaint Location, Complaint Property Type; Complaint Tenants with Complaint Tenant Code, Complaint Tenant Name, Complaint Category, Property & Real Estate Management Owner, Complaint Tenant Status, Complaint Tenant Code, Complaint Phone Number, Complaint Move-in Date; Complaint Leases with Complaint Lease Code, Complaint Lease Name, Complaint Category, Property & Real Estate Management Owner, Complaint Lease Status, Complaint Lease Number, Complaint Start Date, Complaint Rent Amount; Complaint Maintenance Tickets with Complaint MaintenanceTicket Code, Complaint MaintenanceTicket Name, Complaint Category, Property & Real Estate Management Owner, Complaint MaintenanceTicket Status, Complaint Ticket Number, Complaint Issue Type, Complaint Priority; Complaint Utility Bills with Complaint UtilityBill Code, Complaint UtilityBill Name, Complaint Category, Property & Real Estate Management Owner, Complaint UtilityBill Status, Complaint Bill Number, Complaint Amount, Complaint Payment Status.

## Slide 10: Screenshots Placeholder

Use screenshots from docs/screenshots: login page, dashboard, management pages, reports, audit log, and Swagger.

## Slide 11: Testing

Testing includes backend build, frontend build, Docker config, migration, seed, health endpoint, Swagger endpoint, login API, CRUD smoke test, browser smoke test, screenshots, and uniqueness validation.

## Slide 12: Future Scope

- Assign Tenant: Assign Tenant for complaint management with clear steps, ownership, and audit-ready status updates.
- Renew Lease: Renew Lease for complaint management with clear steps, ownership, and audit-ready status updates.
- Resolve Complaint: Resolve Complaint for complaint management with clear steps, ownership, and audit-ready status updates.
- PDF/Excel export
- role-based permissions
- email/SMS notifications
- advanced analytics

## Slide 13: Conclusion

Complaint Management System is major-project ready because it includes working code, workflows, analytics scope, seed data, Docker setup, validation, browser testing, screenshots, config-driven project material, and complete submission documentation.
