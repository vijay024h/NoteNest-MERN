# NoteNest – Online Notes Manager

A full-stack MERN application that allows users to securely create an account and manage their personal notes. Users can create, view, edit, search, pin and delete notes through a simple, responsive interface.

**Project status:** Functional MERN MVP with authentication, personal note management, and MongoDB integration.

**GitHub Repository:** [NoteNest-MERN](https://github.com/vijay024h/NoteNest-MERN)

---

## Problem Statement

People often save ideas, reminders and important information across different applications or files, making them difficult to organise and find.

NoteNest provides one simple platform where users can manage their personal notes. Each account can access only the notes associated with that account.

## Features

- **User Authentication:** Signup and login using email and password.
- **Password Security:** Passwords are hashed using bcryptjs before storage.
- **JWT Authentication:** JSON Web Tokens protect private note operations.
- **Create Notes:** Add notes with a title and content.
- **View Notes:** Display saved personal notes.
- **Edit Notes:** Update existing notes.
- **Delete Notes:** Remove unwanted notes.
- **Search Notes:** Search by note title or content.
- **Pin Notes:** Pin and unpin important notes.
- **User Data Isolation:** Each user can access only their own notes.
- **Responsive Interface:** React-based interface with loading and error handling.

## Application Screenshots

The following screenshots demonstrate the main features of NoteNest.

### 1. Login Page

![NoteNest Login](docs/screenshots/Login.png)

### 2. Notes Dashboard

![NoteNest Dashboard](docs/screenshots/Dashboard.png)

### 3. Create and Edit Notes

![Create and Edit Notes](docs/screenshots/Create-Edit.png)

### 4. Pinned Notes

![Pinned Notes](docs/screenshots/Pinned-notes.png)

### 5. Search Notes

![Search Notes](docs/screenshots/Search-note.png)

## User Workflow

1. A new user creates an account using their name, email and password.
2. The backend validates the information and hashes the password using bcryptjs.
3. The user logs in with their registered credentials.
4. The backend generates a JWT for authentication.
5. The authenticated user can create and manage personal notes.
6. Notes are saved in MongoDB and remain available after logging out and logging in again.
7. A different account has access only to its own notes.

## Technology Stack

| Technology | Purpose |
|---|---|
| MongoDB | Stores user and note information |
| Express.js | Backend REST API |
| React.js | Frontend user interface |
| Node.js | Backend JavaScript runtime |
| Mongoose | MongoDB schemas and database operations |
| bcryptjs | Password hashing and comparison |
| JSON Web Token (JWT) | User authentication |
| Vite | Frontend development and production build |
| CSS | Application styling |

## Application Architecture

```mermaid
flowchart TD
    A[User Browser] --> B[React Frontend]
    B -->|API Requests with JWT| C[Express REST API]
    C --> D[Authentication Middleware]
    D --> E[Note Routes]
    E --> F[Mongoose Models]
    F --> G[(MongoDB)]
```

The frontend communicates with the backend through `client/src/api.js`.

The backend is organised into routes, middleware, models and database configuration.

The authentication middleware verifies the JWT and identifies the logged-in user. Note database operations are restricted using the authenticated user's ID to prevent access to another user's notes.

## Project Structure

```text
notenest-mern/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Note.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── noteRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── docs/
│   └── screenshots/
│       ├── Login.png
│       ├── Dashboard.png
│       ├── Create-Edit.png
│       ├── Pinned-notes.png
│       ├── Search-note.png
│       └── README.md
│
├── AI_DEVELOPMENT_LOG.md
├── TESTING_CHECKLIST.md
├── .gitignore
└── README.md
```

## Requirements

Before running the project, make sure you have:

- Node.js (20.19+ or 22.12+ recommended)
- npm
- MongoDB Community Server or MongoDB Atlas
- Visual Studio Code

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/vijay024h/NoteNest-MERN.git
cd NoteNest-MERN
```

### 2. Configure MongoDB

NoteNest can use either a local MongoDB server or MongoDB Atlas.

**Local MongoDB connection:**

```text
mongodb://127.0.0.1:27017/notenest
```

**MongoDB Atlas:**

1. Create a MongoDB Atlas account and cluster.
2. Create a database user.
3. Configure network access for your IP address.
4. Copy the MongoDB connection string.
5. Use the database name `notenest` in the connection string.

### 3. Configure the Backend

Open a terminal in the project directory:

```bash
cd server
npm ci
```

Create a `.env` file inside the `server` folder by copying `.env.example`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure `server/.env`:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb://127.0.0.1:27017/notenest
JWT_SECRET=your_long_random_secret
```

Replace the JWT secret with a strong random value. Do not share or commit this file.

Start the backend:

```bash
npm run dev
```

The backend should connect to MongoDB and run at:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 4. Configure the Frontend

Open a second terminal at the project root:

```bash
cd client
npm ci
```

Create `client/.env` by copying `.env.example`.

Configure it as:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the URL displayed by Vite, normally:

```text
http://localhost:5173
```

### 5. Build the Frontend

To check the production build:

```bash
npm run build
```

Vite generates the production files inside the `client/dist` folder.

## API Endpoints

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Authenticate a user |
| GET | `/api/notes` | Required | Get personal notes |
| POST | `/api/notes` | Required | Create a note |
| PUT | `/api/notes/:id` | Required | Update a note |
| PATCH | `/api/notes/:id/pin` | Required | Pin or unpin a note |
| DELETE | `/api/notes/:id` | Required | Delete a note |
| GET | `/api/health` | Public | Check backend status |

Protected API requests use the following header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Validation and Error Handling

- Signup requires a name, email and password.
- Email format is validated.
- Passwords must contain at least six characters.
- Duplicate email registration is rejected.
- Login checks the supplied email and password.
- Note creation and editing require a title.
- Note IDs are validated before database operations.
- Protected routes reject missing or invalid authentication tokens.
- API errors are handled and useful messages are displayed in the frontend.

## Testing and Verification

The following major workflows have been manually tested:

- User signup and login.
- Duplicate registration and invalid login.
- Creating, editing and deleting notes.
- Pinning and unpinning notes.
- Searching notes.
- Accessing notes using a second user account.
- Logging out and logging in again.
- Checking that notes remain available after refreshing the page.

The frontend production build was also tested successfully using `npm run build`.

For additional test cases and results, see [TESTING_CHECKLIST.md](./TESTING_CHECKLIST.md).

These checks represent manual testing and a successful build, not a complete automated test suite or security audit.

## AI-Assisted Development – Code0

Code0 / CodeZero was used during the development and review of NoteNest.

AI assistance included:

- Understanding the project structure and application workflow.
- Reviewing authentication and security-related implementation.
- Reviewing CRUD operations and user-specific note access.
- Reviewing code quality, possible issues and documentation.

AI-generated suggestions and findings were reviewed independently. Application changes and tests were checked before being accepted.

The detailed activity records, findings and verification notes are documented in [AI_DEVELOPMENT_LOG.md](./AI_DEVELOPMENT_LOG.md).

Code0 was used as a development assistant; the final implementation and verification remain the developer's responsibility.

## Known Limitations

NoteNest is an academic MVP and is not intended as a production-ready service.

Current limitations include:

- No password reset or email verification.
- No Google or social login.
- No file attachments or collaborative note editing.
- JWT is stored in browser localStorage.
- Authentication rate limiting and additional production security measures are not implemented.
- No automated unit or integration test suite.

Possible future improvements include password recovery, email verification, stronger security controls, automated testing and deployment.

## Future Scope

- Add password reset and email verification.
- Introduce categories and tags for notes.
- Add rich-text editing.
- Support file attachments.
- Develop a mobile-friendly application.
- Deploy the application using cloud services.

## Author

Vijay B H
Repository: https://github.com/vijay024h/NoteNest-MERN