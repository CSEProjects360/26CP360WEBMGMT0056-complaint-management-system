window.PROJECT_CONFIG = {
  "projectName": "complaint-management-system",
  "displayName": "Complaint Management",
  "shortDescription": "Complaint Management for property & real estate workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready complaint management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Property Admin",
    "Broker",
    "Tenant Manager",
    "Maintenance Staff"
  ],
  "useCases": [
    "Manage complaint properties for Complaint Management",
    "Track complaint tenants and operational ownership",
    "Run assign tenant workflow",
    "Generate complaint reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "sidebar-ops",
  "visualIdentity": {
    "icon": "Building2",
    "heroTitle": "Complaint Management Workspace",
    "heroSubtitle": "Complaint Management workspace for complaint properties, complaint tenants, complaint leases, complaint maintenance tickets, guided workflows, reports, and audit history.",
    "vectorTitle": "Complaint Management vector dashboard",
    "vectorMotifs": [
      "Complaint Properties",
      "Complaint Tenants",
      "Complaint Leases",
      "Complaint Maintenance Tickets",
      "Complaint Utility Bills"
    ],
    "badge": "Real Estate Major Project",
    "vectorStyle": "property-vector"
  },
  "sidebarGroups": [
    {
      "group": "Property Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "Building2",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Complaint Properties",
          "icon": "Building2",
          "route": "/complaint-properties",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Complaint Tenants",
          "icon": "Users",
          "route": "/complaint-tenants",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Complaint Leases",
          "icon": "FileSignature",
          "route": "/complaint-leases",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Complaint Maintenance Tickets",
          "icon": "Wrench",
          "route": "/complaint-maintenance-tickets",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Complaint Utility Bills",
          "icon": "ReceiptText",
          "route": "/complaint-utility-bills",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Assign Tenant",
          "icon": "Wrench",
          "route": "/complaint-workflows/assign-tenant",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Renew Lease",
          "icon": "Wrench",
          "route": "/complaint-workflows/renew-lease",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Resolve Complaint",
          "icon": "Wrench",
          "route": "/complaint-workflows/resolve-complaint",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "MapPinned",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "ComplaintProperty",
      "plural": "Complaint Properties",
      "route": "/complaint-properties",
      "icon": "Building2",
      "fields": [
        {
          "name": "propertyCode",
          "label": "Complaint Property Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Complaint Property Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Complaint Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Complaint Property Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "propertyCode",
          "label": "Complaint Property Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "location",
          "label": "Complaint Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "propertyType",
          "label": "Complaint Property Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Complaint Properties",
        "createAction": "Add Complaint Property",
        "intro": "Complaint Management uses complaint properties to handle complaint operations with domain-specific tracking.",
        "searchPlaceholder": "Search complaint properties by code, name, category, owner, or status...",
        "emptyState": "No complaint properties have been added yet.",
        "successMessage": "Complaint Property saved successfully.",
        "validationMessage": "Please enter valid complaint properties details."
      },
      "seed": [
        {
          "propertyCode": "CP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Complaint Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "location": "Pune",
          "propertyType": "Complaint Operations",
          "title": "Complaint Lease Renewal"
        },
        {
          "propertyCode": "CP-2026-0002",
          "name": "Diya Patel",
          "category": "Complaint Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "location": "Mumbai",
          "propertyType": "Complaint Service",
          "title": "Complaint Maintenance Ticket"
        },
        {
          "propertyCode": "CP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Complaint Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "location": "Bengaluru",
          "propertyType": "Complaint Review",
          "title": "Complaint Visitor Entry"
        },
        {
          "propertyCode": "CP-2026-0004",
          "name": "Ananya Rao",
          "category": "Complaint Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "location": "Hyderabad",
          "propertyType": "Complaint Support",
          "title": "Complaint Apartment Unit"
        },
        {
          "propertyCode": "CP-2026-0005",
          "name": "Kabir Singh",
          "category": "Complaint Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "location": "Ahmedabad",
          "propertyType": "Complaint Operations",
          "title": "Complaint Lease Renewal"
        },
        {
          "propertyCode": "CP-2026-0006",
          "name": "Isha Nair",
          "category": "Complaint Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "location": "Jaipur",
          "propertyType": "Complaint Service",
          "title": "Complaint Maintenance Ticket"
        },
        {
          "propertyCode": "CP-2026-0007",
          "name": "Arjun Verma",
          "category": "Complaint Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "location": "Chennai",
          "propertyType": "Complaint Review",
          "title": "Complaint Visitor Entry"
        },
        {
          "propertyCode": "CP-2026-0008",
          "name": "Meera Iyer",
          "category": "Complaint Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "location": "Kochi",
          "propertyType": "Complaint Support",
          "title": "Complaint Apartment Unit"
        },
        {
          "propertyCode": "CP-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Complaint Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "location": "Indore",
          "propertyType": "Complaint Operations",
          "title": "Complaint Lease Renewal"
        },
        {
          "propertyCode": "CP-2026-0010",
          "name": "Sara Khan",
          "category": "Complaint Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "location": "Lucknow",
          "propertyType": "Complaint Service",
          "title": "Complaint Maintenance Ticket"
        }
      ]
    },
    {
      "name": "ComplaintTenant",
      "plural": "Complaint Tenants",
      "route": "/complaint-tenants",
      "icon": "Users",
      "fields": [
        {
          "name": "tenantCode",
          "label": "Complaint Tenant Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Complaint Tenant Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Complaint Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Complaint Tenant Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "tenantCode",
          "label": "Complaint Tenant Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Complaint Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "moveInDate",
          "label": "Complaint Move-in Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Complaint Tenants",
        "createAction": "Manage Complaint Tenant",
        "intro": "Complaint Management uses complaint tenants to handle complaint operations with domain-specific tracking.",
        "searchPlaceholder": "Search complaint tenants by code, name, category, owner, or status...",
        "emptyState": "No complaint tenants have been added yet.",
        "successMessage": "Complaint Tenant saved successfully.",
        "validationMessage": "Please enter valid complaint tenants details."
      },
      "seed": [
        {
          "tenantCode": "CT-2026-0001",
          "name": "Aarav Sharma",
          "category": "Complaint Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "phone": "+91 9800000000",
          "moveInDate": "2026-05-01",
          "title": "Complaint Lease Renewal"
        },
        {
          "tenantCode": "CT-2026-0002",
          "name": "Diya Patel",
          "category": "Complaint Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "phone": "+91 9800013791",
          "moveInDate": "2026-05-02",
          "title": "Complaint Maintenance Ticket"
        },
        {
          "tenantCode": "CT-2026-0003",
          "name": "Rohan Mehta",
          "category": "Complaint Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "phone": "+91 9800027582",
          "moveInDate": "2026-05-03",
          "title": "Complaint Visitor Entry"
        },
        {
          "tenantCode": "CT-2026-0004",
          "name": "Ananya Rao",
          "category": "Complaint Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "phone": "+91 9800041373",
          "moveInDate": "2026-05-04",
          "title": "Complaint Apartment Unit"
        },
        {
          "tenantCode": "CT-2026-0005",
          "name": "Kabir Singh",
          "category": "Complaint Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "phone": "+91 9800055164",
          "moveInDate": "2026-05-05",
          "title": "Complaint Lease Renewal"
        },
        {
          "tenantCode": "CT-2026-0006",
          "name": "Isha Nair",
          "category": "Complaint Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "phone": "+91 9800068955",
          "moveInDate": "2026-05-06",
          "title": "Complaint Maintenance Ticket"
        }
      ]
    },
    {
      "name": "ComplaintLease",
      "plural": "Complaint Leases",
      "route": "/complaint-leases",
      "icon": "FileSignature",
      "fields": [
        {
          "name": "leaseCode",
          "label": "Complaint Lease Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Complaint Lease Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Complaint Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Complaint Lease Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "leaseNo",
          "label": "Complaint Lease Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "startDate",
          "label": "Complaint Start Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "rentAmount",
          "label": "Complaint Rent Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Complaint Leases",
        "createAction": "Manage Complaint Lease",
        "intro": "Complaint Management uses complaint leases to handle complaint operations with domain-specific tracking.",
        "searchPlaceholder": "Search complaint leases by code, name, category, owner, or status...",
        "emptyState": "No complaint leases have been added yet.",
        "successMessage": "Complaint Lease saved successfully.",
        "validationMessage": "Please enter valid complaint leases details."
      },
      "seed": [
        {
          "leaseCode": "CL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Complaint Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "leaseNo": "CL-2026-0001",
          "startDate": "2026-05-01",
          "rentAmount": 1250,
          "title": "Complaint Lease Renewal"
        },
        {
          "leaseCode": "CL-2026-0002",
          "name": "Diya Patel",
          "category": "Complaint Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "leaseNo": "CL-2026-0002",
          "startDate": "2026-05-02",
          "rentAmount": 2500,
          "title": "Complaint Maintenance Ticket"
        },
        {
          "leaseCode": "CL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Complaint Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "leaseNo": "CL-2026-0003",
          "startDate": "2026-05-03",
          "rentAmount": 3750,
          "title": "Complaint Visitor Entry"
        },
        {
          "leaseCode": "CL-2026-0004",
          "name": "Ananya Rao",
          "category": "Complaint Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "leaseNo": "CL-2026-0004",
          "startDate": "2026-05-04",
          "rentAmount": 5000,
          "title": "Complaint Apartment Unit"
        },
        {
          "leaseCode": "CL-2026-0005",
          "name": "Kabir Singh",
          "category": "Complaint Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "leaseNo": "CL-2026-0005",
          "startDate": "2026-05-05",
          "rentAmount": 6250,
          "title": "Complaint Lease Renewal"
        },
        {
          "leaseCode": "CL-2026-0006",
          "name": "Isha Nair",
          "category": "Complaint Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "leaseNo": "CL-2026-0006",
          "startDate": "2026-05-06",
          "rentAmount": 7500,
          "title": "Complaint Maintenance Ticket"
        }
      ]
    },
    {
      "name": "ComplaintMaintenanceTicket",
      "plural": "Complaint Maintenance Tickets",
      "route": "/complaint-maintenance-tickets",
      "icon": "Wrench",
      "fields": [
        {
          "name": "maintenanceTicketCode",
          "label": "Complaint MaintenanceTicket Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Complaint MaintenanceTicket Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Complaint Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Complaint MaintenanceTicket Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "ticketNo",
          "label": "Complaint Ticket Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "issueType",
          "label": "Complaint Issue Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "priority",
          "label": "Complaint Priority",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Complaint Maintenance Tickets",
        "createAction": "Manage Complaint MaintenanceTicket",
        "intro": "Complaint Management uses complaint maintenance tickets to handle complaint operations with domain-specific tracking.",
        "searchPlaceholder": "Search complaint maintenance tickets by code, name, category, owner, or status...",
        "emptyState": "No complaint maintenance tickets have been added yet.",
        "successMessage": "Complaint Maintenance Ticket saved successfully.",
        "validationMessage": "Please enter valid complaint maintenance tickets details."
      },
      "seed": [
        {
          "maintenanceTicketCode": "CMT-2026-0001",
          "name": "Aarav Sharma",
          "category": "Complaint Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "ticketNo": "CMT-2026-0001",
          "issueType": "Complaint Operations",
          "priority": "High",
          "title": "Complaint Lease Renewal"
        },
        {
          "maintenanceTicketCode": "CMT-2026-0002",
          "name": "Diya Patel",
          "category": "Complaint Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "ticketNo": "CMT-2026-0002",
          "issueType": "Complaint Service",
          "priority": "Medium",
          "title": "Complaint Maintenance Ticket"
        },
        {
          "maintenanceTicketCode": "CMT-2026-0003",
          "name": "Rohan Mehta",
          "category": "Complaint Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "ticketNo": "CMT-2026-0003",
          "issueType": "Complaint Review",
          "priority": "Low",
          "title": "Complaint Visitor Entry"
        },
        {
          "maintenanceTicketCode": "CMT-2026-0004",
          "name": "Ananya Rao",
          "category": "Complaint Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "ticketNo": "CMT-2026-0004",
          "issueType": "Complaint Support",
          "priority": "Critical",
          "title": "Complaint Apartment Unit"
        },
        {
          "maintenanceTicketCode": "CMT-2026-0005",
          "name": "Kabir Singh",
          "category": "Complaint Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "ticketNo": "CMT-2026-0005",
          "issueType": "Complaint Operations",
          "priority": "High",
          "title": "Complaint Lease Renewal"
        },
        {
          "maintenanceTicketCode": "CMT-2026-0006",
          "name": "Isha Nair",
          "category": "Complaint Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "ticketNo": "CMT-2026-0006",
          "issueType": "Complaint Service",
          "priority": "Medium",
          "title": "Complaint Maintenance Ticket"
        }
      ]
    },
    {
      "name": "ComplaintUtilityBill",
      "plural": "Complaint Utility Bills",
      "route": "/complaint-utility-bills",
      "icon": "ReceiptText",
      "fields": [
        {
          "name": "utilityBillCode",
          "label": "Complaint UtilityBill Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Complaint UtilityBill Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Complaint Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Complaint UtilityBill Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "billNo",
          "label": "Complaint Bill Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Complaint Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Complaint Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Complaint Utility Bills",
        "createAction": "Manage Complaint UtilityBill",
        "intro": "Complaint Management uses complaint utility bills to handle complaint operations with domain-specific tracking.",
        "searchPlaceholder": "Search complaint utility bills by code, name, category, owner, or status...",
        "emptyState": "No complaint utility bills have been added yet.",
        "successMessage": "Complaint Utility Bill saved successfully.",
        "validationMessage": "Please enter valid complaint utility bills details."
      },
      "seed": [
        {
          "utilityBillCode": "CUB-2026-0001",
          "name": "Aarav Sharma",
          "category": "Complaint Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "billNo": "CUB-2026-0001",
          "amount": 1250,
          "paymentStatus": "Active",
          "title": "Complaint Lease Renewal"
        },
        {
          "utilityBillCode": "CUB-2026-0002",
          "name": "Diya Patel",
          "category": "Complaint Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "billNo": "CUB-2026-0002",
          "amount": 2500,
          "paymentStatus": "Pending Review",
          "title": "Complaint Maintenance Ticket"
        },
        {
          "utilityBillCode": "CUB-2026-0003",
          "name": "Rohan Mehta",
          "category": "Complaint Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "billNo": "CUB-2026-0003",
          "amount": 3750,
          "paymentStatus": "Approved",
          "title": "Complaint Visitor Entry"
        },
        {
          "utilityBillCode": "CUB-2026-0004",
          "name": "Ananya Rao",
          "category": "Complaint Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "billNo": "CUB-2026-0004",
          "amount": 5000,
          "paymentStatus": "In Progress",
          "title": "Complaint Apartment Unit"
        },
        {
          "utilityBillCode": "CUB-2026-0005",
          "name": "Kabir Singh",
          "category": "Complaint Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "billNo": "CUB-2026-0005",
          "amount": 6250,
          "paymentStatus": "Closed",
          "title": "Complaint Lease Renewal"
        },
        {
          "utilityBillCode": "CUB-2026-0006",
          "name": "Isha Nair",
          "category": "Complaint Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "billNo": "CUB-2026-0006",
          "amount": 7500,
          "paymentStatus": "Escalated",
          "title": "Complaint Maintenance Ticket"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "AssignTenant",
      "label": "Assign Tenant",
      "description": "Assign Tenant for complaint management with clear steps, ownership, and audit-ready status updates.",
      "route": "/complaint-workflows/assign-tenant",
      "steps": [
        "Select Property",
        "Verify Tenant",
        "Create Lease",
        "Collect Deposit"
      ],
      "actions": [
        "Select Property",
        "Verify Tenant",
        "Create Lease",
        "Collect Deposit"
      ],
      "serviceMethod": "assignTenant",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RenewLease",
      "label": "Renew Lease",
      "description": "Renew Lease for complaint management with clear steps, ownership, and audit-ready status updates.",
      "route": "/complaint-workflows/renew-lease",
      "steps": [
        "Open Lease",
        "Update Terms",
        "Approve Renewal",
        "Notify Tenant"
      ],
      "actions": [
        "Open Lease",
        "Update Terms",
        "Approve Renewal",
        "Notify Tenant"
      ],
      "serviceMethod": "renewLease",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ResolveComplaint",
      "label": "Resolve Complaint",
      "description": "Resolve Complaint for complaint management with clear steps, ownership, and audit-ready status updates.",
      "route": "/complaint-workflows/resolve-complaint",
      "steps": [
        "Open Ticket",
        "Assign Staff",
        "Update Work Status",
        "Close Ticket"
      ],
      "actions": [
        "Open Ticket",
        "Assign Staff",
        "Update Work Status",
        "Close Ticket"
      ],
      "serviceMethod": "resolveComplaint",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "property-complaint",
    "sidebarTitle": "Complaint Management for property & real estate workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "complaint-management-system",
    "displayName": "Complaint Management",
    "domain": "property-complaint",
    "designTemplateId": "property-sidebar-ops",
    "designTemplateName": "Complaint Management Sidebar Ops",
    "style": "property-major-project",
    "styleDescription": "Complaint Management layout with property-vector visuals and domain-specific controls.",
    "colors": {
      "primary": "#0f766e",
      "accent": "#a16207",
      "background": "#f0fdfa",
      "surface": "#ffffff",
      "muted": "#ccfbf1",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "property-vector",
    "vectorFamily": "property-complaint",
    "illustration": {
      "title": "Complaint Management visual",
      "motifs": [
        "Complaint Properties",
        "Complaint Tenants",
        "Complaint Leases",
        "Complaint Maintenance Tickets"
      ]
    },
    "sidebarVariant": "sidebar-ops",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "sidebar-ops"
    }
  },
  "dashboardTitle": "Complaint Management Command Center",
  "dashboardIntro": "Complaint Management shows complaint properties, complaint tenants, complaint leases, complaint maintenance tickets, workflows, alerts, and reports.",
  "workflowPanelTitle": "Complaint Management Workflow Board",
  "tableSearchPlaceholder": "Search complaint properties, complaint tenants, complaint leases...",
  "emptyState": "No complaint properties found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "Building2",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/complaint-properties",
      "label": "Complaint Properties",
      "icon": "Building2",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/complaint-tenants",
      "label": "Complaint Tenants",
      "icon": "Users",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/complaint-leases",
      "label": "Complaint Leases",
      "icon": "FileSignature",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/complaint-maintenance-tickets",
      "label": "Complaint Maintenance Tickets",
      "icon": "Wrench",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/complaint-utility-bills",
      "label": "Complaint Utility Bills",
      "icon": "ReceiptText",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/complaint-workflows/assign-tenant",
      "label": "Assign Tenant",
      "icon": "Wrench",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/complaint-workflows/renew-lease",
      "label": "Renew Lease",
      "icon": "Wrench",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/complaint-workflows/resolve-complaint",
      "label": "Resolve Complaint",
      "icon": "Wrench",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "MapPinned",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Property Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:ComplaintProperty",
      "title": "Total Properties",
      "helper": "count metric from ComplaintProperty",
      "sourceEntity": "ComplaintProperty",
      "metric": "count",
      "value": "38"
    },
    {
      "key": "domain:ComplaintTenant",
      "title": "Active Tenants",
      "helper": "pendingCount metric from ComplaintTenant",
      "sourceEntity": "ComplaintTenant",
      "metric": "pendingCount",
      "value": "19"
    },
    {
      "key": "domain:ComplaintLease",
      "title": "Open Tickets",
      "helper": "sumValue metric from ComplaintLease",
      "sourceEntity": "ComplaintLease",
      "metric": "sumValue",
      "value": "46"
    },
    {
      "key": "domain:ComplaintMaintenanceTicket",
      "title": "Pending Bills",
      "helper": "todayCount metric from ComplaintMaintenanceTicket",
      "sourceEntity": "ComplaintMaintenanceTicket",
      "metric": "todayCount",
      "value": "35"
    }
  ],
  "domainModules": [
    {
      "title": "Complaint Properties",
      "description": "Complaint Properties module with Complaint Property Code, Complaint Property Name, Complaint Category, Property & Real Estate Management Owner.",
      "metric": "17",
      "tone": "blue"
    },
    {
      "title": "Complaint Tenants",
      "description": "Complaint Tenants module with Complaint Tenant Code, Complaint Tenant Name, Complaint Category, Property & Real Estate Management Owner.",
      "metric": "34",
      "tone": "emerald"
    },
    {
      "title": "Complaint Leases",
      "description": "Complaint Leases module with Complaint Lease Code, Complaint Lease Name, Complaint Category, Property & Real Estate Management Owner.",
      "metric": "12",
      "tone": "amber"
    },
    {
      "title": "Complaint Maintenance Tickets",
      "description": "Complaint Maintenance Tickets module with Complaint MaintenanceTicket Code, Complaint MaintenanceTicket Name, Complaint Category, Property & Real Estate Management Owner.",
      "metric": "11",
      "tone": "rose"
    },
    {
      "title": "Complaint Utility Bills",
      "description": "Complaint Utility Bills module with Complaint UtilityBill Code, Complaint UtilityBill Name, Complaint Category, Property & Real Estate Management Owner.",
      "metric": "29",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Select Property",
    "Verify Tenant",
    "Create Lease",
    "Collect Deposit"
  ],
  "quickActions": [
    "Assign Tenant",
    "Renew Lease",
    "Resolve Complaint"
  ],
  "insightPanels": [
    {
      "title": "Assign Tenant",
      "value": "9",
      "description": "Assign Tenant for complaint management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Renew Lease",
      "value": "16",
      "description": "Renew Lease for complaint management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Resolve Complaint",
      "value": "23",
      "description": "Resolve Complaint for complaint management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "propertyCode",
      "label": "Complaint Property Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Complaint Property Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Complaint Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Property & Real Estate Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Complaint Property Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "propertyCode",
      "label": "Complaint Property Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "location",
      "label": "Complaint Location",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "propertyType",
      "label": "Complaint Property Type",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending",
        "Approved",
        "Closed"
      ]
    }
  ],
  "recordPage": {
    "entityName": "ComplaintProperty",
    "title": "Complaint Properties",
    "route": "/complaint-properties",
    "createAction": "Add Complaint Property",
    "intro": "Complaint Management uses complaint properties to handle complaint operations with domain-specific tracking.",
    "searchPlaceholder": "Search complaint properties by code, name, category, owner, or status...",
    "emptyState": "No complaint properties have been added yet.",
    "fields": [
      {
        "name": "propertyCode",
        "label": "Complaint Property Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Complaint Property Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Complaint Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Property & Real Estate Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Complaint Property Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "propertyCode",
        "label": "Complaint Property Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "location",
        "label": "Complaint Location",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "propertyType",
        "label": "Complaint Property Type",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "propertyCode",
        "label": "Complaint Property Code"
      },
      {
        "key": "name",
        "label": "Complaint Property Name"
      },
      {
        "key": "category",
        "label": "Complaint Category"
      },
      {
        "key": "ownerName",
        "label": "Property & Real Estate Management Owner"
      },
      {
        "key": "status",
        "label": "Complaint Property Status"
      },
      {
        "key": "propertyCode",
        "label": "Complaint Property Code"
      },
      {
        "key": "location",
        "label": "Complaint Location"
      },
      {
        "key": "propertyType",
        "label": "Complaint Property Type"
      }
    ]
  },
  "transactionPage": {
    "entityName": "ComplaintTenant",
    "title": "Complaint Tenants",
    "route": "/complaint-tenants",
    "createAction": "Manage Complaint Tenant",
    "intro": "Complaint Management uses complaint tenants to handle complaint operations with domain-specific tracking.",
    "searchPlaceholder": "Search complaint tenants by code, name, category, owner, or status...",
    "emptyState": "No complaint tenants have been added yet.",
    "fields": [
      {
        "name": "tenantCode",
        "label": "Complaint Tenant Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Complaint Tenant Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Complaint Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Property & Real Estate Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Complaint Tenant Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "tenantCode",
        "label": "Complaint Tenant Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "phone",
        "label": "Complaint Phone Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "moveInDate",
        "label": "Complaint Move-in Date",
        "type": "date",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "tenantCode",
        "label": "Complaint Tenant Code"
      },
      {
        "key": "name",
        "label": "Complaint Tenant Name"
      },
      {
        "key": "category",
        "label": "Complaint Category"
      },
      {
        "key": "ownerName",
        "label": "Property & Real Estate Management Owner"
      },
      {
        "key": "status",
        "label": "Complaint Tenant Status"
      },
      {
        "key": "tenantCode",
        "label": "Complaint Tenant Code"
      },
      {
        "key": "phone",
        "label": "Complaint Phone Number"
      },
      {
        "key": "moveInDate",
        "label": "Complaint Move-in Date"
      }
    ]
  },
  "entityPages": {
    "ComplaintProperty": {
      "entityName": "ComplaintProperty",
      "title": "Complaint Properties",
      "route": "/complaint-properties",
      "createAction": "Add Complaint Property",
      "intro": "Complaint Management uses complaint properties to handle complaint operations with domain-specific tracking.",
      "searchPlaceholder": "Search complaint properties by code, name, category, owner, or status...",
      "emptyState": "No complaint properties have been added yet.",
      "fields": [
        {
          "name": "propertyCode",
          "label": "Complaint Property Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Complaint Property Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Complaint Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Complaint Property Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "propertyCode",
          "label": "Complaint Property Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "location",
          "label": "Complaint Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "propertyType",
          "label": "Complaint Property Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "propertyCode",
          "label": "Complaint Property Code"
        },
        {
          "key": "name",
          "label": "Complaint Property Name"
        },
        {
          "key": "category",
          "label": "Complaint Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Complaint Property Status"
        },
        {
          "key": "propertyCode",
          "label": "Complaint Property Code"
        },
        {
          "key": "location",
          "label": "Complaint Location"
        },
        {
          "key": "propertyType",
          "label": "Complaint Property Type"
        }
      ]
    },
    "ComplaintTenant": {
      "entityName": "ComplaintTenant",
      "title": "Complaint Tenants",
      "route": "/complaint-tenants",
      "createAction": "Manage Complaint Tenant",
      "intro": "Complaint Management uses complaint tenants to handle complaint operations with domain-specific tracking.",
      "searchPlaceholder": "Search complaint tenants by code, name, category, owner, or status...",
      "emptyState": "No complaint tenants have been added yet.",
      "fields": [
        {
          "name": "tenantCode",
          "label": "Complaint Tenant Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Complaint Tenant Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Complaint Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Complaint Tenant Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "tenantCode",
          "label": "Complaint Tenant Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Complaint Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "moveInDate",
          "label": "Complaint Move-in Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "tenantCode",
          "label": "Complaint Tenant Code"
        },
        {
          "key": "name",
          "label": "Complaint Tenant Name"
        },
        {
          "key": "category",
          "label": "Complaint Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Complaint Tenant Status"
        },
        {
          "key": "tenantCode",
          "label": "Complaint Tenant Code"
        },
        {
          "key": "phone",
          "label": "Complaint Phone Number"
        },
        {
          "key": "moveInDate",
          "label": "Complaint Move-in Date"
        }
      ]
    },
    "ComplaintLease": {
      "entityName": "ComplaintLease",
      "title": "Complaint Leases",
      "route": "/complaint-leases",
      "createAction": "Manage Complaint Lease",
      "intro": "Complaint Management uses complaint leases to handle complaint operations with domain-specific tracking.",
      "searchPlaceholder": "Search complaint leases by code, name, category, owner, or status...",
      "emptyState": "No complaint leases have been added yet.",
      "fields": [
        {
          "name": "leaseCode",
          "label": "Complaint Lease Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Complaint Lease Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Complaint Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Complaint Lease Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "leaseNo",
          "label": "Complaint Lease Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "startDate",
          "label": "Complaint Start Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "rentAmount",
          "label": "Complaint Rent Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "leaseCode",
          "label": "Complaint Lease Code"
        },
        {
          "key": "name",
          "label": "Complaint Lease Name"
        },
        {
          "key": "category",
          "label": "Complaint Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Complaint Lease Status"
        },
        {
          "key": "leaseNo",
          "label": "Complaint Lease Number"
        },
        {
          "key": "startDate",
          "label": "Complaint Start Date"
        },
        {
          "key": "rentAmount",
          "label": "Complaint Rent Amount"
        }
      ]
    },
    "ComplaintMaintenanceTicket": {
      "entityName": "ComplaintMaintenanceTicket",
      "title": "Complaint Maintenance Tickets",
      "route": "/complaint-maintenance-tickets",
      "createAction": "Manage Complaint MaintenanceTicket",
      "intro": "Complaint Management uses complaint maintenance tickets to handle complaint operations with domain-specific tracking.",
      "searchPlaceholder": "Search complaint maintenance tickets by code, name, category, owner, or status...",
      "emptyState": "No complaint maintenance tickets have been added yet.",
      "fields": [
        {
          "name": "maintenanceTicketCode",
          "label": "Complaint MaintenanceTicket Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Complaint MaintenanceTicket Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Complaint Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Complaint MaintenanceTicket Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "ticketNo",
          "label": "Complaint Ticket Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "issueType",
          "label": "Complaint Issue Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "priority",
          "label": "Complaint Priority",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "maintenanceTicketCode",
          "label": "Complaint MaintenanceTicket Code"
        },
        {
          "key": "name",
          "label": "Complaint MaintenanceTicket Name"
        },
        {
          "key": "category",
          "label": "Complaint Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Complaint MaintenanceTicket Status"
        },
        {
          "key": "ticketNo",
          "label": "Complaint Ticket Number"
        },
        {
          "key": "issueType",
          "label": "Complaint Issue Type"
        },
        {
          "key": "priority",
          "label": "Complaint Priority"
        }
      ]
    },
    "ComplaintUtilityBill": {
      "entityName": "ComplaintUtilityBill",
      "title": "Complaint Utility Bills",
      "route": "/complaint-utility-bills",
      "createAction": "Manage Complaint UtilityBill",
      "intro": "Complaint Management uses complaint utility bills to handle complaint operations with domain-specific tracking.",
      "searchPlaceholder": "Search complaint utility bills by code, name, category, owner, or status...",
      "emptyState": "No complaint utility bills have been added yet.",
      "fields": [
        {
          "name": "utilityBillCode",
          "label": "Complaint UtilityBill Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Complaint UtilityBill Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Complaint Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Property & Real Estate Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Complaint UtilityBill Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "billNo",
          "label": "Complaint Bill Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Complaint Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Complaint Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "utilityBillCode",
          "label": "Complaint UtilityBill Code"
        },
        {
          "key": "name",
          "label": "Complaint UtilityBill Name"
        },
        {
          "key": "category",
          "label": "Complaint Category"
        },
        {
          "key": "ownerName",
          "label": "Property & Real Estate Management Owner"
        },
        {
          "key": "status",
          "label": "Complaint UtilityBill Status"
        },
        {
          "key": "billNo",
          "label": "Complaint Bill Number"
        },
        {
          "key": "amount",
          "label": "Complaint Amount"
        },
        {
          "key": "paymentStatus",
          "label": "Complaint Payment Status"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready complaint management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage complaint properties for Complaint Management, Track complaint tenants and operational ownership, Run assign tenant workflow, Generate complaint reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Complaint Management domain modelling, Property & Real Estate Management CRUD and dashboard design, Complaint workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Complaint Management needs a focused system for complaint properties, complaint tenants, complaint leases, complaint maintenance tickets, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Complaint Management domain modelling",
      "Property & Real Estate Management CRUD and dashboard design",
      "Complaint workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
