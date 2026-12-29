# API Documentation

🔗 **Live Demo:** 

https://superadminlms.bmahesh.com.np/api/swagger/

## Overview

The Learning Management System (LMS) provides REST APIs through Django REST Framework (DRF) to allow the React frontend to communicate with the backend.

The API layer acts as the communication interface between the LMS frontend and backend services.

The backend is responsible for authentication, authorization, business logic, database operations, license validation, content access, and protected media access.

```text id="api001"
┌─────────────────────┐
│     React LMS       │
│ Teacher / Leader    │
└──────────┬──────────┘
           │
           │ HTTP / REST API
           ▼
┌─────────────────────┐
│   Django + DRF      │
│                     │
│ Authentication      │
│ Authorization       │
│ Business Logic      │
│ Content Management  │
└──────────┬──────────┘
           │
      ┌────┴─────┐
      ▼          ▼
 PostgreSQL   Amazon S3
```

---

## API Architecture

The API follows a request-response architecture using HTTP and REST principles.

A typical request follows this flow:

```text id="api002"
React
  │
  │ HTTP Request
  ▼
Django URL Routing
  │
  ▼
API View / ViewSet
  │
  ├── Authentication
  ├── Permission Checks
  ├── Request Validation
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
Serializer
  │
  ▼
HTTP Response
  │
  ▼
React
```

For protected content, additional authorization and media-storage operations may be performed before the response is returned.

---

## Base URL

The API base URL depends on the deployment environment.

### Development

```text
http://localhost:<port>/<api-prefix>/
```

### Testing / Staging

```text
https://<testing-domain>/<api-prefix>/
```

### Production

```text
https://<production-domain>/<api-prefix>/
```

The actual API base URL should be configured through the frontend environment configuration rather than hard-coded throughout the application.

---

## Authentication

Protected API endpoints require an authenticated user.

The general authentication flow is:

```text id="api003"
React
  │
  │ Login
  ▼
Django Authentication
  │
  ▼
Authenticated User
  │
  ▼
Authenticated API Requests
  │
  ▼
Django REST Framework
  │
  ▼
Permission / Authorization Check
```

Authentication details, user roles, and access-control mechanisms are documented separately in `authentication.md`.

---

## Request Format

The API primarily uses JSON for request and response data.

A typical request may contain:

```json
{
    "field_1": "value",
    "field_2": "value"
}
```

For file uploads, the API may use a multipart form-data request where required.

The exact request format depends on the endpoint.

---

## Response Format

Successful API responses return data representing the requested resource or operation.

Example:

```json
{
    "id": 1,
    "name": "Example Subject",
    "description": "Subject description"
}
```

List endpoints may return multiple resources:

```json
{
    "results": [
        {
            "id": 1,
            "name": "Subject 1"
        },
        {
            "id": 2,
            "name": "Subject 2"
        }
    ]
}
```

The exact response structure depends on the corresponding API endpoint and serializer.

---

# API Endpoints

## Authentication APIs

Authentication endpoints are responsible for user login and authentication-related operations.

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `api/login/` | Authenticate user | No |
| POST | `api/token/verify/` | Refresh authentication credentials | Depends on implementation |
| GET | `api/user/info/` | Retrieve authenticated user information | Yes |

Replace the placeholders above with the actual endpoints from the Django project.

---

## User APIs

User-related APIs manage or retrieve information about authenticated users.

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `api/user/info/` | Retrieve user information | Yes |
| PUT/PATCH | `api/user/info/` | Update user information | Yes |
| POST | `api/user/forgot/password/` | User ForgetPassword  | No  |
| POST |  `api/user/reset/password/`  | User ResetPassword  | No  |
| POST  | `api/user/password/update/` | User Password Update  | Yes |

User management permissions depend on the user's role.

---

## Subject APIs

Subjects represent the high-level organization of learning content.

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `api/lms/enrolled/subjects` | Retrieve subjects | Yes |
| GET | `api/subjects/${id}/` | Retrieve a specific subject | Yes |
| GET | `api/subject/quick/stat/` | Retrieve a subject stat | Yes |

SuperAdmin manages platform-level subject information and its update .

---

## Topic APIs

Topics provide additional organization within subjects.

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `api/subjects/${id}/topic/${id}` | Retrieve topics | Yes |
---

## Document APIs

Document APIs provide access to learning documents associated with LMS content.

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `api/unitplans/` | Retrieve Unitplans documents | Yes |
| GET | `api/projectpractices/` | Retrieve Projectpractice documents | Yes |
| GET | `api/syllabus/` | Retrieve Syllabus document | Yes |
| GET | `api/document/search/` | Document Search | Yes |


Access to documents should follow the LMS authorization and content-access rules. Documents are managed by Super Admin User

