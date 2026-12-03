
# IncidentFlow – Testing and Quality Assurance Report

## 1. Project Information

- Course: COMP 229 – Web Application Development
- Project: IncidentFlow – Incident Management Platform
- Team: Web Team 6
- Team Member: Ryan Sunil
- Responsibility: Testing and Quality Assurance
- Branch: ryan/testing-and-qa

## 2. Testing Objectives

The objective of testing was to verify the functionality,
reliability, security, and usability of the IncidentFlow
application before final submission.

Testing focused on authentication, role-based access,
incident management, input validation, search functionality,
and incident resolution workflows.

## 3. Testing Environment

- Operating System: macOS
- Development Environment: Visual Studio Code
- Frontend: React and Vite
- Backend: Node.js and Express
- Database: MongoDB
- Unit Testing: Node.js Test Runner
- Component Testing: Vitest
- API Testing: Supertest and MongoDB Memory Server
- End-to-End Testing: Cypress 15.21.1
- AI-Assisted Testing: Cypress cy.prompt()
- Performance Testing: Google Lighthouse

A separate local MongoDB database was used for development
and end-to-end testing. API tests used an isolated temporary
MongoDB instance.

## 4. Automated Testing Results

| Testing Category | Total | Passed | Failed |
|---|---:|---:|---:|
| Backend Unit Testing | 7 | 7 | 0 |
| Frontend Component Testing | 9 | 9 | 0 |
| Backend API Testing | 21 | 21 | 0 |
| Cypress E2E Testing | 7 | 7 | 0 |
| **Total** | **44** | **44** | **0** |

Overall pass rate: 100%.

### 4.1 Backend Unit Testing

The seven backend unit tests verified:

- Incident ownership permissions.
- Restrictions on unauthorized users.
- Technician assignment permissions.
- Administrator permissions.
- Protection of private incident information.
- Input validation rules.
- Search, filtering, and summary functionality.

Result: 7 out of 7 tests passed.

### 4.2 Frontend Component Testing

The nine frontend component tests verified:

- Sign-in form validation.
- Incident form validation.
- Valid incident form submission.
- Navigation for authenticated and unauthenticated users.
- Role-based navigation.
- Incident status badges.
- Incident priority badges.
- Search and filtering utilities.

Result: 9 out of 9 tests passed.

### 4.3 Backend API Testing

The API tests verified authentication, user management,
and incident management functionality.

| API Category | Passed |
|---|---:|
| Authentication | 4 |
| User Management | 4 |
| Incident Management | 13 |
| Total | 21 |

An isolated MongoDB Memory Server instance was used
to protect existing development data.

Result: 21 out of 21 tests passed.

### 4.4 End-to-End Testing

Cypress was used to verify complete application workflows
through automated browser interactions.

| Test File | Passed | Failed |
|---|---:|---:|
| admin-technician.cy.js | 4 | 0 |
| report-incident.cy.js | 1 | 0 |
| public-incidents-ai.cy.js | 1 | 0 |
| ai-prompt-search.cy.js | 1 | 0 |
| Total | 7 | 0 |

The tested workflows included:

- Reporting an incident.
- Editing and deleting an incident.
- Assigning an incident to a technician.
- Updating and resolving incidents.
- Receiving resolution notifications.
- Closing resolved incidents.
- Searching public incidents.

Result: All four Cypress specifications passed.

## 5. Cypress Studio Testing

Cypress Studio was used to record browser interactions
for the public incident search workflow.

The recorded workflow included:

1. Opening the IncidentFlow homepage.
2. Navigating to Public Incidents.
3. Selecting the incident search field.
4. Searching for Wi-Fi incidents.

The recorded test was improved by manually adding
assertions to verify that the expected incident was
visible and that only one result was returned.

The improved test was executed separately and passed.

## 6. AI-Assisted Testing

Cypress cy.prompt() was used to generate automated
test steps from natural-language instructions.

The AI prompt instructed Cypress to:

1. Click the Public Incidents navigation link.
2. Type "Wi-Fi" into the incident search field.
3. Verify that "Wi-Fi unavailable in Lab 4" is visible.
4. Verify that "1 result" is visible.

The AI-generated workflow executed successfully.

The generated JavaScript code was exported and saved
in cypress/e2e/ai-prompt-search.cy.js.

The static test was then executed independently to
verify that the generated code worked without requiring
another AI prompt execution.

Result: AI-generated test passed.

Cypress Studio AI assertion recommendations could not
be used successfully during testing. The cy.prompt()
feature was used as an alternative AI-assisted testing
method.

## 7. Regression Testing

Regression testing was performed after upgrading Cypress
and introducing the new automated test files.

The regression cycle included:

- 7 backend unit tests.
- 9 frontend component tests.
- 21 backend API tests.
- 7 Cypress end-to-end tests.

All 44 automated tests passed with zero failures.

Following the full regression run, the Studio-recorded
test was improved with explicit assertions and passed
an additional individual test run.

## 8. Issues Encountered and Resolutions

### Port 5000 Conflict

The backend initially failed to start because port 5000
was occupied by a macOS system service.

The port conflict was resolved, allowing the backend
and frontend to communicate successfully.

### Missing Cypress Support File

Cypress initially failed because the expected support
file was missing.

The Cypress configuration was updated with:

    supportFile: false

This resolved the configuration error.

### Cypress Version Compatibility

Cypress was upgraded to version 15.21.1 to support
AI-assisted testing functionality.

Existing automated tests were executed successfully
after the upgrade.

### Cypress Environment Variable Warning

Cypress displayed a non-blocking security and
deprecation warning related to Cypress.env().

Migrating sensitive environment variables to the
recommended API is suggested as a future improvement.

### Cypress Studio AI Assertions

AI assertion recommendations repeatedly became disabled.
The issue remained unresolved, so cy.prompt() was used
to generate and verify an AI-assisted test instead.

## 9. Production Build Verification

The React frontend production build was executed using:

    npm --prefix client run build

The build completed successfully.

A non-blocking warning identified a module that was
both statically and dynamically imported. Reviewing
the import structure is recommended for future
optimization.

## 10. Individual Contributions

- Executed backend unit and API tests.
- Executed frontend component tests.
- Configured the local testing environment.
- Resolved the Cypress support file configuration issue.
- Executed existing end-to-end test workflows.
- Created a Cypress Studio recorded test.
- Added explicit search result assertions.
- Generated an AI-assisted test using cy.prompt().
- Exported and verified AI-generated JavaScript code.
- Upgraded Cypress and its dependencies.
- Performed full regression testing.
- Verified the frontend production build.
- Conducted desktop and mobile Lighthouse audits.
- Collected screenshots and test execution recordings.

## 11. Testing Evidence

Supporting evidence includes:

- Unit and component test screenshots.
- Backend API test results.
- Cypress end-to-end test results.
- Cypress execution recordings.
- AI prompt execution screenshots.
- AI-generated JavaScript test code.
- Static test execution results.
- Production build results.
- Full regression testing results.
- Lighthouse desktop and mobile audit results.

## 12. Recommendations

- Expand automated coverage for additional filter options.
- Add more negative and edge-case test scenarios.
- Improve test data independence.
- Migrate deprecated Cypress environment variable usage.
- Continue reviewing application performance.
- Integrate automated regression tests into the CI/CD
  workflow where appropriate.

## 13. Conclusion

IncidentFlow successfully passed all 44 automated tests
during the full regression testing cycle.

Testing demonstrated that the covered authentication,
authorization, incident management, and public search
workflows operated as expected.

The additional Cypress Studio and AI-generated tests
expanded automated test coverage. The successful
production build and regression results provide
supporting evidence of application stability within
the tested scope.

Further improvements are recommended to expand coverage,
address configuration warnings, and optimize performance.
