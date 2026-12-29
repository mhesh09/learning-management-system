# Authentication Architecture

## Overview

The Learning Management System (LMS) uses Django and Django REST Framework (DRF) as the central backend for user authentication and access control.

Authentication ensures that users are properly identified before accessing protected LMS resources. After authentication, the system determines the user's role and institute so that subsequent requests can be evaluated against the appropriate permissions and content access rules.

The React application is used by Teachers and School Leaders, while administrative users such as SuperAdmin and School Admin access the system through the Django administration interface.

The backend remains the authoritative layer for authentication and authorization.

---

## User Roles

The LMS supports multiple user roles with different responsibilities and access levels.

| Role | Interface | Primary Responsibility |
|---|---|---|
| SuperAdmin | Django Administration | Manage the LMS platform, subjects, content, licenses, institutes, and school administrators |
| School Admin | Django Administration | Manage institute-level users and content access |
| Teacher | React LMS | Access authorized learning content |
| School Leader | React LMS | Access authorized learning content |

User roles are used by the backend to determine which resources and operations are available to each authenticated user.

---

## Authentication Architecture

The authentication process is handled by the Django backend.

The general architecture is:

```text
User
  │
  │ Login Credentials
  ▼
React / Django Interface
  │
  │ Authentication Request
  ▼
Django + Django REST Framework
  │
  ├── Validate Credentials
  ├── Identify User
  ├── Determine User Role
  └── Establish Authenticated Session
  │
  ▼
Authenticated User
  │
  ▼
Protected Resources / APIs
```

The frontend is responsible for collecting credentials and maintaining the authenticated application state, while Django is responsible for validating the user's identity.

---

## Login Flow

The login process follows a backend-controlled authentication flow.

```text
User
 │
 │ Enter username and password
 ▼
Login Interface
 │
 │ Authentication request
 ▼
Django Authentication
 │
 ├── Validate credentials
 ├── Identify user
 ├── Determine role
 └── Establish authentication
 │
 ▼
Authenticated User
 │
 ▼
Access LMS Resources
```

If the credentials are invalid, authentication is rejected and the user is not granted access to protected resources.

---

## API Authentication

Teacher and School Leader requests to protected LMS APIs are authenticated by the Django backend.

The general request flow is:

```text
React LMS
    │
    │ Authenticated API Request
    ▼
Django REST Framework
    │
    ├── Authenticate User
    ├── Identify User
    ├── Check Permissions
    │
    ▼
API View
    │
    ▼
Business Logic
    │
    ▼
Database / Storage
```

Authentication is performed on the backend rather than relying on frontend checks alone.

This prevents users from gaining access to protected resources simply by modifying the frontend application or manually constructing API requests.

---

## Role-Based Access

After authentication, the system identifies the user's role.

The role determines which areas of the LMS the user can access and which operations they are permitted to perform.

```text
Authenticated User
        │
        ▼
    Identify Role
        │
 ┌──────┼───────────────┐
 ▼      ▼               ▼
Admin  Teacher      School Leader
 │       │               │
 ▼       ▼               ▼
Admin   LMS Content    LMS Content
Access    Access          Access
```

The backend is responsible for enforcing these permissions.

For example:

- **SuperAdmin** can manage platform-level resources.
- **School Admin** can manage resources and users associated with their institute.
- **Teacher** can access content authorized for their institute and account.
- **School Leader** can access content authorized for their institute and account.

---

## Institute-Based Access

Users are associated with an institute or school within the LMS.

Institute information is important when determining whether a user should have access to particular learning resources.

The relationship can be represented as:

```text
User
 │
 ▼
Institute
 │
 ▼
License
 │
 ▼
Authorized Content
```

When a Teacher or School Leader requests protected content, the backend can use the user's institute and associated access rules to determine whether the requested content is available to that user.

This provides an additional access boundary between different institutes using the LMS.

---

## Authentication and License Access

Authentication identifies the user, while authorization determines whether the authenticated user can access a particular resource.

For licensed content, the access process can be represented as:

```text
Authenticate User
        │
        ▼
Identify User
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
   ┌────┴────┐
   ▼         ▼
Allowed    Denied
   │         │
   ▼         ▼
Content    Access
Access     Rejected
```

The authentication system therefore works together with the LMS licensing and content-access mechanisms.

Detailed license management and content entitlement rules are documented separately in the license management architecture.

---

## Protected Resources

The LMS contains both public and protected resources.

### Public Resources

Public resources may include:

- Login endpoints
- Public application information
- Other resources that do not require an authenticated user

### Protected Resources

Protected resources may include:

- User profile information
- Subjects
- Topics
- Documents
- Videos
- Licensed learning content
- Institute-specific resources

Protected resources require successful authentication and, where applicable, additional authorization checks.

---

## Authentication and Media Access

Video content is stored in a private Amazon S3 bucket.

Authentication and authorization are performed before protected media is made available to the user.

```text
Teacher / School Leader
        │
        ▼
React LMS
        │
        │ Request Video
        ▼
Django / DRF
        │
        ├── Authenticate User
        ├── Identify Institute
        ├── Check License
        └── Check Content Access
        │
        ▼
Private Amazon S3
        │
        ▼
Authorized Media Access
        │
        ▼
React Video Player
```

The React application does not independently determine whether a user is authorized to access protected video content. The backend remains responsible for enforcing access control.

---

## Authentication Error Handling

The system distinguishes between authentication failures and authorization failures.

### Authentication Failure

Authentication fails when the user's identity cannot be verified.

Examples include:

- Invalid credentials
- Missing authentication credentials
- Invalid authentication information
- Expired authentication credentials, where applicable

An unauthenticated request to a protected resource should result in an appropriate authentication error, commonly represented by:

```text
401 Unauthorized
```

### Authorization Failure

A user may be successfully authenticated but still not have permission to access a particular resource.

Examples include:

- User does not have permission for the requested operation.
- User attempts to access content outside their institute.
- Requested content is not included in the applicable license.
- User does not have access to the requested resource.

These situations are commonly represented by:

```text
403 Forbidden
```

---

## Security Considerations

Authentication and authorization are enforced primarily on the backend.

Important security considerations include:

- User credentials must not be stored as plain-text passwords.
- Protected APIs require authentication.
- Authorization checks are performed by the backend.
- Frontend visibility controls are not considered sufficient security by themselves.
- Sensitive configuration and credentials should be stored securely through environment configuration.
- Private media files should not be publicly accessible from Amazon S3.
- Users should only receive access to resources for which they are authorized.
- Authentication and authorization rules should be consistently applied to protected API endpoints.

---

## Authentication Responsibility

| Component | Responsibility |
|---|---|
| React LMS | Collect login information, maintain application authentication state, and make authenticated API requests |
| Django | Authenticate users and manage user identity |
| Django REST Framework | Protect API endpoints and enforce authentication/permission requirements |
| PostgreSQL | Store user and application data required by the authentication system |
| Amazon S3 | Store private media files; access is controlled through the backend |

---

## Authentication Flow Summary

The overall authentication and access process can be summarized as:

```text
                    ┌──────────────┐
                    │     User     │
                    └──────┬───────┘
                           │
                           ▼
                    Login Interface
                           │
                           ▼
                  Django Authentication
                           │
                    Credentials Valid?
                       /          \
                     No            Yes
                     │              │
                     ▼              ▼
              Authentication     Identify
                   Error            User
                                    │
                                    ▼
                              Identify Role
                                    │
                                    ▼
                              Identify Institute
                                    │
                                    ▼
                            Protected API Request
                                    │
                                    ▼
                              Authorization
                                    │
                              ┌─────┴─────┐
                              │           │
                           Allowed      Denied
                              │           │
                              ▼           ▼
                         LMS Resource   403/401
```

The authentication architecture provides the foundation for the LMS security model. It establishes the identity of users and works together with role-based permissions, institute-level access, licensing, and content authorization to protect LMS resources.