---

## Video APIs

Video APIs provide access to video content stored in private Amazon S3 storage.

The backend verifies that the authenticated user has permission to access the requested video before providing media access.

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `api/private/stream-video/` | Retrieve authorized videos | Yes |
| PATCH | `api/video/progress/update` | Update video progress of user | Yes |


The exact media-access mechanism depends on the implementation.

---

## Dashboard/LMS APIs

Institute APIs manage schools or organizations using the LMS.

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `api/lms/dashboard/` | Retrieve Dashboard Information| Yes |
| POST | `api/lms/support/ticket/` | Create Support Ticket | Yes |
| POST | `api/lms/session/` | Create a session | Yes |

---

## Content Access APIs

Content-access APIs determine which learning resources are available to an authenticated user.

A typical access flow is:

```text id="api004"
User Request
     │
     ▼
Authenticate User
     │
     ▼
Identify Institute
     │
     ▼
Check License
     │
     ▼
Check Content Access
     │
     ├───────────────┐
     ▼               ▼
Authorized        Unauthorized
     │               │
     ▼               ▼
Return Content    Reject Request
```

Only resources for which the user has appropriate access should be returned by protected APIs.

---

# HTTP Status Codes

The API uses standard HTTP status codes to communicate the result of a request.

| Status Code | Meaning |
|---|---|
| 200 | Request completed successfully |
| 201 | Resource created successfully |
| 204 | Request completed with no response body |
| 400 | Invalid request or validation error |
| 401 | Authentication required or authentication failed |
| 403 | User is authenticated but does not have permission |
| 404 | Requested resource was not found |
| 405 | HTTP method is not supported |
| 500 | Unexpected server-side error |

The exact status code returned depends on the API implementation.

---

# Error Response

API errors should provide enough information for the frontend to understand why a request failed.

A validation error may look similar to:

```json
{
    "field_name": [
        "This field is required."
    ]
}
```

An authentication or authorization error may contain a response similar to:

```json
{
    "detail": "Authentication credentials were not provided."
}
```

The exact error response format depends on the Django REST Framework configuration and custom exception handling.

---

# Pagination and Filtering

List APIs may return multiple resources and can use pagination when the result set is large.

A paginated response may contain information such as:

```json
{
    "count": 100,
    "next": "<next-page-url>",
    "previous": null,
    "results": []
}
```

Where implemented, APIs may also support filtering, searching, or ordering to allow the React application to retrieve the required subset of data efficiently.

The exact pagination and filtering behavior should be documented for each endpoint that supports it.

---

# API Security

The API security model is based on backend-enforced authentication and authorization.

Important principles include:

- Protected endpoints require authentication.
- User permissions are validated on the backend.
- Frontend route protection is not treated as the primary security mechanism.
- Institute-level access is validated by the backend.
- License and content access are validated before protected resources are returned.
- Private media stored in Amazon S3 is not intended to be publicly accessible.
- Sensitive credentials and configuration values are not exposed to the React application.
- API input is validated before being processed.
- Database operations are performed through Django's data-access layer.

---

# Example Content Access Flow

A typical Teacher or School Leader request for learning content follows this process:

```text id="api005"
1. User logs into the React LMS
             │
             ▼
2. React sends an authenticated API request
             │
             ▼
3. Django authenticates the request
             │
             ▼
4. Backend identifies the user and institute
             │
             ▼
5. Backend checks content authorization
             │
             ▼
6. Backend verifies applicable license/access
             │
             ▼
7. Authorized content is returned
             │
             ▼
8. React displays the content
```

For protected videos, an additional media-access step is performed before the video is played.

---

# API Design Principles

The LMS API follows these general principles:

- Backend-controlled authentication and authorization
- REST-based communication
- JSON-based data exchange where applicable
- Clear HTTP status codes
- Separation between frontend presentation and backend business logic
- Database access through Django ORM
- Protected access to licensed content
- Private storage for protected media

---

# API Responsibility

| Component | Responsibility |
|---|---|
| React | Send API requests and display responses |
| Django REST Framework | Handle API requests, authentication, permissions, serialization, and responses |
| Django | Implement application and business logic |
| Django ORM | Handle database interaction |
| PostgreSQL | Store structured application data |
| Amazon S3 | Store media files |
| Authentication Layer | Identify authenticated users |
| Authorization Layer | Determine whether users can access requested resources |

---

# Summary

The LMS API provides the communication layer between the React frontend and the Django backend.

The backend acts as the central authority for:

- Authentication
- Authorization
- User and institute management
- Subject and content management
- License management
- Content access
- Database operations
- Protected media access

This architecture allows the React application to focus on presentation and user interaction while Django remains responsible for enforcing the application's business rules and security requirements.