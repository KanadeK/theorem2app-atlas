# Public repository sample scan

Scan date: 2026-07-22. Account checked with `gh auth status` and `gh api user`: `KanadeK` (id `121669563`). Exact GitHub repository searches for `"Theorem2App Atlas"` and `theorem2app-atlas` returned no public results. The title and slug are therefore retained.

The following is a sample of the most relevant neighboring public repositories from GitHub repository searches for `d3` and `mathematics`. Star counts and update dates are a snapshot, not an enduring ranking.

| Repository                                                                    |   Stars | Updated (UTC) | Main function                                          | Overlap with Atlas                                                                             |
| ----------------------------------------------------------------------------- | ------: | ------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| [d3/d3](https://github.com/d3/d3)                                             | 113,255 | 2026-07-21    | General SVG, Canvas, and HTML visualization primitives | Rendering foundation only; no teaching-card schema or mathematical kernels                     |
| [ManimCommunity/manim](https://github.com/ManimCommunity/manim)               |  39,639 | 2026-07-22    | Programmatic mathematical animation framework          | Mathematical presentation, but rendered animation rather than browser-state cards              |
| [TheAlgorithms/JavaScript](https://github.com/TheAlgorithms/JavaScript)       |  34,199 | 2026-07-21    | Educational algorithm implementations                  | Algorithm coverage without interactive sharing or a visualization card runtime                 |
| [recharts/recharts](https://github.com/recharts/recharts)                     |  27,400 | 2026-07-21    | React and D3 chart components                          | Generic charts, not mathematical concept computation                                           |
| [TheAlgorithms/C](https://github.com/TheAlgorithms/C)                         |  22,267 | 2026-07-21    | Educational C algorithms                               | Algorithm collection only                                                                      |
| [airbnb/visx](https://github.com/airbnb/visx)                                 |  20,969 | 2026-07-21    | Visualization components                               | Generic visual components only                                                                 |
| [plotly/plotly.py](https://github.com/plotly/plotly.py)                       |  18,684 | 2026-07-22    | Python interactive graphing                            | General plotting, not a lightweight embeddable math-card schema                                |
| [williamfiset/algorithms](https://github.com/williamfiset/algorithms)         |  18,686 | 2026-07-21    | Data structures and algorithms                         | Educational implementation material without an in-browser exploration model                    |
| [mml-book/mml-book.github.io](https://github.com/mml-book/mml-book.github.io) |  15,793 | 2026-07-22    | Companion site for a mathematics book                  | Teaching content, not reusable stateful widgets                                                |
| [vega/vega](https://github.com/vega/vega)                                     |  11,934 | 2026-07-21    | Visualization grammar                                  | Declarative visualization, but no concept-card schema or per-card mathematical assertion suite |

## Decision

No active exact-name or exact-slug conflict was found. No sampled project overlaps the MVP by approximately 70% or more. Atlas differentiates by combining a validated portable card contract, deterministic browser-local calculations, share-state restoration, iframe generation, and mathematical tests for every built-in card. It does not copy an adjacent project's interface, data, or implementation.
