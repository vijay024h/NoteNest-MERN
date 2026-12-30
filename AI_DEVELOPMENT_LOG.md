# Code0 / CodeZero Development Activity Log

**Project:** NoteNest – Online Notes Manager  
**Technology:** MERN Stack  
**AI Development Tool:** Code0 / CodeZero  
**Connected Provider:** GitHub Copilot  
**Agent:** Code-Zero  
**Mode:** Standard

This document records the use of Code0 during the development and review of NoteNest. Code0 was used to understand the application, review authentication, inspect note management and identify possible improvements.

The suggestions provided by Code0 were reviewed independently before accepting changes or conclusions.

---

## Activity 1 — Understanding the Existing Codebase

- **Date:** 2026-12-29
- **Code0 mode/provider:** Code-Zero Agent with GitHub Copilot, Standard mode.
- **Prompt used:**

  > Explain the NoteNest repository structure and trace the signup, login, JWT authentication and notes management workflow. Identify the important frontend and backend files. Do not make any code changes.

- **Code0 assistance:**

  Code0 helped explain the overall project structure and the responsibilities of the frontend and backend.

  It identified the React application, API communication file, Express routes, authentication middleware, Mongoose models and database configuration.

  It also helped explain how the frontend communicates with the backend and how authentication is used for protected note operations.

- **Changes accepted:** No code changes.
- **Independent verification:**

  Opened and reviewed the relevant React components, API helper, authentication routes, middleware, note routes and database models.

- **Outcome:**

  Understood the application's request flow, project organisation and the connection between the frontend, backend and MongoDB.

- **Evidence:** Code0 session and repository review.

---

## Activity 2 — Authentication and Security Review

- **Date:** 2026-12-29
- **Code0 mode/provider:** Code-Zero Agent with GitHub Copilot, Standard mode.
- **Prompt used:**

  > Review the authentication implementation for password security, JWT handling, input validation, duplicate email registration and possible security issues. Explain the findings and recommend improvements before making changes.

- **Code0 assistance:**

  Code0 reviewed the signup and login implementation and identified the following points:

  1. Passwords are hashed using bcryptjs before being stored.
  2. Password comparison is performed during login.
  3. JWT authentication includes token verification and expiry.
  4. Duplicate email registration is handled.
  5. Authentication rate limiting is not implemented.
  6. The minimum password length is six characters.
  7. Additional production-level security improvements could be introduced.

  It also highlighted the importance of using a strong JWT secret instead of leaving an example secret unchanged.

- **Changes accepted:** No authentication code changes were made as part of this review.
- **Independent verification:**

  Reviewed the authentication routes and checked the existing password hashing, password comparison and JWT implementation.

  Manually tested signup, login, invalid credentials and duplicate registration.

- **Outcome:**

  The existing authentication workflow was retained for the academic MVP. Rate limiting and stronger production-level security controls remain future improvements.

- **Evidence:** Code0 authentication and security review.

---

## Activity 3 — Notes CRUD and User Data Isolation

- **Date:** 2026-12-29
- **Code0 mode/provider:** Code-Zero Agent with GitHub Copilot, Standard mode.
- **Prompt used:**

  > Review the NoteNest notes management implementation. Trace create, read, update, delete, pin and unpin operations. Check whether every database operation is restricted to the authenticated user's ID. Identify possible cross-user access issues. Do not make changes.

- **Code0 assistance:**

  Code0 inspected the React frontend, Express note routes, authentication middleware and Mongoose note model.

  It confirmed the implementation of:

  - Creating notes through the POST endpoint.
  - Viewing notes through the GET endpoint.
  - Editing notes through the PUT endpoint.
  - Deleting notes through the DELETE endpoint.
  - Pinning and unpinning notes through the PATCH endpoint.
  - Searching notes by title and content on the frontend.

  Code0 found that note queries were scoped using the authenticated user's ID, helping prevent one user from accessing another user's notes.

  It also identified a small interface issue: the Pinned Notes sidebar item was initially not interactive.

- **Changes accepted:**

  The sidebar navigation was improved manually in `client/src/App.jsx` to allow switching between All Notes and Pinned Notes.

  No backend changes were made based on this review.

- **Independent verification:**

  Manually tested note creation, editing, deletion, pinning, unpinning and searching.

  Tested with two different user accounts to check that each account displayed its own notes.

- **Outcome:**

  The main notes management operations worked correctly during manual testing. The pinned notes navigation issue was also addressed.

- **Evidence:** Code0 notes CRUD and ownership review.

---

## Activity 4 — Debugging, Build Verification and Documentation Review

- **Date:** 2026-12-30
- **Code0 mode/provider:** Code-Zero Agent with GitHub Copilot, Standard mode.
- **Prompt used:**

  > Review the NoteNest project for possible runtime errors, build issues, missing validation and documentation problems. Identify improvements and explain how I can independently verify them. Do not make changes without approval.

- **Code0 assistance:**

  Code0 identified several possible improvements during its review:

  1. The frontend build script needed correction.
  2. Authentication rate limiting was not implemented.
  3. Some malformed requests could receive better error handling.
  4. The project could benefit from automated tests.
  5. Additional production-level security improvements were recommended.

  A separate Code0 review also identified that the frontend build script used `vite` instead of `vite build`.

- **Changes accepted:**

  The frontend build script was manually corrected in `client/package.json`:

  `vite` was replaced with `vite build` for the build command.

  The README and screenshots documentation were also updated manually during the project completion process.

- **Independent verification:**

  Executed the following commands:

  - `npm ci` inside the client folder.
  - `npm ci` inside the server folder.
  - `npm run build` inside the client folder.

  The production build completed successfully.

  Also manually checked the main application workflows and reviewed the GitHub repository after pushing the project.

- **Outcome:**

  The frontend production build completed successfully, and the project documentation and GitHub repository were updated.

  Automated testing, rate limiting and additional production security improvements remain future work.

- **Evidence:** Code0 review findings, successful Vite build output and GitHub repository.

---

## Reflection

### What Code0 helped me do faster

Code0 helped me understand the project structure, review authentication, trace the notes management workflow and identify possible code quality and security improvements.

### What I had to verify or correct myself

I independently reviewed the suggested findings, tested the application using different accounts and checked the frontend build. I also made the frontend build script and pinned notes navigation improvements manually.

### What I learned about the MERN application

I learned how React communicates with an Express backend, how JWT authentication protects API routes, how bcryptjs handles password hashing and how Mongoose connects application data with MongoDB.

I also understood the importance of checking user ownership when performing database operations and verifying AI-generated suggestions instead of accepting them without testing.

---

**Final Note:** Code0 was used as a development and review assistant. Its findings were independently checked, and the final implementation and testing decisions were made by the developer.