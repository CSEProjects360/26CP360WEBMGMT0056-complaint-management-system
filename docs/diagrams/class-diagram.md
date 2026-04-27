# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class ComplaintProperty {
    +propertyCode
    +name
    +category
    +ownerName
    +status
    +propertyCode
  }
  class ComplaintTenant {
    +tenantCode
    +name
    +category
    +ownerName
    +status
    +tenantCode
  }
  class ComplaintLease {
    +leaseCode
    +name
    +category
    +ownerName
    +status
    +leaseNo
  }
  class ComplaintMaintenanceTicket {
    +maintenanceTicketCode
    +name
    +category
    +ownerName
    +status
    +ticketNo
  }
  class ComplaintUtilityBill {
    +utilityBillCode
    +name
    +category
    +ownerName
    +status
    +billNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  ComplaintProperty --> ComplaintTenant
  ComplaintProperty --> ComplaintLease
  ComplaintProperty --> ComplaintMaintenanceTicket
  ComplaintProperty --> ComplaintUtilityBill
  User --> AuditLog
```
