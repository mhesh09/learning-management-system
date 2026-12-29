# Database Architecture

The Learning Management System uses **PostgreSQL** as its primary relational database.

Django's ORM is used to define and manage the database models, relationships, queries, and migrations.

The database stores structured application data such as users, institutes, licenses, subjects, documents, content metadata, and access relationships.

Large video files are stored separately in a private Amazon S3 bucket. PostgreSQL stores the metadata and references required to manage those videos.

---

# 1. Database Architecture Overview

The major relationships in the system can be represented as:

```text id="qj1p5k"
                         SuperAdmin
                             │
                             │ manages
                             ▼
                         Institute
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
        School Admin      Teachers     School Leaders
              │
              │ manages access
              ▼
           License
              │
              │ grants access to
              ▼
        Educational Content
              │
        ┌─────┼──────┐
        ▼     ▼      ▼
     Subject Topic  Documents
                       │
                       ▼
                     Videos
                       │
                       ▼
                  Amazon S3
```

This represents the logical structure of the LMS rather than the exact physical database schema.

---

# 2. Core Database Entities

The main database entities include:

| Entity | Purpose |
|---|---|
| User | Stores users and their roles |
| Institute | Represents a school or educational organization |
| Subject | Represents an educational subject |
| Topic | Organizes content within a subject |
| Document | Stores document/content metadata |
| Video | Stores video metadata and S3 references |
| License | Represents an institute's licensed access |
| License Content | Associates licensed content with a license |
| User/Institute relationship | Associates users with their institute |
| Content Access | Represents user or institute-level access where applicable |

The exact entities should match the actual Django models implemented in the project.

---

# 3. User and Role Model

The system supports multiple types of users.

Conceptually:

```text id="v3u8ms"
                         User
                          │
             ┌────────────┼────────────┐
             ▼            ▼            ▼
        SuperAdmin    School Admin   Institute Users
                                      │
                              ┌───────┴────────┐
                              ▼                ▼
                           Teacher       School Leader
```

The user model contains the information required to identify a user and determine their role.

Typical information may include:

- User ID
- Name
- Email / username
- Password information
- Role
- Institute association
- Account status
- Created/updated timestamps

The actual fields should be documented based on the project's Django user model.

---

# 4. Institute Model

An institute represents a school or educational organization using the LMS.

The relationship can be represented as:

```text id="qf3n9a"
Institute
    │
    ├── School Admin(s)
    │
    ├── Teacher(s)
    │
    ├── School Leader(s)
    │
    └── License(s)
```

An institute may have multiple users and licenses depending on the business rules.

Typical fields may include:

- Institute ID
- Institute name
- Address
- Contact information
- Status
- Created date
- Updated date

Only document fields that actually exist in the implementation.

---

# 5. License Model

The license model represents an institute's entitlement to educational resources.

The general relationship is:

```text id="r8qj5b"
SuperAdmin
    │
    │ creates
    ▼
License
    │
    │ assigned to
    ▼
Institute
```

A license may contain information such as:

- License ID
- License name/type
- Institute ID
- Start date
- Expiration date
- Status
- License limits
- Created/updated timestamps

The exact fields depend on how licensing is implemented.

---

# 6. License and Content Relationship

A license determines which educational resources an institute can access.

Conceptually:

```text id="9rj8w2"
License
    │
    ├──────────► Subject
    │
    ├──────────► Topic
    │
    ├──────────► Document
    │
    └──────────► Video
```

If a license can contain multiple pieces of content and the same content can belong to multiple licenses, the relationship should normally be represented using an intermediate relationship table/model.

For example:

```text id="y6e3tg"
License
   │
   │ 1:N
   ▼
LicenseContent
   │
   │ N:1
   ▼
Content
```

Whether this is actually how your project is implemented should be confirmed from the Django models.

---

# 7. Subject and Topic Structure

Educational content is organized hierarchically.

A simplified relationship is:

```text id="zq0f3m"
Subject
   │
   └── 1:N
        │
        ▼
       Topic
        │
        ├── Documents
        │
        └── Videos
```

A subject can contain multiple topics.

Topics organize the educational resources associated with a subject.

---

# 8. Document Model

Documents represent educational resources that can be accessed through the LMS.

A document may contain metadata such as:

- Document ID
- Title
- Description
- Subject/topic relationship
- File reference
- Status
- Created date
- Updated date

The database should store the metadata required by the application.

The actual file may be stored separately if object storage is used.

---

# 9. Video Model

Video information is represented separately from the actual video file.

For example:

```text id="8whj5r"
Video Database Record
       │
       ├── Video ID
       ├── Title
       ├── Topic ID
       ├── Description
       └── S3 Object Reference
                    │
                    ▼
             Private Amazon S3
                    │
                    └── Actual Video
```

PostgreSQL stores the video's application metadata and S3 reference.

The actual video file is stored in the private S3 bucket.

---

# 10. User and Institute Relationships

Institute users are associated with the institute they belong to.

Conceptually:

```text id="7d1m4q"
Institute
    │
    │ 1:N
    ▼
User
```

