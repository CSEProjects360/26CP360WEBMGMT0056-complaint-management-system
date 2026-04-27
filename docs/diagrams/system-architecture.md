# System Architecture Diagram

```mermaid
flowchart LR
  User[User Browser] --> Frontend[HTML + Tailwind]
  Frontend --> API[NestJS REST API]
  API --> DB[(PostgreSQL)]
  API --> Swagger[Swagger Docs]
  API --> Auth[JWT Auth]
```
