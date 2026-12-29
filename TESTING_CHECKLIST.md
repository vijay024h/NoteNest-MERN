# NoteNest Testing Checklist

Run these tests against your own local application and MongoDB database. Mark a test as passed only after observing the result. Record failures and fixes in the notes column.

**Test date:** `[YYYY-MM-DD]`
**Tester:** `[Your name]`
**Frontend URL:** `http://localhost:5173`
**Backend URL:** `http://localhost:5000`

## A. Authentication tests

| ID | Test | Expected result | Actual result |
|---|---|---|---|
| AUTH-01 | Sign up with a valid name, email and password | Account is created; user reaches notes dashboard | `[Pass/Fail + notes]` |
| AUTH-02 | Sign up with an empty field | API returns validation error; account is not created | `[Pass/Fail + notes]` |
| AUTH-03 | Sign up with invalid email | API returns validation error | `[Pass/Fail + notes]` |
| AUTH-04 | Sign up with password shorter than 6 characters | API rejects the request | `[Pass/Fail + notes]` |
| AUTH-05 | Sign up again with the same email | API returns conflict; duplicate account is not created | `[Pass/Fail + notes]` |
| AUTH-06 | Log in with correct credentials | Login succeeds and dashboard loads | `[Pass/Fail + notes]` |
| AUTH-07 | Log in with incorrect password | API returns 401; dashboard is not opened | `[Pass/Fail + notes]` |
| AUTH-08 | Inspect the stored user document in MongoDB | Password field contains a hash, not the original password | `[Pass/Fail + notes]` |
| AUTH-09 | Log out and press browser back/reload | Private notes are not accessible without a valid session | `[Pass/Fail + notes]` |

## B. Notes CRUD and ownership tests

| ID | Test | Expected result | Actual result |
|---|---|---|---|
| NOTE-01 | Create note with title and content | API returns 201; note appears in dashboard and MongoDB | `[Pass/Fail + notes]` |
| NOTE-02 | Create note without a title | API returns 400; note is not saved | `[Pass/Fail + notes]` |
| NOTE-03 | View notes after refreshing the page | Previously saved notes load again | `[Pass/Fail + notes]` |
| NOTE-04 | Edit a note title/content | Updated note is returned and shown in dashboard | `[Pass/Fail + notes]` |
| NOTE-05 | Pin a note and then unpin it | Pin state changes and pinned note is sorted above unpinned notes | `[Pass/Fail + notes]` |
| NOTE-06 | Delete a note | API confirms deletion; note disappears from dashboard and database | `[Pass/Fail + notes]` |
| NOTE-07 | Search for a word in a title or note body | Matching notes remain visible | `[Pass/Fail + notes]` |
| NOTE-08 | Create account A and account B; create a note as A; log in as B | B cannot see A's note | `[Pass/Fail + notes]` |
| NOTE-09 | As B, call update/delete/pin using A's note ID | API returns 404; A's note remains unchanged | `[Pass/Fail + notes]` |

## C. API and failure handling tests

| ID | Test | Expected result | Actual result |
|---|---|---|---|
| API-01 | Open `GET /api/health` | JSON health response is returned | `[Pass/Fail + notes]` |
| API-02 | Call `GET /api/notes` without Authorization header | API returns 401 | `[Pass/Fail + notes]` |
| API-03 | Call a protected endpoint with an invalid/expired token | API returns 401 | `[Pass/Fail + notes]` |
| API-04 | Request a note using a malformed ID | API returns 404; server does not crash | `[Pass/Fail + notes]` |
| API-05 | Stop backend and use the frontend | User sees a connection error rather than a blank/crashed UI | `[Pass/Fail + notes]` |
| API-06 | Stop or misconfigure MongoDB and start backend | Backend reports a connection problem and does not falsely report readiness | `[Pass/Fail + notes]` |

## D. Final build and submission checks

| ID | Check | Expected result | Actual result |
|---|---|---|---|
| FINAL-01 | Run `npm run build` from `client` | Vite completes production build without errors | `[Pass/Fail + notes]` |
| FINAL-02 | Run `node --check` on backend JS files or inspect server startup | No syntax error | `[Pass/Fail + notes]` |
| FINAL-03 | Review `.gitignore` and `git status` | `.env`, `node_modules` and build output are not committed | `[Pass/Fail + notes]` |
| FINAL-04 | Open GitHub repository in a signed-out/private browser window | Repository is public and files/README are visible | `[Pass/Fail + notes]` |
| FINAL-05 | Check README screenshots and links | Screenshot files and real repository/demo links work | `[Pass/Fail + notes]` |
| FINAL-06 | Complete Code0 activity log | At least 3 real activities include prompts, help received and independent verification | `[Pass/Fail + notes]` |

## Bug log

| Date | Bug or unexpected result | Root cause | Fix made | Retest result |
|---|---|---|---|---|
| `[Date]` | `[Describe]` | `[Cause]` | `[Fix]` | `[Pass/Fail]` |

## Known limitations to disclose

- JWT is stored in browser `localStorage` in this learning MVP.
- Password reset and email verification are not implemented.
- The app does not support collaboration or attachments.
- The app has not been security-audited for production use.
