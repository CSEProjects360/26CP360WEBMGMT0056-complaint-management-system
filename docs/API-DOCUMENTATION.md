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
