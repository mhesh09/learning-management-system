# System Architecture

## 1. Overview

The Learning Management System (LMS) is a full-stack web application designed to manage and deliver educational content.

The system consists of:

- **React** — frontend application
- **Django + Django REST Framework** — backend and REST API
- **PostgreSQL** — relational database
- **Object storage** — for application media and video content where applicable

The frontend and backend are maintained as separate application layers, while the Django backend follows a monolithic architecture.

---

## 2. High-Level Architecture

                         LEARNING MANAGEMENT SYSTEM
┌─────────────────────────────────────────────────────────────────────┐
│                                                                     │
│                         ADMINISTRATION                              │
│                                                                     │
│   ┌──────────────────────┐          ┌──────────────────────────┐   │
│   │      SuperAdmin      │          │       School Admin       │   │
│   │                      │          │                          │   │
│   │  Django Application  │          │   Django Application     │   │
│   │                      │          │                          │   │
│   │ • Subjects           │          │ • School Management      │   │
│   │ • Documents          │          │ • Teacher Management     │   │
│   │ • Licenses           │─────────►│ • Content Access         │   │
│   │ • Institutes         │          │ • License Management     │   │
│   │ • School Admins      │          │                          │   │
│   └──────────┬───────────┘          └────────────┬─────────────┘   │
│              │                                   │                 │
│              └────────────────┬──────────────────┘                 │
│                               ▼                                    │
│                    ┌─────────────────────┐                         │
│                    │   Django Backend    │                         │
│                    │                     │                         │
│                    │ Authentication      │                         │
│                    │ Authorization       │                         │
│                    │ License Management  │                         │
│                    │ Content Management  │                         │
│                    │ Access Control      │                         │
│                    │ REST API            │                         │
│                    └──────────┬──────────┘                         │
│                               │                                    │
│                               ▼                                    │
│                    ┌─────────────────────┐                         │
│                    │     PostgreSQL      │                         │
│                    │                     │                         │
│                    │ Users               │                         │
│                    │ Institutes          │                         │
│                    │ Subjects            │                         │
│                    │ Documents           │                         │
│                    │ Licenses            │                         │
│                    │ Permissions         │                         │
│                    └──────────┬──────────┘                         │
│                               │                                    │
│                               │ Authorized Content                  │
│                               ▼                                    │
│                         APPLICATION                                │
│                                                                     │
│                    ┌─────────────────────┐                          │
│                    │   React Frontend    │                          │
│                    │                     │                          │
│                    │ ┌─────────────────┐ │                          │
│                    │ │     Teacher     │ │                          │
│                    │ │                 │ │                          │
│                    │ │ Access Content  │ │                          │
│                    │ └─────────────────┘ │                          │
│                    │                     │                          │
│                    │ ┌─────────────────┐ │                          │
│                    │ │  School Leader  │ │                          │
│                    │ │                 │ │                          │
│                    │ │ Access Content  │ │                          │
│                    │ └─────────────────┘ │                          │
│                    └─────────────────────┘                          │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
---

## 3. Application Layers

The system is divided into three primary layers.

### 3.1 Presentation Layer

The presentation layer is implemented using React.

Responsibilities include:

- Rendering the user interface
- Form handling
- Client-side validation
- Navigation
- Displaying API responses
- Managing user interactions
- Sending requests to the backend API

The React application does not directly communicate with PostgreSQL.

All persistent data access occurs through the Django REST API.

---

### 3.2 Backend / API Layer

The backend is implemented using Django and Django REST Framework.

Responsibilities include:

- Authentication
- Authorization
- Request validation
- API endpoints
- Business logic
- Database operations
- User and role management
- Course management
- Learning content management
- File/media management

The backend acts as the central application layer between the frontend and data storage.

---

### 3.3 Data Layer

PostgreSQL is used as the primary relational database.

The Django ORM provides the abstraction layer between application code and PostgreSQL.

The database stores information such as:

- Teachers / School Leader / School Admin/ Super Admin(can give limited access)
- Courses
- Subjects
- Topics
- Learning content
- Other application-specific entities

---

# 4. Frontend Architecture

The React application is responsible for the client-facing user experience.

A typical frontend structure is:

```text
frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── layouts/
│   ├── services/
│   ├── hooks/
│   ├── routes/
│   ├── utils/
│   └── assets/
│
├── public/
├── package.json
└── ...
```

### Component Layer

Reusable UI components are maintained separately from page-level components.

Examples include:

- Forms
- Tables
- Modals
- Navigation components
- Cards
- Input components

### Page Layer

Pages represent major application screens.

Examples:

- Login
- Dashboard
- Course list
- Course detail
- Teacher / School Leader dashboard

### API Service Layer

Frontend API services are responsible for communicating with the Django REST API.

For example:

```text
React Component
      │
      ▼
API Service
      │
      ▼
HTTP Request
      │
      ▼
Django REST API
```

This separation prevents API communication logic from being tightly coupled to UI components.

---

# 5. Backend Architecture

The Django backend follows a monolithic architecture.

Multiple business domains are implemented within the same Django project and deployed as a single backend application.

Conceptually:

```text
                    Django Application
                           │
       ┌───────────────────┼───────────────────┐
       ▼                   ▼                   ▼
   Authentication      Course Management    User Management
       │                   │                   │
       └───────────────────┼───────────────────┘
                           ▼
                    Django ORM / Models
                           │
                           ▼
                       PostgreSQL
```

Although the backend is monolithic, functionality can be separated into Django applications according to business responsibilities.

For example:

```text
backend/
├── users/
├── courses/
├── subjects/
├── topics/
├── authentication/
└── ...
```

