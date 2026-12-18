# Internship & Job Application Tracker

A MERN full-stack application to record internship/job applications and track their progress.

## Features
- Add, view, edit and delete applications
- Track company, role, application date, status, job link and notes
- Search by company or role and filter by status
- Dashboard counts for total, applied, interview, offer and rejected
- Form validation and user-friendly API errors

## Tech stack
React (Vite), Node.js, Express, MongoDB, Mongoose

## Project structure
```
internship-job-tracker/
  client/       React frontend
  server/       Express API + MongoDB model
```

## Prerequisites
- Node.js LTS and npm
- MongoDB Community Server running locally OR a MongoDB Atlas connection string
- Git (optional)

## Run locally

### 1. Configure backend
Open a terminal in `server`:
```bash
npm install
```
Copy `.env.example` to `.env` and set your MongoDB connection string:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/internship_tracker
```
Start backend:
```bash
npm run dev
```
API health check: http://localhost:5000/api/health

### 2. Configure frontend
Open a second terminal in `client`:
```bash
npm install
npm run dev
```
Open the Vite URL shown in the terminal (usually http://localhost:5173).

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications` | List applications (optional `?search=` and `?status=`) |
| GET | `/api/applications/:id` | Get one application |
| POST | `/api/applications` | Create application |
| PUT | `/api/applications/:id` | Update application |
| DELETE | `/api/applications/:id` | Delete application |
| GET | `/api/stats` | Dashboard counts |
| GET | `/api/health` | API health check |

## Test checklist
1. Add an application with company and role.
2. Confirm it appears in the list and total count increases.
3. Edit its status to Interview and save.
4. Search by company or role.
5. Filter by a status.
6. Delete an application and confirm it disappears.
7. Try submitting the form without required company/role fields.
8. Stop MongoDB and observe the backend error response/log.

## Code0 AI development log
**Fill this section with your real Code0 usage. Do not claim tasks you did not perform.** Example template:
1. Task: Asked Code0 to explain the Mongoose application schema. Verification: checked each field/type and compared it with the form fields. Outcome: understood how database records are shaped.
2. Task: Asked Code0 to review API validation. Verification: tried valid and invalid POST requests in Postman/Thunder Client. Outcome: corrected validation behavior.
3. Task: Asked Code0 to explain React state and API loading. Verification: added, edited and deleted records from the UI. Outcome: confirmed the UI refreshes after API calls.
4. Task: Asked Code0 to suggest error handling improvements. Verification: tested missing fields and unavailable backend. Outcome: errors are displayed instead of crashing the app.
5. Task: Asked Code0 to help create a manual test checklist. Verification: ran every workflow above. Outcome: documented confirmed behavior.

## Known limitations
- No login or user-specific accounts; this is a local/demo tracker.
- No email reminders or resume uploads.
- For deployment, configure secure environment variables, CORS, authentication and database access rules.
