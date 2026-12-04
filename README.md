# BankQA Playwright Automation

Automation tests for the ParaBank demo banking site using Playwright and TypeScript.

## Covered scenarios
- Login: invalid credentials (data-driven)
- New customer registration
- Fund transfer between accounts

## Tech
Playwright, TypeScript, Page Object Model

## Prerequisites
Install these tools first:
- [Git](https://git-scm.com/downloads)
- [VS Code](https://code.visualstudio.com/download)
- [Node.js (LTS)](https://nodejs.org/)

## Get the project
```bash
git clone https://github.com/sangeethahv1172-netizen/bank-qa-playwright.git
cd bank-qa-playwright
```

## How to run
```bash
npm install
npx playwright install
npx playwright test --project=chromium
```

## View the report
```bash
npx playwright show-report
```
