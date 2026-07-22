import {
  bayesPosterior,
  bisectionRoot,
  determinant2x2,
  dftMagnitude,
  logisticPopulation,
  newtonSqrt,
  seededPi,
  shortestPath,
} from "./math";
import type { Demo, ParameterState } from "./schema";

const parameter = (
  key: string,
  label: string,
  min: number,
  max: number,
  step: number,
  value: number,
) => ({ key, label, min, max, step, default: value });
const number = (value: number) => value.toFixed(4);
const interval = (state: ParameterState) => Math.pow(10, -state.precision);

export const demos: Demo[] = [
  {
    id: "bisection",
    title: "Bisection method",
    formula: "f(x)=x^2-2",
    explanation: "Halve a bracketed interval to approximate √2.",
    parameters: [
      parameter("left", "Left bound", 0, 1.4, 0.1, 0),
      parameter("right", "Right bound", 1.5, 4, 0.1, 2),
      parameter("precision", "Decimal precision", 1, 8, 1, 5),
    ],
    compute: (s) => {
      const r = bisectionRoot(s.left, s.right, interval(s));
      return {
        headline: `√2 ≈ ${number(r.root)}`,
        value: r.root,
        detail: `${r.iterations} interval halvings`,
        points: r.trace,
      };
    },
  },
  {
    id: "shortest-path",
    title: "Shortest path",
    formula: "d(v)=min(d(u)+w(u,v))",
    explanation: "Dijkstra relaxation on a deterministic teaching graph.",
    parameters: [
      parameter("nodes", "Nodes", 3, 12, 1, 8),
      parameter("start", "Start", 0, 2, 1, 0),
      parameter("end", "End", 3, 11, 1, 7),
    ],
    compute: (s) => {
      const end = Math.min(Math.round(s.end), Math.round(s.nodes) - 1);
      const r = shortestPath(Math.round(s.nodes), Math.round(s.start), end);
      return {
        headline: `distance = ${r.distance}`,
        value: r.distance,
        detail: `route: ${r.route.join(" → ")}`,
        points: r.trace,
      };
    },
  },
  {
    id: "bayes",
    title: "Bayesian update",
    formula: "P(H|E)=P(E|H)P(H)/P(E)",
    explanation: "Update belief after a positive test.",
    parameters: [
      parameter("prior", "Prior", 0.01, 0.99, 0.01, 0.1),
      parameter("sensitivity", "Sensitivity", 0.01, 1, 0.01, 0.9),
      parameter("falsePositive", "False-positive rate", 0.01, 0.99, 0.01, 0.1),
    ],
    compute: (s) => {
      const p = bayesPosterior(s.prior, s.sensitivity, s.falsePositive);
      return {
        headline: `posterior = ${(100 * p).toFixed(2)}%`,
        value: p,
        detail: "Probability of hypothesis after positive evidence",
        points: [
          { x: 0, y: s.prior },
          { x: 1, y: p },
        ],
      };
    },
  },
  {
    id: "fourier",
    title: "Fourier decomposition",
    formula: "X_k=Σx_ne^{-2πikn/N}",
    explanation:
      "A discrete Fourier transform exposes the frequencies in a sampled wave.",
    parameters: [
      parameter("frequency", "Signal frequency", 1, 6, 1, 2),
      parameter("amplitude", "Amplitude", 0.2, 2, 0.1, 1),
    ],
    compute: (s) => {
      const samples = Array.from(
        { length: 16 },
        (_, n) => s.amplitude * Math.sin((2 * Math.PI * s.frequency * n) / 16),
      );
      const points = dftMagnitude(samples);
      const peak = points.reduce((best, point) =>
        point.y > best.y ? point : best,
      );
      return {
        headline: `dominant bin = ${peak.x}`,
        value: peak.y,
        detail: `magnitude ${number(peak.y)}`,
        points,
      };
    },
  },
  {
    id: "logistic",
    title: "Logistic growth",
    formula: "P(t)=K/(1+((K-P₀)/P₀)e^{-rt})",
    explanation: "Model bounded growth toward a carrying capacity.",
    parameters: [
      parameter("initial", "Initial population", 1, 90, 1, 10),
      parameter("capacity", "Carrying capacity", 20, 200, 1, 100),
      parameter("rate", "Growth rate", 0.05, 2, 0.05, 0.4),
      parameter("time", "Time", 0, 20, 1, 8),
    ],
    compute: (s) => {
      const capacity = Math.max(s.capacity, s.initial + 1);
      const value = logisticPopulation(s.initial, capacity, s.rate, s.time);
      return {
        headline: `P(${s.time}) = ${number(value)}`,
        value,
        detail: `capacity ${capacity}`,
        points: Array.from({ length: 21 }, (_, t) => ({
          x: t,
          y: logisticPopulation(s.initial, capacity, s.rate, t),
        })),
      };
    },
  },
  {
    id: "determinant",
    title: "2×2 determinant",
    formula: "det(A)=ad-bc",
    explanation:
      "The determinant measures signed area scaling of a linear transformation.",
    parameters: [
      parameter("a", "a", -5, 5, 1, 2),
      parameter("b", "b", -5, 5, 1, 1),
      parameter("c", "c", -5, 5, 1, 1),
      parameter("d", "d", -5, 5, 1, 3),
    ],
    compute: (s) => {
      const value = determinant2x2(s.a, s.b, s.c, s.d);
      return {
        headline: `det(A) = ${value}`,
        value,
        detail:
          value === 0
            ? "Transformation is singular"
            : `area scale = ${Math.abs(value)}`,
        points: [
          { x: 0, y: 0 },
          { x: s.a, y: s.c },
          { x: s.a + s.b, y: s.c + s.d },
        ],
      };
    },
  },
  {
    id: "newton",
    title: "Newton square root",
    formula: "x_{n+1}=(x_n+S/x_n)/2",
    explanation: "Newton iteration converges quickly to a square root.",
    parameters: [
      parameter("value", "S", 1, 100, 1, 10),
      parameter("guess", "Initial guess", 0.1, 30, 0.1, 5),
      parameter("iterations", "Iterations", 1, 12, 1, 5),
    ],
    compute: (s) => {
      const r = newtonSqrt(s.value, s.guess, Math.round(s.iterations));
      return {
        headline: `√${s.value} ≈ ${number(r.root)}`,
        value: r.root,
        detail: `${r.trace.length} Newton updates`,
        points: r.trace,
      };
    },
  },
  {
    id: "monte-carlo-pi",
    title: "Monte Carlo π",
    formula: "π≈4·inside/N",
    explanation:
      "A seeded pseudo-random sample estimates the area of a quarter circle.",
    parameters: [
      parameter("samples", "Samples", 10, 5000, 10, 1000),
      parameter("seed", "Seed", 1, 999, 1, 42),
    ],
    compute: (s) => {
      const r = seededPi(Math.round(s.samples), Math.round(s.seed));
      return {
        headline: `π ≈ ${number(r.estimate)}`,
        value: r.estimate,
        detail: `${s.samples} deterministic samples`,
        points: r.trace,
      };
    },
  },
];

export const demoById = (id: string) => demos.find((demo) => demo.id === id);
