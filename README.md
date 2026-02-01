# DemoQA Playwright Assignment

This repository contains Playwright tests (JavaScript) for the UI and API parts of the assignment.

Setup

1. Install dependencies:

```bash
npm install
npx playwright install
```

2. Fill in credentials after you manually create a user on https://demoqa.com/
- Edit `test-data.json` and set `username` and `password` to the new user's values.

Running tests

- Run all tests:

```bash
npm test
```

- Run only UI test:

```bash
npm run test:ui
```

- Run only API test:

```bash
npm run test:api
```

Outputs

- `output/book_info.txt` — Title, Author, Publisher extracted by the UI test.
- `output/api_created_user.json`, `output/api_updated_user.json` — API test artifacts.
- `screenshots/book_details.png` — Screenshot from UI flow.

Notes

- The UI test expects a manually created user. Provide credentials in `test-data.json`.
- Reqres.in does not always persist created users; the API test tolerates that and still validates create/update responses.
