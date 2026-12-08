# Project Submission & Review Portal

A full-stack web application that allows developers to submit their GitHub projects and enables reviewers to evaluate submissions, approve projects, or request changes with feedback.

## Overview

The Project Submission & Review Portal provides a simple workflow for managing software project submissions in a remote development team.

Developers can submit their project title, GitHub repository URL, and description. Reviewers can view all submissions, approve projects, or request changes by providing feedback. All project information and review updates are stored persistently in an SQLite database.

## Features

### Developer Dashboard
- Submit projects with a title, GitHub repository URL, and description.
- Validate form inputs using React Hook Form and Zod.
- View all submitted projects.
- Track project review status.
- View feedback provided by reviewers.

### Reviewer Dashboard
- View all submitted projects.
- Access GitHub repositories directly.
- Approve project submissions.
- Request changes with mandatory feedback.
- View updated project statuses and feedback.

### Backend
- REST API developed using Flask.
- SQLite database for persistent storage.
- Three API endpoints for creating, retrieving, and reviewing projects.
- Automatic database table creation if it does not already exist.

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| React Hook Form | Form handling |
| Zod | Form validation |
| Python | Backend development |
| Flask | REST API |
| SQLite | Database |
| CSS | Styling |

## Project Structure

```text
project-submission-portal/
│
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── routes.py
│   │   └── database.py
│   │
│   ├── instance/
│   │   └── projects.db
│   │
│   ├── run.py
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Developer.jsx
    │   │   └── Reviewer.jsx
    │   │
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    │
    └── package.json
```

*Note: Adjust the component filenames or folder names above if your actual project structure differs.*

## REST API Endpoints

The application uses three REST API endpoints.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/projects` | Creates a new project submission |
| GET | `/api/projects` | Retrieves all project submissions |
| PATCH | `/api/projects/<id>/review` | Updates project status and feedback |

### Project Statuses

- **Pending:** Default status assigned when a project is submitted.
- **Approved:** Assigned when a reviewer approves a project.
- **Changes Requested:** Assigned when a reviewer requests modifications and provides feedback.

## Database Structure

The application uses an SQLite table named `Projects`.

| Column | Data Type | Description |
|---|---|---|
| id | INTEGER | Primary key, auto-incremented |
| title | TEXT | Project title |
| description | TEXT | Project description |
| url | TEXT | GitHub repository URL |
| status | TEXT | Project review status |
| feedback | TEXT | Reviewer feedback |

New projects are assigned the default status `Pending` and an empty feedback value.

## Installation and Setup

### Prerequisites

Make sure you have the following installed:

- Python 3
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd project-submission-portal
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows:

```bash
.venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Start the Flask server:

```bash
python run.py
```

The backend will run at:

`http://127.0.0.1:5000`

### 3. Set Up the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## Application Workflow

1. A developer opens the Developer Dashboard.
2. The developer enters project details and submits the form.
3. React validates the form using React Hook Form and Zod.
4. The Flask backend receives the submission through the POST endpoint.
5. The project is stored in the SQLite database with a `Pending` status.
6. The Reviewer Dashboard retrieves all submissions using the GET endpoint.
7. The reviewer approves the project or requests changes with feedback.
8. The Flask backend updates the database through the PATCH endpoint.
9. Both dashboards can retrieve and display the updated project status and feedback.

## Future Enhancements

- User authentication and role-based access.
- Individual developer submission histories.
- Search and filter functionality.
- Project review notifications.
- Deployment to a cloud hosting platform.

## Author

Pranjal Mohite

A full-stack project developed using React.js, Flask, and SQLite.

---

*This project demonstrates frontend development, form validation, REST API integration, backend development, database operations, and full-stack application design.*
