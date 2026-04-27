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
