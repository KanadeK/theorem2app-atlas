# Architecture

```text
examples/cards.json ──> adapters/cards.ts ──> Zod card schema
                                            │
React controls ──> ParameterState ──> core/demos.ts ──> core/math.ts
                                            │                 │
Share URL <──── core/share.ts <─────────────┘                 └──> Plot (D3)
```

`core/schema.ts` defines the serializable card contract and validates parameter ranges. `core/math.ts` contains deterministic calculations with no browser or network dependency. `core/demos.ts` binds a schema card to a calculation. `core/share.ts` serializes validated state into URL parameters and produces iframe markup. `adapters/cards.ts` validates independently supplied JSON cards.

The React layer selects a card, updates numeric state from native range inputs, invokes its calculation, and renders the returned points with D3 scales. KaTeX renders the formula text. No feature module performs the mathematical calculations itself.

This separation makes the same core usable in a future CLI, static renderer, or authoring tool without importing React.
