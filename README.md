# Query Devtools locale repro

Minimal reproduction for a TanStack Query Devtools locale bug.

## What it does

This app forces:

```js
navigator.language = "undefined"
navigator.languages = ["undefined"]
navigator.userLanguage = "undefined"
```

before mounting `ReactQueryDevtools`.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:4173/`.

## Expected result

The devtools should sanitize the invalid locale and fall back safely.

## Actual result

The app triggers a runtime `RangeError` in Firefox and Chromium.
