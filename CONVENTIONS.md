# Coding conventions

- TypeScript strict mode. No `any`.
- Money is always integer cents. Never use floating-point dollars.
- Every new function gets a test in the matching `*.test.ts` file.
- Inject dependencies such as `fetch` through the constructor so tests can mock them.
- Run `npm test` and `npm run typecheck` before committing. Both must pass.
