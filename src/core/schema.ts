import { z } from "zod";

export const parameterSchema = z.object({
  key: z.string().regex(/^[a-z][a-zA-Z0-9]*$/),
  label: z.string().min(1),
  min: z.number(),
  max: z.number(),
  step: z.number().positive(),
  default: z.number(),
});

export const cardSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  formula: z.string().min(1),
  explanation: z.string().min(1),
  parameters: z.array(parameterSchema).min(1),
});

export type Parameter = z.infer<typeof parameterSchema>;
export type CardDefinition = z.infer<typeof cardSchema>;
export type ParameterState = Record<string, number>;
export type Point = { x: number; y: number };
export type Computation = {
  headline: string;
  value: number;
  detail: string;
  points: Point[];
};
export type Demo = CardDefinition & {
  compute: (state: ParameterState) => Computation;
};

export function defaultState(card: CardDefinition): ParameterState {
  return Object.fromEntries(
    card.parameters.map((parameter) => [parameter.key, parameter.default]),
  );
}

export function validateState(
  card: CardDefinition,
  state: ParameterState,
): ParameterState {
  const output: ParameterState = {};
  for (const parameter of card.parameters) {
    const value = state[parameter.key];
    if (
      !Number.isFinite(value) ||
      value < parameter.min ||
      value > parameter.max
    ) {
      throw new RangeError(
        `${parameter.label} must be between ${parameter.min} and ${parameter.max}`,
      );
    }
    output[parameter.key] = value;
  }
  return output;
}
