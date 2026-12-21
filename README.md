# Theorem2App Atlas

[![CI](https://github.com/KanadeK/theorem2app-atlas/actions/workflows/ci.yml/badge.svg)](https://github.com/KanadeK/theorem2app-atlas/actions/workflows/ci.yml) [![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](LICENSE) [![Release](https://img.shields.io/github/v/release/KanadeK/theorem2app-atlas)](https://github.com/KanadeK/theorem2app-atlas/releases)

**Theorem2App Atlas turns mathematical and algorithmic ideas into interactive, embeddable, testable concept cards.** It is useful when a formula should be explored rather than merely displayed.

![Theorem2App Atlas running locally](docs/atlas-demo.png)

- Eight original, browser-local demonstrations with validated slider inputs.
- Pure mathematical kernels that can be tested without a UI or network.
- Share URLs and iframe snippets restore the exact card state.

## Quick start

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. The released MVP is **v0.1.0**.

## A real input and output

The default Bayes card uses `prior=0.1`, `sensitivity=0.9`, and `falsePositive=0.1` and computes a posterior of `0.5` (50%). Changing any slider recomputes the result locally, redraws the plot, and replaces the URL query state.

## Cards

| Card                  | Calculation                                  |
| --------------------- | -------------------------------------------- |
| Bisection method      | Bracketed approximation of √2                |
| Shortest path         | Dijkstra relaxation on a deterministic graph |
| Bayesian update       | Posterior after positive evidence            |
| Fourier decomposition | DFT magnitude spectrum                       |
| Logistic growth       | Bounded population model                     |
| 2×2 determinant       | Signed area scale                            |
| Newton square root    | Iterative root approximation                 |
| Monte Carlo π         | Seeded quarter-circle estimate               |

## Use, share, and embed

Use a card's sliders, then select **Copy share URL**. Opening that URL restores the selected card and all parameter values. **Copy embed code** creates a normal iframe pointing at the same state. The host site needs to serve this application; no remote computation service is contacted.

## Architecture

`src/core` contains schemas, deterministic math kernels, and share encoding. `src/adapters` parses external card definitions. `src/features` is the React/D3/KaTeX interface. Details are in [Architecture](docs/ARCHITECTURE.md).

## Sample data

[`examples/cards.json`](examples/cards.json) is a committed, offline schema sample. Run `npm run demo` to regenerate [`examples/demo-output.json`](examples/demo-output.json) from the current kernels.

## Quality commands

```bash
npm run lint
npm run typecheck
npm run test:coverage
npm run test:e2e
npm run build
npm run package
```

Equivalent task entrypoints are `make verify`, `make demo`, `make package`, and `make release-check`. On Windows without GNU Make, run the corresponding `npm run` commands above.

## Privacy and security

All computations, visualizations, and URL-state parsing happen in the browser. Atlas has no analytics, account system, API client, database, or network adapter. Do not place private values in a share URL because URLs can be retained by browser history and host logs. See [Privacy and security](docs/PRIVACY_AND_SECURITY.md) and [security reporting](SECURITY.md).

## Non-goals

Atlas is not a computer algebra system, an assessment platform, or a replacement for mathematical proof. Its deterministic teaching graphs and generated signals are intentionally small and inspectable.

## Project differentiation

An open-repository sample scan found no active same-name, highly isomorphic project. General visualization libraries, mathematical animation tools, and algorithm collections overlap at the edges; Atlas combines a portable card schema, local computation, stateful sharing, embedding, and per-card mathematical tests. See [the scan](docs/COMPETITOR_SCAN.md).

## Roadmap

- More schema-driven renderers and authoring validation.
- Hosted Pages demo after a reviewed deployment.
- Additional translated card explanations.

## Contributing and conduct

Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before opening a change. The project is MIT licensed; see [LICENSE](LICENSE).

中文说明见 [README.zh-CN.md](README.zh-CN.md).