The user's role determines what operations they can perform.

For example:

```text id="z1c7jp"
Institute
    │
    ├── School Admin
    │
    ├── Teacher
    │
    └── School Leader
```

This relationship is important when enforcing institute-level content access.

---

# 11. Content Access Relationships

The database should maintain the relationships required to determine whether content is available to a user.

A conceptual model is:

```text id="g4s8xq"
User
 │
 ▼
Institute
 │
 ▼
License
 │
 ▼
Licensed Content
 │
 ▼
Subject / Topic / Document / Video
```

When a Teacher or School Leader requests content, the backend uses these relationships to determine whether the content is available to that user.

The exact access model should reflect whether access is granted:

- Directly to users
- Through their institute
- Through a license
- Through a combination of these relationships

---

# 12. Entity Relationship Diagram

The complete database should be represented using an ER diagram.

A simplified example is:

```text id="4j8r0n"
┌───────────────┐
│     USER      │
├───────────────┤
│ id            │
│ role          │
│ institute_id  │
└───────┬───────┘
        │
        │ N:1
        ▼
┌────────────────┐
│   INSTITUTE    │
├────────────────┤
│ id             │
│ name           │
└───────┬────────┘
        │
        │ 1:N
        ▼
┌────────────────┐
│    LICENSE     │
├────────────────┤
│ id             │
│ institute_id   │
│ start_date     │
│ expiry_date    │
│ status         │
└───────┬────────┘
        │
        │ 1:N
        ▼
┌────────────────────┐
│  LICENSE_CONTENT   │
├────────────────────┤
│ id                 │
│ license_id         │
│ content_id         │
└─────────┬──────────┘
          │
          │ N:1
          ▼
┌────────────────────┐
│      CONTENT       │
├────────────────────┤
│ id                 │
│ title              │
│ topic_id           │
│ content_type       │
└─────────┬──────────┘
          │
          │ N:1
          ▼
┌────────────────────┐
│       TOPIC        │
├────────────────────┤
│ id                 │
│ subject_id         │
│ name               │
└─────────┬──────────┘
          │
          │ N:1
          ▼
┌────────────────────┐
│      SUBJECT       │
├────────────────────┤
│ id                 │
│ name               │
└────────────────────┘
```

This is only an example. **Your actual ER diagram should be generated from your real Django models.**

---

# 13. Database Constraints

Database constraints should be used where appropriate to maintain data integrity.

Examples include:

- Primary keys
- Foreign keys
- Unique constraints
- Not-null constraints
- Appropriate indexes
- Check constraints where applicable

For example:

```text id="9j2d8h"
User.institute_id
        │
        ▼
Institute.id
```

A foreign-key relationship ensures that an institute referenced by a user exists.

---

# 14. Database Migrations

Django migrations are used to manage changes to the PostgreSQL database schema.

Typical workflow:

```text id="x9q0v1"
Django Model Change
        │
        ▼
python manage.py makemigrations
        │
        ▼
Migration File
        │
        ▼
python manage.py migrate
        │
        ▼
PostgreSQL Schema
```

Migration files should be committed to the repository so that the database schema can be reproduced in another environment.

---

# 15. Database and S3 Separation

The LMS separates structured application data from large media files.

```text id="7w3h9x"
                   LMS Backend
                       │
             ┌─────────┴─────────┐
             ▼                   ▼
       PostgreSQL            Amazon S3
             │                   │
             │                   │
       Metadata & Data       Actual Videos
             │                   │
             └─────────┬─────────┘
                       │
                  Application
```

This prevents large video files from being stored directly in PostgreSQL and allows object storage to handle media files independently.

---

# 16. Data Access Flow

A typical content request involves several database relationships.

```text id="e4j7xq"
Teacher
   │
   ▼
User
   │
   ▼
Institute
   │
   ▼
License
   │
   ▼
Licensed Content
   │
   ▼
Topic
   │
   ▼
Subject
```

The Django backend uses these relationships when determining whether the requested content can be provided to the user.

For video content, the database also provides the information required to locate the corresponding object in private Amazon S3 storage.

---

# 17. Data Integrity and Security

The database layer should protect the integrity of application data.

Important considerations include:

- Foreign-key relationships
- Unique identifiers
- Appropriate constraints
- Controlled database permissions
- Secure database credentials
- Environment-specific configuration
- Regular backups in production
- Avoiding sensitive credentials in source control

Production database credentials must never be committed to GitHub.

---

# 18. Summary

The PostgreSQL database provides the structured data layer of the LMS.

The most important relationships are:

```text id="0s4d8x"
SuperAdmin
    │
    ▼
Institute
    │
    ├── Users
    │     ├── School Admin
    │     ├── Teacher
    │     └── School Leader
    │
    └── Licenses
            │
            ▼
       Licensed Content
            │
            ├── Subjects
            ├── Topics
            ├── Documents
            └── Videos
                         │
                         ▼
                    Private S3
```

PostgreSQL manages the application's structured data and relationships, while Amazon S3 stores the actual video files.