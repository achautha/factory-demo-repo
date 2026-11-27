# factory-demo-repo

A small invoice CLI. It is the target repo for the AWS software factory prototype: the factory's coding agent makes changes here and opens pull requests.

```
npm install
npm test
npm start -- invoice.json
```

## Tasks to try with `@factory`

These are gaps left on purpose:

- Add retry logic with exponential backoff to `BillingClient` for 429 and 5xx responses.
- Add a `--verbose` flag to the CLI that prints each line item.
- Support EUR in `formatCurrency` (format as `€1.234,56`).
- Add input validation for invoice JSON (negative quantities, missing fields).
- Add a `--json` flag that prints totals as JSON.
