# AI-Driven Test Automation Demo

A small, runnable demo of an AI-assisted UI test automation workflow using Cucumber.js, Gherkin, Playwright, and TypeScript. It includes a local sign-in application and English and Chinese scenarios for successful and unsuccessful sign-in.

## Requirements

- Node.js 20 or later
- npm
- Chromium installed through Playwright

## Get started

From the `1_demo-project` directory, install dependencies and the Chromium browser, then run the full suite:

```bash
cd 1_demo-project
npm ci
npx playwright install chromium
npm test
```

Run only one language's scenarios:

```bash
npm run test:en
npm run test:zh
```

To start the demo application without running the tests:

```bash
npm run app
```

Open the English sign-in page at <http://127.0.0.1:4173/en/login> or the Chinese page at <http://127.0.0.1:4173/login>.

## Demo credentials

- Email: `learner@example.com`
- Password: `correct-horse`

These credentials are for this local teaching demo only.

## Project structure

```text
1_demo-project/
├── app/server.mjs                         # Local demo application
├── features/                              # Gherkin scenarios
│   ├── login.en.feature
│   ├── login.feature
│   ├── step-definitions/                  # Playwright-backed Cucumber steps
│   └── support/                           # World and browser lifecycle hooks
├── cucumber.cjs                           # Cucumber configuration
├── package.json
└── README.en.md                           # English demo-specific notes
```

## AI-assisted workflow

1. Provide the requirement, application behavior, and project conventions as context.
2. Ask AI to draft Gherkin scenarios and step definitions.
3. Review business coverage, selectors, assertions, and implementation choices.
4. Run the scenarios with Cucumber and Playwright.
5. Use failure evidence to guide revisions, then review the changes again.

AI can help draft test assets, while the tester remains responsible for validating business expectations and test quality.

## Scope

This is an educational example, not a production authentication system. It does not implement production security controls, persistent user data, or real account management.
