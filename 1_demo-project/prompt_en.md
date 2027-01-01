# AI Context and Review

## Context to give AI

```text
Read app/server.mjs, cucumber.cjs, and the existing Feature and step-definition files before generating tests.

Requirements:
- Valid credentials learner@example.com / correct-horse at /en/login open /en/account, which shows “My Account”.
- An incorrect password shows the role=alert message “Email or password is incorrect” and does not navigate away from the sign-in page.

Project conventions:
- Reuse the existing Cucumber.js + Gherkin + Playwright + TypeScript project.
- Add English counterparts with an .en suffix; do not create a second project or duplicate shared setup.
- Use semantic locators and observable business assertions. Do not use fixed waits.
- Do not invent requirements.

Generate or update the English Feature and matching step definitions. List assumptions and questions for a person.
```

## Human review

- Each scenario maps to a stated requirement.
- Every Gherkin step matches its English step definition.
- The happy path checks both /en/account and the “My Account” heading.
- The negative path checks both the error and the absence of navigation.
- The app and browser lifecycle are managed by shared Cucumber hooks.
- No unsupported business assumptions or weakened assertions were introduced.
