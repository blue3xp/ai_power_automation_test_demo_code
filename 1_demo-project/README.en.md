# AI Testing Closed-Loop Demo (English)

This is the English counterpart inside the same demo project. It reuses the original app, npm dependencies, Cucumber configuration, and Playwright hooks. The app serves the English UI at `/en/login` and `/en/account`; English Feature and step-definition files use the `.en` suffix.

## Run

From the shared `demo-project` directory:

```bash
npm ci
npx playwright install chromium
npm run test:en
```

To run both Chinese and English scenarios, use `npm test`. To run only Chinese scenarios, use `npm run test:zh`. The full suite reports 4 scenarios; either language-only command reports 2. The Cucumber global hooks start and stop the shared app; each scenario gets its own Playwright browser and page.

The English demo credentials are `learner@example.com` / `correct-horse`. This is a teaching example, not a production authentication system.
