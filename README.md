# ParaBank Test Automation

Automated UI and API test suite for [ParaBank](https://parabank.parasoft.com/parabank/index.htm), Parasoft's demo banking application. Built as a QA automation portfolio project covering registration, login, fund transfers, and account/transaction validation across both the web UI and REST API layers.

![Playwright Tests](https://github.com/<your-username>/parabank-automation/actions/workflows/playwright.yml/badge.svg)
![API Tests](https://github.com/<your-username>/parabank-automation/actions/workflows/api-tests.yml/badge.svg)

## Tech Stack

| Layer | Tools |
|---|---|
| UI Automation | Playwright + TypeScript |
| API Automation | Python, pytest, requests |
| CI/CD | GitHub Actions |
| Design Pattern | Page Object Model (POM) |

## Project Structure

```
parabank-automation/
├── .github/workflows/
│   ├── playwright.yml       # Runs UI test suite on push/PR
│   └── api-tests.yml        # Runs API test suite on push/PR
├── ui-tests/
│   ├── pages/                # Page Object classes (locators + actions)
│   │   ├── RegisterPage.ts
│   │   └── LoginPage.ts
│   ├── tests/                 # Test specs (scenarios + assertions)
│   │   ├── registration.spec.ts
│   │   └── login.spec.ts
│   └── playwright.config.ts
├── api-tests/
│   ├── conftest.py           # Shared pytest fixtures (session, base_url)
│   ├── test_accounts.py
│   ├── test_transactions.py
│   ├── test_loans.py
│   └── requirements.txt
├── NOTES.md                   # Manual exploration notes from test planning
├── tsconfig.json
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+

### Install dependencies

**UI tests:**
```bash
npm install
npx playwright install --with-deps
```

**API tests:**
```bash
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r api-tests/requirements.txt
```

## Running the Tests

**UI suite (all browsers):**
```bash
npx playwright test
```

**UI suite (headed, single browser, for debugging):**
```bash
npx playwright test --headed --project=chromium
```

**View the HTML report after a run:**
```bash
npx playwright show-report
```

**API suite:**
```bash
pytest api-tests/ --html=api-tests/report.html --self-contained-html
```

## Test Coverage

### UI Tests
- **Registration** — successful signup, missing required field, password/confirm-password mismatch
- **Login** — valid credentials, invalid password
- *(in progress: fund transfer, bill pay, transaction search)*

### API Tests
- **Accounts** — retrieve account details, validate response schema
- *(in progress: transactions, loan requests)*

Each feature area follows the same coverage approach: one happy-path case, one validation/negative case, and — where relevant — one case targeting a specific business rule (e.g. password confirmation logic) rather than exhaustive field-by-field permutations.

## Findings

Notes from manual exploration (Phase 1) and automated testing worth flagging for anyone reviewing this project:

- **No server-side authorization checks observed** on several account/transaction endpoints — account and transaction data for other customers can be retrieved by changing the ID in the request, without any ownership validation. Documented here as an observation from testing a public demo app, not exploited beyond confirming the response.
- *(add further findings here as testing continues — e.g. fund transfer balance validation behavior, error message consistency across forms)*

## CI/CD

Both suites run automatically on every push and pull request to `main` via GitHub Actions. Test reports are uploaded as workflow artifacts and can be downloaded from the **Actions** tab on GitHub.

## Notes

This project targets ParaBank's public demo instance, which is reset periodically by Parasoft — test data (registered users, account IDs) is generated dynamically per run rather than hardcoded, to avoid dependency on data that may not persist between runs.
