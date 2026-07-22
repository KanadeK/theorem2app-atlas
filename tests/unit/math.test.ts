import { describe, expect, it } from "vitest";
import {
  bayesPosterior,
  bisectionRoot,
  determinant2x2,
  dftMagnitude,
  logisticPopulation,
  newtonSqrt,
  seededPi,
  shortestPath,
} from "../../src/core/math";
import { demoById, demos } from "../../src/core/demos";
import { defaultState } from "../../src/core/schema";

describe("mathematical kernels", () => {
  it("finds √2 with bisection", () =>
    expect(bisectionRoot(0, 2, 1e-7).root).toBeCloseTo(Math.SQRT2, 6));
  it("records a shrinking bisection trace", () =>
    expect(bisectionRoot(0, 2, 0.1).trace.length).toBeGreaterThan(1));
  it("rejects an interval that does not bracket √2", () =>
    expect(() => bisectionRoot(2, 3, 0.1)).toThrow(RangeError));
  it("finds the deterministic shortest route", () =>
    expect(shortestPath(8, 0, 7)).toMatchObject({
      distance: 7,
      route: [0, 1, 3, 5, 7],
    }));
  it("produces nondecreasing settled distances", () => {
    const trace = shortestPath(8, 0, 7).trace.map((point) => point.y);
    expect(trace).toEqual([...trace].sort((a, b) => a - b));
  });
  it("rejects an invalid shortest path request", () =>
    expect(() => shortestPath(2, 0, 0)).toThrow(RangeError));
  it("updates Bayes posterior correctly", () =>
    expect(bayesPosterior(0.1, 0.9, 0.1)).toBeCloseTo(0.5));
  it("makes certainty stay certain with true-positive evidence", () =>
    expect(bayesPosterior(1, 1, 0.1)).toBe(1));
  it("rejects out-of-range probabilities", () =>
    expect(() => bayesPosterior(-0.1, 0.9, 0.1)).toThrow(RangeError));
  it("finds the frequency peak in a sampled sine", () => {
    const values = Array.from({ length: 16 }, (_, n) =>
      Math.sin((2 * Math.PI * 3 * n) / 16),
    );
    const peak = dftMagnitude(values).reduce((a, b) => (a.y > b.y ? a : b));
    expect([peak.x, 16 - peak.x]).toContain(3);
  });
  it("scales Fourier magnitude with amplitude", () =>
    expect(dftMagnitude([1, -1, 1, -1])[2].y).toBeCloseTo(1));
  it("rejects a single DFT sample", () =>
    expect(() => dftMagnitude([1])).toThrow(RangeError));
  it("approaches capacity in logistic growth", () =>
    expect(logisticPopulation(10, 100, 0.5, 20)).toBeGreaterThan(99));
  it("starts logistic growth at its initial value", () =>
    expect(logisticPopulation(10, 100, 0.5, 0)).toBe(10));
  it("rejects an invalid logistic model", () =>
    expect(() => logisticPopulation(10, 10, 1, 1)).toThrow(RangeError));
  it("computes the identity determinant", () =>
    expect(determinant2x2(1, 0, 0, 1)).toBe(1));
  it("computes a singular determinant", () =>
    expect(determinant2x2(2, 4, 1, 2)).toBe(0));
  it("changes determinant sign when rows swap", () =>
    expect(determinant2x2(2, 3, 4, 5)).toBe(-determinant2x2(4, 5, 2, 3)));
  it("converges to a square root with Newton iteration", () =>
    expect(newtonSqrt(10, 5, 6).root).toBeCloseTo(Math.sqrt(10), 8));
  it("improves a Newton estimate", () => {
    const trace = newtonSqrt(10, 5, 4).trace;
    expect(Math.abs(trace[3].y - Math.sqrt(10))).toBeLessThan(
      Math.abs(trace[0].y - Math.sqrt(10)),
    );
  });
  it("rejects zero Newton value", () =>
    expect(() => newtonSqrt(0, 1, 1)).toThrow(RangeError));
  it("makes seeded π reproducible", () =>
    expect(seededPi(1000, 42)).toEqual(seededPi(1000, 42)));
  it("estimates π within a deterministic tolerance", () =>
    expect(seededPi(5000, 42).estimate).toBeCloseTo(Math.PI, 1));
  it("rejects zero Monte Carlo samples", () =>
    expect(() => seededPi(0, 1)).toThrow(RangeError));
});

describe("eight executable cards", () => {
  it("has eight unique cards", () =>
    expect(new Set(demos.map((demo) => demo.id)).size).toBe(8));
  it.each(demos.map((demo) => [demo.id, demo] as const))(
    "%s runs with defaults",
    (_id, demo) =>
      expect(demo.compute(defaultState(demo)).points.length).toBeGreaterThan(0),
  );
  it("finds a known card", () =>
    expect(demoById("bayes")?.title).toBe("Bayesian update"));
});
