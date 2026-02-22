# online-learning-wizard

A full-stack **Online Learning Wizard** with backend-driven online-learning-wizard flows. Users choose a role (teacher/student/admin/guest), confirm location and age when needed, and complete step-by-step forms. Flows, steps, and validation rules are defined on the backend; the frontend renders forms dynamically and validates before submit.

## Features

- **Backend-driven flows** — Flow and step definitions live in the backend; the frontend fetches step config and renders forms via a shared field schema (text, email, tel, date, select, file, textarea, number, checkbox).
- **Multiple flow types** — Teacher (US / non-US), Student (US adult/minor, non-US adult/minor), Admin institution, Guest trial, Returning user.
- **Conditional fields** — Fields can depend on other answers (e.g. show “Class code” only when “Course access” is “class-code”) using `showWhen`.
- **Validation (frontend + backend)** — Each step is validated with the same rules on the client (Zod) before submit and again on the server; per-field and submit-level errors are shown.
- **Resumable progress** — Flow state (current step, completed steps, submitted data) is persisted so users can continue later; flow definition changes are migrated when loading state.
- **Auth** — Login/register with JWT; online-learning-wizard is behind a protected route.
- **API docs** — OpenAPI spec and Swagger UI at `/api/docs` (backend).

## Tech Stack

| Layer        | Stack                                                                            |
| ------------ | -------------------------------------------------------------------------------- |
| **Frontend** | React 19, Vite, React Router, TanStack Query, Zustand, React Aria, Tailwind, Zod |
| **Backend**  | Node, Express, TypeScript, Zod, JWT, Swagger (OpenAPI)                           |
| **Storage**  | JSON files in `backend/data/` (users, flow sessions)                             |

## Project Structure

```
online-learning-wizard/
├── backend/
│   ├── src/
│   │   ├── config/          # Flow and step definitions, constants (countries, states, etc.)
│   │   ├── db/              # JSON file DB (users, flow_sessions)
│   │   ├── models/          # Step, flow, user, customer types
│   │   ├── routes/          # auth, flows, steps, submissions
│   │   ├── services/        # flowService, stepService, validationService, userService
│   │   └── storage/         # mockStore, sqliteStore (uses JSON DB)
│   └── data/                # Created at runtime: users.json, flow_sessions.json
├── frontend/
│   └── src/
│       ├── components/      # DynamicForm, FormField/*, auth, layout
│       ├── core/            # types, validation (stepValidation), hooks, api, contexts
│       ├── routes/          # App routes, online learning wizard flow views
│       └── store/
└── package.json             # Workspace root (concurrently for dev)
```

## Prerequisites

- **Node.js** >= 18

## Setup & Run

1. **Install dependencies (from repo root):**

   ```bash
   npm install
   ```

2. **Run backend and frontend together:**

   ```bash
   npm run dev
   ```

   - Backend: http://localhost:3001
   - Frontend: http://localhost:3000 (proxies `/api` to the backend)
   - API docs: http://localhost:3001/api/docs

3. **Run separately (optional):**

   ```bash
   npm run dev:backend   # backend only
   npm run dev:frontend  # frontend only
   ```

4. **Build for production:**

   ```bash
   npm run build        # builds both backend and frontend
   ```

   Then start the backend:

   ```bash
   cd backend && npm run start
   ```

   Serve the frontend build (e.g. static host or same server) from `frontend/dist`.

## Configuration

- **Backend port:** `PORT` (default `3001`).
- **Frontend:** Vite dev server port 3000; API proxy target is `http://localhost:3001`.
- **Data:** Backend writes to `backend/data/` (created automatically). No database setup required.

## Adding or Changing Flows

- **Flows** are registered in `backend/src/config/flows.ts`.
- **Step and field definitions** live in `backend/src/config/flows/*.ts` and `backend/src/config/steps/*.ts`.
- **Validation:** Use `required`, `pattern`, `validationMessage`, `minLength`, `maxLength` on fields; both backend (`validationService.ts`) and frontend (`core/validation/stepValidation.ts`) use the same rules so validation is consistent before and after submit.

## Scripts Reference

| Script                            | Description                                                  |
| --------------------------------- | ------------------------------------------------------------ |
| `npm run dev`                     | Run backend + frontend with concurrently                     |
| `npm run dev:backend`             | Run backend only (tsx watch)                                 |
| `npm run dev:frontend`            | Run frontend only (Vite)                                     |
| `npm run build`                   | Build backend and frontend                                   |
| `npm run build:backend`           | Compile backend TypeScript                                   |
| `npm run build:frontend`          | TypeScript + Vite build                                      |
| (frontend) `npm run generate:api` | Regenerate API client from OpenAPI (backend must be running) |
| (frontend) `npm run storybook`    | Run Storybook                                                |

## License

Private / research use as configured in the repo.
