# TaskFlow -- CodeZero Activity Documentation

## Purpose

This document records how CodeZero was used to inspect and review the
TaskFlow MERN application during development. The activities below are
based on the prompts and outputs captured from the CodeZero
conversation.

**Important:** These activities were repository analysis and review
tasks. The captured prompts explicitly asked CodeZero not to modify
files. The testing activity produced a proposed test plan; it does not
prove that every listed test was executed.

## Activity 1 -- Application Architecture Analysis

**Objective:** Understand the existing TaskFlow repository and explain
its end-to-end architecture.

**Prompt focus:** - Frontend folder structure and component
responsibilities. - Backend folder structure and responsibilities. -
MongoDB User and Task models and their relationship. - JWT
authentication and bcrypt password hashing. - Task CRUD API workflow. -
Axios communication between React and Express. - User-specific task
isolation.

**Outcome recorded:** CodeZero inspected the repository and described
the React/Vite frontend, Express backend, Mongoose models,
authentication flow, task endpoints, Axios request interceptor, and user
ownership checks. It identified that the backend is located under
`client/server/`.

**Code changes:** None requested; analysis only.

## Activity 2 -- Backend Security and Validation Review

**Objective:** Review backend security controls and request validation.

**Files in scope:** `server.js`, `middleware/authMiddleware.js`,
`controllers/authController.js`, `controllers/taskController.js`,
`routes/authRoutes.js`, `routes/taskRoutes.js`, `models/User.js`, and
`models/Task.js`.

**Review focus:** - Password hashing and comparison. - JWT generation,
expiry and verification. - Protection of authenticated routes. -
User-specific task access. - Request validation and error handling. -
Helmet and API rate limiting.

**Outcome recorded:** The review identified implemented controls
including bcrypt password hashing, JWT-protected task routes, route
validation, user-scoped task queries, Helmet, rate limiting and a global
error handler. It also highlighted possible improvements such as a
stronger password policy, JWT secret/startup checks, clearer handling of
database errors in authentication middleware, and improved token-expiry
handling.

**Code changes:** None requested; review only. Findings should be
checked against the current source code before implementation.

## Activity 3 -- Authentication Flow Review

**Objective:** Trace registration, login and access to the protected
dashboard.

**Review focus:** - Registration and login in `authController.js`. -
bcrypt password hashing and comparison. - JWT creation and
verification. - `protect` middleware and `req.user`. - Frontend
`AuthContext.jsx`. - Axios token interceptor in `api.js`. - Protected
route in `App.jsx`.

**Outcome recorded:** CodeZero explained the
registration-to-login-to-dashboard flow: the backend validates
credentials, hashes passwords during registration, issues a JWT, and the
frontend stores the authentication state. Axios attaches the Bearer
token to requests; backend middleware verifies it and loads the
authenticated user. The review also identified localStorage token
storage and missing automatic logout/redirect handling for expired
tokens as improvement areas.

**Code changes:** None requested; review only.

## Activity 4 -- Frontend and Backend Integration Review

**Objective:** Check whether the React frontend and Express API work
together consistently.

**Files in scope:** `src/services/api.js`,
`src/context/AuthContext.jsx`, `src/pages/Login.jsx`,
`src/pages/Register.jsx`, `src/pages/Dashboard.jsx`, `server.js`,
`routes/taskRoutes.js`, and `controllers/taskController.js`.

**Review focus:** - Axios base URL and JWT header. - Create, retrieve,
update and delete task requests. - Search, status and priority
filters. - Dashboard statistics. - Loading and error handling. -
Matching frontend endpoints and backend routes.

**Outcome recorded:** The review described the Axios request flow and
reported that the frontend task operations correspond to the backend
task routes. It explained the user-scoped task queries, search and
filters, and MongoDB aggregation used for dashboard statistics.
Suggested improvements included handling expired tokens, showing more
specific validation errors, and considering safer token storage for a
production deployment.

**Code changes:** None requested; review only.

## Activity 5 -- Testing and Error-Handling Test Plan

**Objective:** Prepare practical manual test scenarios for the
application.

**Scenarios requested:** 1. Registration with valid and invalid inputs.
2. Login with correct and incorrect credentials. 3. Access to protected
APIs without a JWT. 4. Task creation with valid and invalid data. 5.
User-specific task retrieval. 6. Task update and deletion. 7. Search and
filtering. 8. Invalid MongoDB task IDs. 9. MongoDB connection failures.
10. Frontend API errors and loading states.

**Outcome recorded:** CodeZero prepared a test plan with test names,
preconditions, execution steps, expected results, and blank
actual-result fields for manual testing.

**Execution status:** The plan is not evidence that all scenarios were
executed. Actual results must be recorded only for tests personally
performed. The manual checks reported during this project included
registration, valid and invalid login, redirecting to login after
logout, creating and viewing a task, updating and deleting a task, and
search/status/priority filtering. User isolation had also been tested
earlier with separate accounts. Empty-title API validation and invalid
MongoDB ID testing were not confirmed as completed.

**Code changes:** None requested; test planning only.

## Summary

CodeZero was used for five documented activities: architecture analysis,
backend security and validation review, authentication review,
frontend/backend integration review, and test-plan preparation. The
outputs were used as learning and review support. The application code
was not modified by these review prompts. Findings and recommendations
should be validated against the current implementation, and only
genuinely executed tests should be marked as passed in the separate
manual testing report.
