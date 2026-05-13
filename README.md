# Playwright Testing Project

This is a Playwright testing project for the AI Agent MCP application.

## Installation

```bash
npm install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### Run tests in headed mode (visible browser)
```bash
npm run test:headed
```

### Debug tests
```bash
npm run test:debug
```

### Run tests for specific browser
```bash
npm run test:chrome    # Chromium
npm run test:firefox   # Firefox
npm run test:webkit    # WebKit
```

### Generate tests with Codegen
```bash
npm run codegen
```

### View test report
```bash
npm run report
```

## Project Structure

```
├── tests/                 # Test files
│   └── example.spec.ts   # Example test file
├── src/                  # Source files (if needed)
├── playwright.config.ts  # Playwright configuration
├── tsconfig.json        # TypeScript configuration
├── package.json         # Project dependencies
└── README.md           # This file
```

## Configuration

The `playwright.config.ts` file contains:
- Test directory configuration
- Browser configurations (Chromium, Firefox, WebKit)
- Mobile device testing (Pixel 5, iPhone 12)
- Screenshot and video capture settings
- HTML report generation

## Writing Tests

Example test structure:

```typescript
import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page.locator('h1')).toBeVisible();
});
```

## CI/CD Integration

The configuration supports CI/CD pipelines with:
- Automatic retry on failure (2 retries in CI)
- Screenshot capture on failure
- Video recording on failure
- HTML report generation

## Documentation

- [Playwright Official Docs](https://playwright.dev)
- [Playwright API Reference](https://playwright.dev/docs/api/class-page)
- [Best Practices](https://playwright.dev/docs/best-practices)
