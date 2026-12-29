# Code0 / CodeZero Development Activity Log

Use this document while developing NoteNest. The assignment asks for 3–5 specific activities where Code0 was used. Complete at least three entries with truthful details from your own Code0 sessions. Four activities are provided below.

Do not copy an AI-generated claim into this log unless you actually performed the task. Keep the actual prompt or a faithful summary, note what Code0 suggested, and write what you independently checked.

## Activity 1 — Understand the existing codebase

- **Date:** `[YYYY-MM-DD]`
- **Code0 mode/provider:** `[Record the mode and connected agent/provider.]`
- **Prompt used:**
  > Explain this NoteNest repository. Trace signup, login, JWT verification and how the notes API uses the authenticated user ID. List the important files and explain the request flow. Do not edit any files.
- **Code0 assistance:** `[What it explained, files it identified, diagrams/plans it gave.]`
- **Independent verification:** `[Files you opened and how you confirmed the explanation.]`
- **Outcome:** `[What you understood or corrected.]`
- **Evidence:** `[Optional screenshot filename or session reference.]`

## Activity 2 — Authentication and input validation review

- **Date:** `[YYYY-MM-DD]`
- **Code0 mode/provider:** `[Record the mode and connected agent/provider.]`
- **Prompt used:**
  > Review signup and login for validation gaps, duplicate-email handling, password storage and JWT behavior. First explain the risks and propose a small plan. Do not change files until I approve the plan.
- **Code0 assistance:** `[Actual findings and suggestions.]`
- **Changes accepted:** `[List files changed, or write “No changes needed”.]`
- **Independent verification:** `[Test valid signup, duplicate email, missing fields, incorrect password, and confirm only a password hash is stored.]`
- **Outcome:** `[Pass/fail and any remaining issue.]`
- **Evidence:** `[Optional screenshot filename or session reference.]`

## Activity 3 — Notes CRUD and user data isolation

- **Date:** `[YYYY-MM-DD]`
- **Code0 mode/provider:** `[Record the mode and connected agent/provider.]`
- **Prompt used:**
  > Trace the create, list, update, pin and delete note endpoints. Check whether every database operation is restricted to the authenticated user's ID. Identify any cross-user access risk and propose a minimal fix.
- **Code0 assistance:** `[Actual analysis or implementation suggestions.]`
- **Changes accepted:** `[List files changed, or write “No changes needed”.]`
- **Independent verification:** `[Create accounts A and B. Create a note as A. Sign in as B and verify B cannot read, edit, pin or delete A's note.]`
- **Outcome:** `[Actual results.]`
- **Evidence:** `[Optional screenshot filename or session reference.]`

## Activity 4 — Debugging, testing and README review

- **Date:** `[YYYY-MM-DD]`
- **Code0 mode/provider:** `[Record the mode and connected agent/provider.]`
- **Prompt used:**
  > Review the project for likely runtime errors and missing error handling. Suggest test cases for API validation, missing/expired JWT, invalid note ID, database failure and frontend network failure. Review the README commands for consistency. Do not claim a test passed unless it was run.
- **Code0 assistance:** `[Actual bugs/findings, suggested tests or documentation improvements.]`
- **Changes accepted:** `[List fixes and files changed.]`
- **Independent verification:** `[Commands run, API requests made, test observations and build result.]`
- **Outcome:** `[Actual result and known remaining limitations.]`
- **Evidence:** `[Optional screenshot filename or session reference.]`

## Reflection

- **What Code0 helped me do faster:** `[Your own reflection.]`
- **What I had to verify or correct myself:** `[Your own reflection.]`
- **What I learned about the MERN application:** `[Your own reflection.]`
