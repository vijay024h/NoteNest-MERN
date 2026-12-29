# NoteNest — Online Notes Manager

A full-stack MERN application where users can create an account and privately create, view, edit, search, pin and delete their notes.

> **Project status:** One-day MVP starter. Complete the Code0 activity log, run the test checklist, and add real screenshots/demo evidence before submitting this repository.

## Problem statement

People often save quick ideas and reminders across different apps or files, making them difficult to organise and find. NoteNest provides one simple place for a user to keep personal notes. Each account sees only the notes it owns.

## Core features

- User signup and login with email and password.
- Passwords are hashed with `bcryptjs` before they are stored.
- JWT authentication protects all note endpoints.
- Create, view, edit and delete notes.
- Search notes by title or content.
- Pin and unpin important notes.
- Notes are scoped to the authenticated user's MongoDB ID.
- Responsive React interface with loading and error states.

## User workflow

1. A new user opens the app and creates an account.
2. The backend validates the details, hashes the password and stores the user in MongoDB.
3. The backend returns a signed JWT; the frontend uses it for authenticated API requests.
4. The user creates and manages personal notes from the dashboard.
5. The user can log out and later log in again to retrieve their saved notes.
6. A second account has a separate collection of notes and cannot access the first account's notes through the API.

## Technology stack

| Technology | Use |
|---|---|
| MongoDB | Store users and notes |
| Express.js | Build REST API routes and middleware |
| React.js | Build the user interface |
| Node.js | Run the backend JavaScript server |
| Mongoose | Define schemas and query MongoDB |
| bcryptjs | Hash and compare passwords |
| JSON Web Token (JWT) | Authenticate requests |
| Vite | Run and build the React frontend |

## Application architecture

```mermaid
flowchart TD
    A[User in browser] --> B[React frontend]
    B -->|JSON requests + Bearer JWT| C[Express REST API]
    C --> D[Authentication middleware]
    D --> E[Routes and controllers]
    E --> F[Mongoose models]
    F --> G[(MongoDB)]
```

The frontend calls the backend using `client/src/api.js`. The backend is organised into route, middleware, model and database-configuration folders. The `protect` middleware verifies the JWT and places the authenticated user ID on the request. Note queries include that user ID so one account cannot read or modify another account's notes.

## Project structure

```text
notenest-mern/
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
├── client/
│   ├── src/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── docs/
│   └── screenshots/
├── AI_DEVELOPMENT_LOG.md
├── TESTING_CHECKLIST.md
└── README.md
```

## Requirements

- Node.js 20.19+ or 22.12+ (use a supported LTS release)
- npm
- MongoDB Atlas account or a local MongoDB server
- Visual Studio Code
- Code0 / CodeZero VS Code extension (required by the task brief)

## Setup and installation

### 1. Get the project

```bash
git clone <YOUR_PUBLIC_GITHUB_REPOSITORY_URL>
cd notenest-mern
```

Or download the ZIP and open the extracted `notenest-mern` folder in VS Code.

### 2. Configure MongoDB

For MongoDB Atlas:

1. Create a free cluster.
2. Create a database user and password.
3. Add your current IP address to the Atlas IP access list.
4. Select **Connect → Drivers → Node.js** and copy the connection string.
5. Add the database name `notenest` to the connection string.

Example format (replace the placeholders):

```text
mongodb+srv://YOUR_DB_USER:YOUR_DB_PASSWORD@YOUR_CLUSTER/notenest?retryWrites=true&w=majority
```

You can alternatively use a local MongoDB instance:

```text
mongodb://127.0.0.1:27017/notenest
```

### 3. Configure and run the backend

Open a terminal in the project root:

```bash
cd server
npm install
```

Copy `server/.env.example` to `server/.env`.

Windows Command Prompt:

```bat
copy .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Edit `server/.env`:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Generate a strong random JWT secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Start the backend:

```bash
npm run dev
```

Expected terminal messages:

```text
MongoDB connected successfully
NoteNest backend running at http://localhost:5000
```

Check the health endpoint at `http://localhost:5000/api/health`.

### 4. Configure and run the frontend

Open a **second terminal** at the project root:

```bash
cd client
npm install
```

Copy `client/.env.example` to `client/.env` and set:

```env
VITE_API_URL=http://localhost:5000
```

Start React/Vite:

