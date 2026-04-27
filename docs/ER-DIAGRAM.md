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
