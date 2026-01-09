# Playwright Page Object Model (POM) Framework

A robust and scalable end-to-end testing framework built using **Playwright**, **TypeScript**, and the **Page Object Model (POM)** design pattern.

## 🚀 Key Features
- **TypeScript Core:** Type safety and better IDE support for faster development.
- **Page Object Model:** Organizes locators and actions into classes to reduce code duplication and improve maintainability.
- **Parallel Execution:** Fast test execution using Playwright's built-in parallelization.
- **Reporting:** Detailed HTML reports trace files on failure.
- **Multi-browser Support:** Easy configuration for Chromium, Firefox, and WebKit.

---

## 🛠 Prerequisites
Before you begin, ensure you have the following installed:
* [Node.js](https://nodejs.org/) (v16 or higher)
* [npm](https://www.npmjs.com/)

---

## 📦 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ruby-leo/playwright_pom_framework.git
   cd playwright_pom_framework
2. **Install dependencies:**
   ```bash
   npm install
3. **Install Playwright Browsers:**
   ```bash
   npx playwright install

---

## 📂 Running Tests

You can run the tests using the following commands:

Runs all tests in headless mode:

```bash
npx playwright test
```

Runs tests with the browser UI visible:

```bash
npx playwright test --headed
```

Runs tests only on Chromium:

```bash
npx playwright test --project=chromium
```

Opens the last generated HTML report:

```bash
npx playwright show-report
```

---

## 📊 Reporting

After tests complete, an HTML report is automatically generated in the playwright-report/ folder. To view it, run:
```bash
   npx playwright show-report
