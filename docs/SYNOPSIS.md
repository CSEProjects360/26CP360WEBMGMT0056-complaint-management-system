# Synopsis

## Project Title

Complaint Management System

## Project Category

Management

## Synopsis

Complaint Management System is a web-based management system designed to help users manage Complaint Properties, Complaint Tenants, Complaint Leases, Complaint Maintenance Tickets, and Complaint Utility Bills through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the complaint domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Assign Tenant: Assign Tenant for complaint management with clear steps, ownership, and audit-ready status updates.
- Renew Lease: Renew Lease for complaint management with clear steps, ownership, and audit-ready status updates.
- Resolve Complaint: Resolve Complaint for complaint management with clear steps, ownership, and audit-ready status updates.

## Main Modules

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

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: NestJS
- Database: PostgreSQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Complaint Properties: Complaint Property Code, Complaint Property Name, Complaint Category, Property & Real Estate Management Owner, Complaint Property Status, Complaint Property Code, Complaint Location, Complaint Property Type
- Complaint Tenants: Complaint Tenant Code, Complaint Tenant Name, Complaint Category, Property & Real Estate Management Owner, Complaint Tenant Status, Complaint Tenant Code, Complaint Phone Number, Complaint Move-in Date
- Complaint Leases: Complaint Lease Code, Complaint Lease Name, Complaint Category, Property & Real Estate Management Owner, Complaint Lease Status, Complaint Lease Number, Complaint Start Date, Complaint Rent Amount
- Complaint Maintenance Tickets: Complaint MaintenanceTicket Code, Complaint MaintenanceTicket Name, Complaint Category, Property & Real Estate Management Owner, Complaint MaintenanceTicket Status, Complaint Ticket Number, Complaint Issue Type, Complaint Priority
- Complaint Utility Bills: Complaint UtilityBill Code, Complaint UtilityBill Name, Complaint Category, Property & Real Estate Management Owner, Complaint UtilityBill Status, Complaint Bill Number, Complaint Amount, Complaint Payment Status

## Domain Workflows

- Assign Tenant: Select Property -> Verify Tenant -> Create Lease -> Collect Deposit
- Renew Lease: Open Lease -> Update Terms -> Approve Renewal -> Notify Tenant
- Resolve Complaint: Open Ticket -> Assign Staff -> Update Work Status -> Close Ticket

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```
