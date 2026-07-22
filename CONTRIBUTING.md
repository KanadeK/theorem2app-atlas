# Contributing

Use Node.js 20 or later and run `npm ci`. Before proposing a change, run `npm run lint`, `npm run typecheck`, `npm run test:coverage`, and `npm run build`.

Card calculations belong in `src/core` and must remain deterministic. Add mathematical correctness tests, a boundary test, and an error test for every new card. Keep external input parsing in `src/adapters`; the UI must not replace domain validation.

Use focused commits with your own GitHub identity. Do not add attribution trailers for people who did not author the change. By participating, you agree to follow the Code of Conduct.
