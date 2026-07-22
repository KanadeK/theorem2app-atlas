import { cardSchema, type CardDefinition } from "../core/schema";
export function parseCards(raw: unknown): CardDefinition[] {
  return cardSchema.array().parse(raw);
}
