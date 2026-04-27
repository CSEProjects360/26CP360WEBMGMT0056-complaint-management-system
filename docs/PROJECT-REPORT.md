# Complaint Management System Project Report

Generated on 2026-04-27.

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


---

# Abstract

Complaint Management System is developed to simplify and digitize the daily operations of a complaint management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Complaint Properties, Complaint Tenants, Complaint Leases, Complaint Maintenance Tickets, and Complaint Utility Bills with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses HTML + Tailwind to provide a clean student-friendly dashboard, while the backend uses NestJS to expose REST APIs documented through Swagger. PostgreSQL stores structured data such as Complaint Properties, Complaint Tenants, Complaint Leases, Complaint Maintenance Tickets, and Complaint Utility Bills and configured domain workflows.

The project includes seed data based on domain records with code, title, description, and status, staff users and administrators, and Assign Tenant, Renew Lease, Resolve Complaint. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the complaint domain often manage Complaint Properties, Complaint Tenants, Complaint Leases, Complaint Maintenance Tickets, and Complaint Utility Bills using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Complaint Properties takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Assign Tenant and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Complaint Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Complaint Properties, Complaint Tenants, Complaint Leases, Complaint Maintenance Tickets, and Complaint Utility Bills in a structured and reliable way.


---

# Objectives

The main objective of Complaint Management System is to build a complete and easy-to-understand management system for the complaint domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Complaint Properties, Complaint Tenants, Complaint Leases, Complaint Maintenance Tickets, and Complaint Utility Bills using CRUD operations.
- Store all project data in PostgreSQL.
- Provide dashboard statistics such as Total Properties, Active Tenants, Open Tickets, and Pending Bills.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using NestJS.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Complaint Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Complaint Management System.
- The system shall allow users to create, view, update, and delete Complaint Properties, Complaint Tenants, Complaint Leases, Complaint Maintenance Tickets, and Complaint Utility Bills.
- The system shall support searching and filtering Complaint Properties.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- PostgreSQL, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: HTML + Tailwind
- Backend framework: NestJS
- Database: PostgreSQL
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Complaint Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Complaint Properties, Complaint Tenants, Complaint Leases, Complaint Maintenance Tickets, and Complaint Utility Bills statistics, insight panels, and domain workflow status.
- Complaint Properties: Manages complaint properties with complaint property code, complaint property name, complaint category, property & real estate management owner, complaint property status, complaint property code, complaint location, complaint property type.
- Complaint Tenants: Manages complaint tenants with complaint tenant code, complaint tenant name, complaint category, property & real estate management owner, complaint tenant status, complaint tenant code, complaint phone number, complaint move-in date.
- Complaint Leases: Manages complaint leases with complaint lease code, complaint lease name, complaint category, property & real estate management owner, complaint lease status, complaint lease number, complaint start date, complaint rent amount.
- Complaint Maintenance Tickets: Manages complaint maintenance tickets with complaint maintenanceticket code, complaint maintenanceticket name, complaint category, property & real estate management owner, complaint maintenanceticket status, complaint ticket number, complaint issue type, complaint priority.
- Complaint Utility Bills: Manages complaint utility bills with complaint utilitybill code, complaint utilitybill name, complaint category, property & real estate management owner, complaint utilitybill status, complaint bill number, complaint amount, complaint payment status.
- Assign Tenant: Supports workflow steps such as Select Property, Verify Tenant, Create Lease, Collect Deposit.
- Renew Lease: Supports workflow steps such as Open Lease, Update Terms, Approve Renewal, Notify Tenant.
- Resolve Complaint: Supports workflow steps such as Open Ticket, Assign Staff, Update Work Status, Close Ticket.
- Reports: Provides summary views for Complaint Properties, Complaint Tenants, Complaint Leases, Complaint Maintenance Tickets, and Complaint Utility Bills and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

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

## Dashboard Statistics

- Total Properties
- Active Tenants
- Open Tickets
- Pending Bills

## Unique Domain Features

- Assign Tenant: Assign Tenant for complaint management with clear steps, ownership, and audit-ready status updates.
- Renew Lease: Renew Lease for complaint management with clear steps, ownership, and audit-ready status updates.
- Resolve Complaint: Resolve Complaint for complaint management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Assign Tenant, Renew Lease, Resolve Complaint


---

# ER Diagram