The exact applications should reflect the actual project structure.

---

# 6. Request Flow

A typical request follows this flow:

```text
User
 │
 ▼
React Component
 │
 ▼
API Service
 │
 ▼
HTTP Request
 │
 ▼
Django URL Router
 │
 ▼
DRF View / ViewSet
 │
 ├── Authentication
 │
 ├── Permission Check
 │
 ├── Validation
 │
 ▼
Serializer
 │
 ▼
Business Logic
 │
 ▼
Django ORM
 │
 ▼
PostgreSQL
 │
 ▼
Django Response
 │
 ▼
React
 │
 ▼
User Interface
```

This separation allows the frontend to consume the backend through a defined API contract.

---

# 7. Authentication and Authorization

Authentication is handled by the Django backend.

The general authentication flow is:

```text
User
 │
 ▼
React Login Form
 │
 ▼
POST /api/auth/login/
 │
 ▼
Django Authentication
 │
 ▼
Token / Authentication Response
 │
 ▼
React
 │
 ▼
Authenticated API Requests
```

Authorization determines what operations a user can perform.

The system contains different user roles, such as:

- Teacher
- School Leader
- School Admin

Permissions should be enforced on the backend rather than relying only on frontend restrictions.

For example:

```text
Teacher
   │
   ├── Can access assigned teaching functionality
   │
   └── Cannot access administrator-only operations

School Leader
   │
   └── Can access permitted learning resources without School Admin Assign

School Admin
   │
   └── Assign course to Teacher

```

---

# 8. Database Architecture

PostgreSQL is the primary database.

Django models define the application's relational data structure and Django migrations are used to manage database schema changes.

A simplified relationship can be represented as:

```text
User
 │
 ├───────────------───┐
 ▼                    ▼
School Leader       Teacher
                 │
                 ▼
               Course
                 │
          ┌──────┴──────┐
          ▼             ▼
       Subject        Topic
                         │
                         ▼
                      Content
```

The actual ER diagram should be maintained separately in:

```text
docs/database-design.md
```

---

# 9. Media and File Storage

Learning management systems commonly contain media such as:

- Course images
- Documents
- Video files
- Other educational resources

The application separates structured application data from large media files.

```text
Django
  │
  ├──────────────► PostgreSQL
  │                  │
  │                  └── Application Data
  │
  └──────────────► Object Storage
                     │
                     └── Media / Video Files
```

The application stores references and metadata in the database while media files are stored separately where applicable.

---

# 10. Deployment Architecture

The production deployment can be represented as:

```text
                         Internet
                            │
                            ▼
                       ┌─────────┐
                       │ Nginx   │
                       └────┬────┘
                            │
                 ┌──────────┴──────────┐
                 ▼                     ▼
          React Frontend        Django Backend
                                      │
                         ┌────────────┴────────────┐
                         ▼                         ▼
                    PostgreSQL              Object Storage
```

The exact deployment diagram should reflect the actual production environment.

---

# 11. Monolithic Architecture

The Django backend is intentionally implemented as a monolithic application.

This means that the backend business functionality runs within one application/deployment rather than being divided into independent microservices.

### Advantages for this project

- Simpler deployment
- Easier local development
- Straightforward database access
- Easier debugging
- Lower operational complexity
- Suitable for the current application scope

### Trade-offs

As the system grows, a monolithic application can become more difficult to scale or modify if responsibilities are tightly coupled.

Potential future improvements could include stronger separation of application domains and independently scalable services if the system's requirements justify that complexity.

---

# 12. Architectural Decisions

## Why React?

React provides a component-based architecture for building an interactive frontend and allows reusable UI components to be shared across different parts of the application.

## Why Django?

Django provides a mature backend framework with authentication, ORM, administration, security features, and a structured application architecture.

## Why Django REST Framework?

Django REST Framework provides the API layer required for communication between the React frontend and Django backend.

## Why PostgreSQL?

PostgreSQL provides relational data storage suitable for the interconnected entities within an LMS.

## Why a Monolithic Backend?

A monolithic backend keeps deployment and development relatively simple while providing a clear structure for the current scope of the LMS.

---

# 13. Security Considerations

Security responsibilities are primarily enforced by the backend.

Important considerations include:

- Authentication
- Authorization
- Permission checks
- Input validation
- Secure password handling
- Protection of sensitive configuration
- Database access control
- Secure file/media access
---

# 14. Current Limitations

Document known architectural or implementation limitations here.

Examples:

- Limited automated test coverage
- Some business logic may still reside within API views
- Limited background processing
- Limited observability
- Some components may require further refactoring

Only include limitations that actually apply to the project.

---

# 15. Future Architectural Improvements

Possible improvements can include:

- Increase automated test coverage
- Introduce clearer service-layer boundaries
- Improve API documentation
- Add background task processing where required
- Improve application observability
- Introduce caching for appropriate read-heavy operations
- Improve CI/CD automation
- Refine frontend state management
- Introduce additional scalability mechanisms if required

Future improvements should be driven by actual requirements rather than introducing complexity without a need.

---

# 16. Summary

The LMS uses a separated frontend/backend architecture with a React client communicating with a Django REST API.

The backend follows a monolithic architecture and uses Django ORM with PostgreSQL for persistent data storage.

The overall architecture is:

```text
React
  │
  │ REST API
  ▼
Django + DRF
  │
  ├── Authentication
  ├── Authorization
  ├── Business Logic
  └── ORM
       │
       ▼
   PostgreSQL
```

This architecture provides a clear separation between presentation, application, and data responsibilities while keeping the backend relatively simple to develop and deploy.