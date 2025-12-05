# QA Automation Project - Screenplay Pattern with Cucumber BDD

This project implements automated tests for the booking flow on https://demo.testim.io/ using the Screenplay Pattern with Playwright, TypeScript, and Cucumber BDD.

## 📋 Project Structure

```
ret/
├── features/
│   ├── agenda_viaje.feature          # Gherkin feature file with test scenarios
│   └── step_definitions/
│       └── agenda_viaje.steps.ts     # Step definitions with Before/After hooks
├── src/
│   ├── screenplay/
│   │   ├── Actor.ts                  # Actor class with abilities
│   │   ├── Task.ts                   # Task interface
│   │   ├── Question.ts               # Question interface
│   │   ├── abilities/
│   │   │   └── BrowseTheWeb.ts       # Browser interaction ability
│   │   └── questions/
│   │       └── DestinationBookedMessage.ts  # Confirmation message question
│   ├── tasks/
│   │   ├── SearchTrip.ts             # Trip search task
│   │   └── BookFlight.ts             # Flight booking task
│   └── ui/
│       └── BookingPage.ts            # Page object with selectors
├── cucumber.js                        # Cucumber configuration
├── tsconfig.json                      # TypeScript configuration
└── package.json                       # Dependencies and scripts
```

## 🚀 Installation

```bash
npm install
```

This will install all required dependencies:
- `@cucumber/cucumber` - BDD test framework
- `playwright` & `@playwright/test` - Browser automation
- `typescript` & `ts-node` - TypeScript support
- `@types/node` - Node.js type definitions
- `rimraf` - Cross-platform file cleanup

## 📝 Test Scenarios

### Scenario 1: Successful Booking
Tests the complete booking flow from search to confirmation with valid data.

### Scenario 2: Invalid Phone Number
Tests validation for invalid phone number format (e.g., "abc123").

## 🎯 Running Tests

### Sequential Execution (Default)
```bash
npm test
```
or
```bash
npm run test:ts
```

### Parallel Execution (2 workers)
```bash
npm run test:parallel
```

### Generate HTML Report
```bash
npm run test:html
```
Report will be generated at: `reports/cucumber-report.html`

### Build TypeScript
```bash
npm run build
```

### Clean Reports and Build
```bash
npm run clean
```

## 🔧 Configuration

### Cucumber Configuration (`cucumber.js`)

The project includes three execution profiles:

1. **default** - Sequential execution with progress bar and HTML/JSON/JUnit reports
2. **parallel** - Parallel execution with 2 workers
3. **ci** - CI/CD optimized with retry logic and report publishing

### TypeScript Configuration (`tsconfig.json`)

- Target: ES2020
- Module: CommonJS
- Strict mode enabled
- ts-node support for running TypeScript directly

## 📖 Screenplay Pattern Implementation

### Actor
The `Actor` class represents a user performing actions:
```typescript
actor = new Actor('Usuario');
actor.can(BrowseTheWeb.using(page));
```

### Abilities
- `BrowseTheWeb` - Provides browser interaction capabilities

### Tasks
- `SearchTrip` - Handles trip search with origin, destination, dates, and passengers
- `BookFlight` - Handles destination selection and passenger form completion

### Questions
- `DestinationBookedMessage` - Verifies booking confirmation message
- `DestinationBookedMessageText` - Retrieves confirmation message text

## 🧪 Step Definitions

### Before Hook
- Launches Chromium browser
- Creates browser context with 1920x1080 viewport
- Initializes Actor with BrowseTheWeb ability

### After Hook
- Closes browser after each scenario

### Step Implementations
All Gherkin steps are connected to Screenplay Tasks:
- `Given` - Navigate to booking page
- `When` - Execute search and booking tasks
- `Then` - Verify confirmation or error messages

## 📊 Reports

Test execution generates multiple report formats:
- **HTML Report**: `reports/cucumber-report.html` (human-readable)
- **JSON Report**: `reports/cucumber-report.json` (CI/CD integration)
- **JUnit XML**: `reports/cucumber-report.xml` (test result tracking)

## 🐛 Debugging

To run tests in headed mode (visible browser):
1. Open `features/step_definitions/agenda_viaje.steps.ts`
2. Change `headless: true` to `headless: false` in the Before hook

## 📌 Notes

### Phone Validation Error
The invalid phone scenario looks for common error selectors:
- `.error-message`
- `.validation-error`
- `[role="alert"]`
- `.invalid-feedback`

If the actual selector differs, update the `errorSelectors` array in the step definition.

### Timeouts
- Default Cucumber step timeout: 30 seconds
- Page load timeout: Uses `networkidle` wait
- Element visibility timeout: 10 seconds

## 🔄 CI/CD Integration

Use the `ci` profile for continuous integration:
```bash
npx cucumber-js --profile ci
```

Features:
- Automatic retry of failed scenarios (1 retry)
- Publishes results to Cucumber Reports
- Generates all report formats
- Parallel execution with 2 workers

## 📚 Additional Resources

- [Cucumber.js Documentation](https://cucumber.io/docs/cucumber/)
- [Playwright Documentation](https://playwright.dev/)
- [Screenplay Pattern](https://serenity-js.org/handbook/design/screenplay-pattern/)