This ER diagram describes the main database relationships for Complaint Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Complaint Properties, Complaint Tenants, Complaint Leases, Complaint Maintenance Tickets, Complaint Utility Bills. Key fields include Complaint Properties with Complaint Property Code, Complaint Property Name, Complaint Category, Property & Real Estate Management Owner, Complaint Property Status, Complaint Property Code, Complaint Location, Complaint Property Type; Complaint Tenants with Complaint Tenant Code, Complaint Tenant Name, Complaint Category, Property & Real Estate Management Owner, Complaint Tenant Status, Complaint Tenant Code, Complaint Phone Number, Complaint Move-in Date; Complaint Leases with Complaint Lease Code, Complaint Lease Name, Complaint Category, Property & Real Estate Management Owner, Complaint Lease Status, Complaint Lease Number, Complaint Start Date, Complaint Rent Amount; Complaint Maintenance Tickets with Complaint MaintenanceTicket Code, Complaint MaintenanceTicket Name, Complaint Category, Property & Real Estate Management Owner, Complaint MaintenanceTicket Status, Complaint Ticket Number, Complaint Issue Type, Complaint Priority; Complaint Utility Bills with Complaint UtilityBill Code, Complaint UtilityBill Name, Complaint Category, Property & Real Estate Management Owner, Complaint UtilityBill Status, Complaint Bill Number, Complaint Amount, Complaint Payment Status.

## Entity Field Summary

- Complaint Properties: Complaint Property Code, Complaint Property Name, Complaint Category, Property & Real Estate Management Owner, Complaint Property Status, Complaint Property Code, Complaint Location, Complaint Property Type
- Complaint Tenants: Complaint Tenant Code, Complaint Tenant Name, Complaint Category, Property & Real Estate Management Owner, Complaint Tenant Status, Complaint Tenant Code, Complaint Phone Number, Complaint Move-in Date
- Complaint Leases: Complaint Lease Code, Complaint Lease Name, Complaint Category, Property & Real Estate Management Owner, Complaint Lease Status, Complaint Lease Number, Complaint Start Date, Complaint Rent Amount
- Complaint Maintenance Tickets: Complaint MaintenanceTicket Code, Complaint MaintenanceTicket Name, Complaint Category, Property & Real Estate Management Owner, Complaint MaintenanceTicket Status, Complaint Ticket Number, Complaint Issue Type, Complaint Priority
- Complaint Utility Bills: Complaint UtilityBill Code, Complaint UtilityBill Name, Complaint Category, Property & Real Estate Management Owner, Complaint UtilityBill Status, Complaint Bill Number, Complaint Amount, Complaint Payment Status


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Complaint Properties]
  ManageWorkflow[Run Assign Tenant]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as PostgreSQL

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Complaint Properties
  UI->>API: POST /api/domain/ComplaintProperty
  API->>DB: Save ComplaintProperty
  API-->>UI: Created response
```


---

# API Documentation

The backend exposes REST APIs for Complaint Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/ComplaintProperty` | List Complaint Properties |
| POST | `/api/domain/ComplaintProperty` | Create Complaint Properties entry |
| GET | `/api/domain/ComplaintTenant` | List Complaint Tenants |
| POST | `/api/domain/ComplaintTenant` | Create Complaint Tenants entry |
| GET | `/api/domain/ComplaintLease` | List Complaint Leases |
| POST | `/api/domain/ComplaintLease` | Create Complaint Leases entry |
| GET | `/api/domain/ComplaintMaintenanceTicket` | List Complaint Maintenance Tickets |
| POST | `/api/domain/ComplaintMaintenanceTicket` | Create Complaint Maintenance Tickets entry |
| GET | `/api/domain/ComplaintUtilityBill` | List Complaint Utility Bills |
| POST | `/api/domain/ComplaintUtilityBill` | Create Complaint Utility Bills entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Properties, Active Tenants, Open Tickets, and Pending Bills are shown |
| TC-004 | Create ComplaintProperty | Open Complaint Properties page and submit valid form | New ComplaintProperty entry is created |
| TC-005 | Edit record | Update an existing Complaint Properties item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Complaint Properties | Search by domain fields | Matching Complaint Properties are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents domain records with code, title, description, and status, staff users and administrators, and Assign Tenant, Renew Lease, Resolve Complaint.


---

# Future Scope

Complaint Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for PostgreSQL.
- Add approval workflows for important Assign Tenant actions.

## Domain-Specific Enhancements

- Assign Tenant: Assign Tenant for complaint management with clear steps, ownership, and audit-ready status updates.
- Renew Lease: Renew Lease for complaint management with clear steps, ownership, and audit-ready status updates.
- Resolve Complaint: Resolve Complaint for complaint management with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Complaint Management System provides a complete full-stack management project for the complaint domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Complaint Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

