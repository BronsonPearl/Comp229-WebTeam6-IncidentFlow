
# IncidentFlow – Testing and Quality Assurance Report

## 1. Project Information

- Course: COMP 229
- Project: IncidentFlow – Incident Management Platform
- Team: Web Team 6
- Team Member: Ryan Sunil
- Responsibility: Testing and Quality Assurance
- Branch: ryan/testing-and-qa

## 2. Testing Objectives

The testing objective was to confirm the functionality, dependability, security and usability before final submission.

The main areas of testing were authentication, role based access, incidient mangement, search functionality, and insident resolution.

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

For development and end to end testing, a different local MongoDB database was utalized. I used an isolated temporary MongoDB instance for API testing.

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

API testing helped verify authentication, user management and incident management for API testing.

| API Category | Passed |
|---|---:|
| Authentication | 4 |
| User Management | 4 |
| Incident Management | 13 |
| Total | 21 |

To safeguard existing development data, an isolated MongoDB Memory Server was utalized.

Result: 21 out of 21 tests passed.

### 4.4 End-to-End Testing

Cypress was utalized to use automated browser interactions to test entire application workflows.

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

Cypress studio was used for recording browser interactions for public incident search workflow

The recorded workflow included:

1. Opening the IncidentFlow homepage.
2. Navigating to Public Incidents.
3. Selecting the incident search field.
4. Searching for Wi-Fi incidents.

The record tests were improved by manualy adding assertions to confirm that the intended incident was visible and that just one result was returned.

The improved test was executed independently and passed.

## 6. AI-Assisted Testing

Natural language instructions were converted into automated test steps using Cypress's cy.prompt() function.

The AI prompt instructed Cypress to:

1. Click the Public Incidents navigation link.
2. Type "Wi-Fi" into the incident search field.
3. Verify that "Wi-Fi unavailable in Lab 4" is visible.
4. Verify that "1 result" is visible.

The AI-generated workflow executed successfully.

The generated JavaScipt code was saved in cypress/e2e/ai-prompt-search.cy.js. after being exported.

After that, a static test was run on its own to confirm that the created code functioned without the need for additional AI prompt.

Result: AI-generated test passed.

During testing, Cypress Studio AI assertion recommendations could be effectively utalized.The cy.prompt() feature was used as an alternative AI-assisted testing
method.

## 7. Regression Testing

After updating Cypress and adding the new automated test files, we carried out the regression testing.

The regression cycle included:

- 7 backend unit tests.
- 9 frontend component tests.
- 21 backend API tests.
- 7 Cypress end-to-end tests.

All 44 automated tests passed with zero failures.

The studio recorded test was enhanced with clear assertions and passed a second individual test run after the full regression run.

## 8. Issues Encountered and Resolutions

### Port 5000 Conflict

Since macOS system service was using port 5000, the backend first failed at start.

The frontend and backend were able to sucessfully communicate after the port conflict was fixed.

### Missing Cypress Support File

Cypress initally failed due to the expected support file was missing.

The Cypress configuration was updated with:

    supportFile: false

This resolved the configuration error.

### Cypress Version Compatibility

Cypress was upgraded to version 15.21.1 to support
AI-assisted testing functionality.

Following the upgrade, the automated tests that were already in place ran sucessfully.

### Cypress Environment Variable Warning

Cypress showed a non-blocking security and
deprecation warning related to Cypress.env().

Future improvements include moving critical enviornment variables to the suggested API.

### Cypress Studio AI Assertions

Recommendations for AI assertions were repeatedly turning disabled. Since the problem presistedl an AI assisted test was created and verified using cy.prompt().

## 9. Production Build Verification

The React frontend production build was executed using:

    npm --prefix client run build

The build completed successfully.

A non blocking warning found a module that was imported both statically and dynamically. For fututre opimization, I recommend reviewing the import structure.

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

Throughout the whole regression cycle, IncidentFlow passed all 44 automated tests.

Testing shows that the covered authentication, authorization, incident management and public search workflows performs as expected.

Cypress and AI generated tests increased automated test coverage. Supporting evidence of the application stability within the tested scope is provided by the sucessful production build and regressing results.

Futher improvements are advised to increase coverage, handle configuration warnings, and maximize speed and optimze performance.
