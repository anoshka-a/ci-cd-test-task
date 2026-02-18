# Playwright Test Project

A modern test automation project using Playwright with automated parallelization configured for 3 workers.

## Project Structure

```
.
├── tests/
│   ├── example.spec.ts      # Example E2E tests
│   ├── api.spec.ts          # API integration tests
├── playwright.config.ts      # Playwright configuration with workers: 3
├── tsconfig.json            # TypeScript configuration
├── package.json             # Project dependencies and scripts
├── yarn.lock                # Yarn dependency lock file
└── .gitignore              # Git ignore patterns
```

## Features

- **Parallel Execution**: Configured with 3 workers for automatic test parallelization
- **Multi-Browser Support**: Tests run on Chromium, Firefox, and WebKit
- **TypeScript Support**: Full TypeScript support for test files
- **HTML Reports**: Automatic HTML report generation after test runs
- **Trace Recording**: Traces captured on first retry for debugging

## Installation

```bash
yarn install
```

## Running Tests

### Run all tests
```bash
yarn test
```

### Run tests with UI mode
```bash
yarn test:ui
```

### Run tests in debug mode
```bash
yarn test:debug
```

### Run tests headed (with browser visible)
```bash
yarn test:headed
```

## Configuration

The `playwright.config.ts` file contains:
- **workers: 3** - Runs tests with 3 parallel workers
- **fullyParallel: true** - All tests in a file run in parallel
- **retries: 2** - In CI, retries failed tests up to 2 times
- **trace: on-first-retry** - Traces are recorded on first retry for debugging

## Test Files

### example.spec.ts
Contains 5 basic E2E test examples covering:
- Navigation
- Button interaction
- Content visibility
- Form handling
- Responsive design

### api.spec.ts
Contains 5 API integration test examples covering:
- Status code verification
- Response structure validation
- Error handling
- POST requests
- Authentication

## CI/CD Integration

Set `CI` environment variable for CI/CD pipelines:
```bash
CI=true yarn test
```

This enables:
- Longer timeouts for slower CI runners
- Additional test retries
- Disables reusing existing servers
