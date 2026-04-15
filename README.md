# Sample PR Test Repo

This is a small TypeScript repo intended for testing the GitHub App reviewer workflow.

## What it includes

- a simple task service
- basic validation utilities
- a few places that are easy to change in follow-up PRs

## Run locally

```bash
pnpm install
pnpm build
pnpm start
```

## Suggested follow-up PRs

1. Add task filtering by status.
2. Add duplicate title validation.
3. Add unit tests for validation and service methods.
4. Improve error handling in the CLI output.