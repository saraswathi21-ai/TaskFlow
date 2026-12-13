# TaskFlow – Manual Testing Report

## 1. Authentication Testing

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Valid user registration | User should register successfully. | User registered successfully. | Passed |
| Valid login | User should log in and reach the dashboard. | Login successful; dashboard opened. | Passed |
| Invalid login | Incorrect password should be rejected. | Incorrect password was rejected and an error message was displayed. | Passed |
| Protected dashboard access | Unauthenticated user should be redirected to login. | After logout, opening `/dashboard` redirected to the login page. | Passed |

## 2. Task Management Testing

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Create task | Task should be saved and displayed. | Pending – testing not completed yet. | Pending |
| View tasks | Logged-in user should see their tasks. | Pending – testing not completed yet. | Pending |
| Update task | Updated task details should be saved. | Pending – testing not completed yet. | Pending |
| Delete task | Selected task should be deleted. | Pending – testing not completed yet. | Pending |
| Search tasks | Matching tasks should be displayed. | Pending – testing not completed yet. | Pending |
| Filter by status | Tasks should be filtered by selected status. | Pending – testing not completed yet. | Pending |
| Filter by priority | Tasks should be filtered by selected priority. | Pending – testing not completed yet. | Pending |

## 3. Security and Validation Testing

| Test Case | Expected Result | Actual Result | Status |
|---|---|---|---|
| Empty task title | Backend should reject an empty title. | Pending – testing not completed yet. | Pending |
| User-specific task isolation | Each user should access only their own tasks. | Previously tested successfully with two separate accounts. | Passed |
| Invalid task ID | API should reject an invalid MongoDB ID. | Pending – testing not completed yet. | Pending |

## 4. Conclusion

Manual testing of TaskFlow is being performed to verify authentication, protected routes, task management, validation, and user-specific data access. Test results are recorded based on actual execution.