```bash
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## API endpoints

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| POST | `/api/auth/signup` | Public | Create an account |
| POST | `/api/auth/login` | Public | Log in |
| GET | `/api/notes` | Required | Get the current user's notes |
| POST | `/api/notes` | Required | Create a note |
| PUT | `/api/notes/:id` | Required | Edit a note |
| PATCH | `/api/notes/:id/pin` | Required | Pin or unpin a note |
| DELETE | `/api/notes/:id` | Required | Delete a note |
| GET | `/api/health` | Public | Check backend status |

Protected requests use this HTTP header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Validation and error handling

- Signup requires a name, email and password; the email format is checked and the password must contain at least six characters.
- Duplicate email registration is rejected.
- Login returns an authentication error for invalid credentials.
- Note creation and editing require a non-empty title.
- Note IDs are checked before database operations.
- Missing or invalid JWTs are rejected by authentication middleware.
- Database/model errors are passed to the Express error handler and returned as JSON messages.
- The frontend API helper displays a useful message when the backend cannot be reached or an API request fails.

## Testing and debugging

Follow [`TESTING_CHECKLIST.md`](./TESTING_CHECKLIST.md). Record the date and actual result for each test. Test at least:

- Signup, duplicate signup, login and incorrect password.
- Creating, reading, editing, pinning and deleting notes.
- Accessing protected routes without a token.
- Data isolation between two different accounts.
- Reloading the page and logging out/in again.
- Invalid input and backend/database connection errors.

Do not mark a test as passed unless you have run it and observed the expected result.

## AI development experience — Code0 / CodeZero

The task brief requires the Code0 VS Code extension. Install it from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=frigga.code0), sign in, add this local repository to its workspace, and connect one of the supported coding agents or its OpenRouter option before starting agent-assisted work.

**Important:** The entries below are the four Code0 activities planned for this project. After performing each activity, replace the prompts/placeholders with what actually happened. Do not submit this README with uncompleted placeholders or claim Code0 generated or changed code unless you verified that it did.

| Activity | What to ask Code0 to do | What I independently verify | Actual outcome to record |
|---|---|---|---|
| 1. Understand the application | Explain the frontend/backend structure, signup-to-login flow, JWT verification and how a note is linked to its owner. Ask for file references and request no code changes. | Open the referenced files and trace the request flow yourself. | `[Record the actual explanation, useful file references and what you learned.]` |
| 2. Review authentication and validation | Review signup/login for missing validation, duplicate email handling, password hashing and JWT mistakes. Ask for a plan before changes. | Test valid signup, duplicate signup, wrong password, missing fields and password hashing in MongoDB. | `[Record the actual suggestion, accepted changes and test result.]` |
| 3. Review notes CRUD and ownership | Trace create/read/update/delete/pin operations. Ask Code0 to check whether every note query is scoped to the logged-in user. | Use two accounts and try to access or edit the other account's note. Verify the API response and MongoDB records. | `[Record the actual findings, changes and isolation-test result.]` |
| 4. Debugging, tests and documentation | Ask Code0 to review error handling and propose a compact test checklist; ask it to review README clarity. | Run the tests in `TESTING_CHECKLIST.md`, inspect API status codes/responses, and verify the documented commands. | `[Record the actual bug/findings, fix, independent verification and final result.]` |

A detailed record template is available in [`AI_DEVELOPMENT_LOG.md`](./AI_DEVELOPMENT_LOG.md). Keep a few screenshots of Code0 prompts/plans or its relevant output as evidence if permitted by your evaluator.

## Screenshots and demonstration

Add your own screenshots to `docs/screenshots/` after running the application. Suggested captures:

1. `signup.png` — account registration screen.
2. `login.png` — login screen.
3. `dashboard.png` — notes dashboard with saved notes.
4. `note-editor.png` — create or edit note view.
5. `code0-activity.png` — Code0 activity or plan (optional evidence).

Then embed the images here, for example:

```markdown
![NoteNest dashboard](docs/screenshots/dashboard.png)
```

**Live demo:** `[Add a deployed application URL if you deploy it]`
**Demo video:** `[Add a short screen-recording link if you create one]`
**Public GitHub repository:** `[Add your public GitHub URL after pushing the project]`

A deployment is optional unless your evaluator separately asks for a hosted application. A working local demonstration plus screenshots or a short recording can document the MVP.

## GitHub submission

1. Create a **public** repository on GitHub named `notenest-mern`.
2. Do not initialize the remote repository with another README if this local project already has one.
3. From the project root, run:

```bash
git init
git add .
git status
git commit -m "Initial commit: NoteNest MERN notes manager"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/notenest-mern.git
git push -u origin main
```

4. Replace `YOUR_USERNAME` with your GitHub username.
5. Open the public repository in a browser and confirm the README and files are visible.
6. Confirm no `.env`, MongoDB password, JWT secret or other credential has been committed. Only `.env.example` files should be in the repository.
7. Replace the GitHub and demo placeholders above with real links.

## Known limitations

- This is a learning/MVP project, not a production-ready service.
- JWTs are stored in browser `localStorage`; this is simpler for a demonstration but is more exposed to browser-side script compromise than a carefully configured HttpOnly-cookie session.
- There is no password reset, email verification, social login, collaboration, file attachment or rich-text editor.
- The included validation is suitable for the MVP; production deployment should add stronger rate limiting, security headers, stricter input policy, HTTPS, secure session handling, monitoring and managed secret storage.
- A MongoDB Atlas account and network access configuration are required when using Atlas.

## Author

`[Add your name and contact/profile link if required by your submission.]`
