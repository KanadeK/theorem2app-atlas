import type { Point } from "./schema";

export function bisectionRoot(
  left: number,
  right: number,
  tolerance: number,
): { root: number; iterations: number; trace: Point[] } {
  if (!(left < right) || tolerance <= 0)
    throw new RangeError("Expected left < right and a positive tolerance");
  let a = left;
  let b = right;
  if (a * a - 2 > 0 || b * b - 2 < 0)
    throw new RangeError("Interval must bracket √2");
  const trace: Point[] = [];
  let iterations = 0;
  while (b - a > tolerance && iterations < 100) {
    const middle = (a + b) / 2;
    trace.push({ x: iterations, y: middle });
    if (middle * middle < 2) a = middle;
    else b = middle;
    iterations += 1;
  }
  return { root: (a + b) / 2, iterations, trace };
}

export function shortestPath(
  size: number,
  start: number,
  end: number,
): { distance: number; route: number[]; trace: Point[] } {
  if (
    !Number.isInteger(size) ||
    size < 2 ||
    start < 0 ||
    end >= size ||
    start === end
  )
    throw new RangeError("Invalid graph request");
  const distance = Array<number>(size).fill(Infinity);
  const previous = Array<number>(size).fill(-1);
  const visited = new Set<number>();
  distance[start] = 0;
  const trace: Point[] = [];
  for (let turn = 0; turn < size; turn += 1) {
    let node = -1;
    for (let candidate = 0; candidate < size; candidate += 1)
      if (
        !visited.has(candidate) &&
        (node === -1 || distance[candidate] < distance[node])
      )
        node = candidate;
    if (node === -1 || distance[node] === Infinity) break;
    visited.add(node);
    trace.push({ x: turn, y: distance[node] });
    for (const [neighbor, cost] of [
      [node - 1, 1],
      [node + 1, 1],
      [node + 2, 2],
    ] as const) {
      if (
        neighbor >= 0 &&
        neighbor < size &&
        distance[node] + cost < distance[neighbor]
      ) {
        distance[neighbor] = distance[node] + cost;
        previous[neighbor] = node;
      }
    }
  }
  if (!Number.isFinite(distance[end])) throw new RangeError("No path exists");
  const route: number[] = [];
  for (let node = end; node !== -1; node = previous[node]) route.unshift(node);
  return { distance: distance[end], route, trace };
}

export function bayesPosterior(
  prior: number,
  sensitivity: number,
  falsePositive: number,
): number {
  if (
    [prior, sensitivity, falsePositive].some((value) => value < 0 || value > 1)
  )
    throw new RangeError("Probabilities must be in [0, 1]");
  const denominator = sensitivity * prior + falsePositive * (1 - prior);
  if (denominator === 0) throw new RangeError("Evidence has zero probability");
  return (sensitivity * prior) / denominator;
}

export function dftMagnitude(samples: number[]): Point[] {
  if (samples.length < 2)
    throw new RangeError("At least two samples are required");
  return samples.map((_, k) => {
    let real = 0;
    let imaginary = 0;
    samples.forEach((sample, n) => {
      const angle = (-2 * Math.PI * k * n) / samples.length;
      real += sample * Math.cos(angle);
      imaginary += sample * Math.sin(angle);
    });
    return { x: k, y: Math.hypot(real, imaginary) / samples.length };
  });
}

export function logisticPopulation(
  initial: number,
  carryingCapacity: number,
  rate: number,
  time: number,
): number {
  if (initial <= 0 || carryingCapacity <= initial || rate <= 0 || time < 0)
    throw new RangeError(
      "Expected 0 < initial < capacity, positive rate, and non-negative time",
    );
  return (
    carryingCapacity /
    (1 + ((carryingCapacity - initial) / initial) * Math.exp(-rate * time))
  );
}

export function determinant2x2(
  a: number,
  b: number,
  c: number,
  d: number,
): number {
  return a * d - b * c;
}

export function newtonSqrt(
  value: number,
  guess: number,
  iterations: number,
): { root: number; trace: Point[] } {
  if (
    value <= 0 ||
    guess <= 0 ||
    !Number.isInteger(iterations) ||
    iterations < 1
  )
    throw new RangeError("Expected positive value, guess, and iterations");
  let current = guess;
  const trace: Point[] = [];
  for (let index = 0; index < iterations; index += 1) {
    current = (current + value / current) / 2;
    trace.push({ x: index + 1, y: current });
  }
  return { root: current, trace };
}

export function seededPi(
  samples: number,
  seed: number,
): { estimate: number; trace: Point[] } {
  if (!Number.isInteger(samples) || samples < 1)
    throw new RangeError("samples must be a positive integer");
  let state = seed >>> 0;
  let inside = 0;
  const trace: Point[] = [];
  const random = () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
  for (let index = 1; index <= samples; index += 1) {
    const x = random();
    const y = random();
    if (x * x + y * y <= 1) inside += 1;
    if (index === samples || index % Math.ceil(samples / 24) === 0)
      trace.push({ x: index, y: (4 * inside) / index });
  }
  return { estimate: (4 * inside) / samples, trace };
}
