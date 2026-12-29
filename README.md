# Learning Management System

A full-stack Learning Management System designed to manage educational content, users, courses, lessons, and learning activities through a React-based frontend and Django REST API backend.

🔗 **Live Demo:** 

### Super Admin:
   URL: https://superadminlms.bmahesh.com.np/login/

   #### Super Admin User With AccessLimit
   ------------------------------------
   Username : SuperAdminRam <br>
   Email: superadmin_ram@gmail.com <br>
   Password : zJ\0£(ipx845 <br>

   ### School Admin:
   URL: https://instituteadminlms.bmahesh.com.np/login/

   #### SchoolAdmin Credentials
   ---------------------------------
   Email: schooladmin_sam@gmail.com<br> 
   Password: oZPpKroBOMuGDqYz 

   ### School Teacher / School Leader
   URL: https://teacherlms.bmahesh.com.np/login

   #### School Teacher
   -----------------------
   Email: test_teacher_001@gmail.com<br> 
   Password: i4qKx1hj9V9HSAW6 
	
   ##### School Leader
   ---------------------
   Email: school_leader_john@gmail.com <br>
   Password : qIUbqwj6C4uScGCX 

## Overview

This project provides a centralized platform for managing and delivering educational content.

The system follows a monolithic backend architecture with a separate React frontend communicating with the Django REST API.

## Key Features

- User authentication and authorization
- Teacher , SchoolAdmin, SchoolLeader and SuperAdmin(with permission) management
- Course management
- Subject and topic management
- Video-based lessons
- Learning content management
- Teacher/SchoolLeader , SchoolAdmin and SuperAdmin dashboards
- RESTful API
- PostgreSQL database
- Role-based access control
- Administrative management
- File and media storage

## Technology Stack

### Frontend

- React
- JavaScript / TypeScript
- React Router
- Axios
- Material UI

### Backend

- Python
- Django
- Django REST Framework
- PostgreSQL
- JWT Authentication

### Infrastructure

- Nginx
- Docker
- Amazon S3
- GitHub Actions

## System Architecture

```text
                    ┌──────────────────────┐
                    │      React App       │
                    │      Frontend        │
                    └──────────┬───────────┘
                               │
                               │ REST API
                               ▼
                    ┌──────────────────────┐
                    │    Django + DRF      │
                    │      Backend         │
                    └──────────┬───────────┘
                               │
                  ┌────────────┴────────────┐
                  ▼                         ▼
          ┌───────────────┐        ┌───────────────┐
          │  PostgreSQL   │        │  Object/File  │
          │   Database    │        │    Storage    │
          └───────────────┘        └───────────────┘
```

For a more detailed explanation, see:

- [Architecture](docs/architecture.md)
- [Database Design](docs/database-design.md)
- [Authentication](docs/authentication.md)
- [API Documentation](docs/api.md)

## Project Structure

```text
learning-management-system/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── apps/
│   ├── config/
│   ├── manage.py
│   └── requirements.txt
│
├── docs/
├── screenshots/
├── .env.example
├── .gitignore
└── README.md
```

## Application Roles

The system supports different types of users with different permissions.

### Administrator

Responsible for managing the overall platform, users, courses, time-bound license and educational content.

### School Admin

Can manage assigned educational content and interact with courses and lessons.

### Student / School Leader

Can access available courses and educational materials and participate in the learning process.

## Authentication & Authorization

The backend provides authentication through the Django REST Framework API.

Authentication and authorization are handled at the API level, with permissions determining which resources each type of user can access.

See [Authentication Documentation](docs/authentication.md) for implementation details.

## Database

PostgreSQL is used as the primary relational database.

Major entities include:

```text
User
 │
 ├── Student
 │
 └── Teacher

Course
 │
 ├── Subject
 │    └── Topic
 │
 └── Lessons / Learning Content
```

See [Database Design](docs/database-design.md) for the detailed database structure.

## API

The Django backend exposes REST APIs consumed by the React frontend.

Example API areas:

```text
/api/auth/
/api/users/
/api/courses/
/api/subjects/
/api/topics/
/api/lessons/
```

For complete API documentation, see [API Documentation](docs/api.md).

## Screenshots

### Teacher / School Leader Dashboard

![Screenshot](./screenshots/SchoolTeacherAndLeader/SchoolTeacherDashboard.png)

### School Admin Dashboard

![Screenshot](./screenshots/SchoolAdmin/SchoolAdminDashboard.png)

### Super Admin Management

![Screenshot](./screenshots/SuperAdmin/SuperAdminDashboard.png)

## Local Development

### Backend

```bash
cd backend

python -m venv venv
source venv/bin/activate

pip install -r requirements.txt

python manage.py migrate
python manage.py runserver
```

### Frontend

```bash
cd frontend

npm install
npm run dev
```

Create a local `.env` file using `.env.example` and configure the required environment variables.

## Testing

The project includes automated tests for critical backend functionality.

Testing areas include:

- Authentication
- API endpoints
- User permissions
- Course management
- Data validation
- Business logic

## Security

Sensitive configuration and credentials are not committed to the repository.

Environment-specific values should be provided through environment variables.

Never commit:

```text
.env
API keys
AWS credentials
Database passwords
Private certificates
Production credentials
```

## Architecture Decisions

Some important technical decisions in this project include:

### Why React?

React provides a component-based architecture for building an interactive learning interface.

### Why Django REST Framework?

Django REST Framework provides a mature framework for developing APIs, authentication, permissions, serialization, and database-backed business logic.

### Why PostgreSQL?

PostgreSQL provides reliable relational data management and supports the relationships required by the LMS.

### Why a separate React frontend?

Separating the frontend from the Django API allows the user interface and backend API to evolve independently while communicating through well-defined REST endpoints.

## Current Limitations

Document known limitations of the current implementation here.

Examples:

- Limited automated test coverage
- Some administrative operations require further refinement
- Additional reporting functionality could be added

## Future Improvements

Potential future improvements include:

- Expanded automated test coverage
- Advanced analytics and reporting
- Improved search functionality
- Notification system
- Improved course recommendation features
- More comprehensive API documentation
- CI/CD improvements

## Author

**Mahesh Basnet**

Python / Django / FastAPI / React Developer

## License

Add the appropriate license for this project.

If this project is proprietary or based on client-owned software, do not add an open-source license without confirming that you have the right to do so.