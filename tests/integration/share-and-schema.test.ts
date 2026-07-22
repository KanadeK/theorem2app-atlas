import { describe, expect, it } from "vitest";
import { parseCards } from "../../src/adapters/cards";
import { demoById } from "../../src/core/demos";
import { defaultState } from "../../src/core/schema";
import { embedCode, parseShare, serializeShare } from "../../src/core/share";

describe("schema adapter and share adapter", () => {
  const bisection = demoById("bisection")!;
  it("validates an independently supplied card definition", () =>
    expect(parseCards([{ ...bisection, compute: undefined }])[0].id).toBe(
      "bisection",
    ));
  it("rejects malformed card data", () =>
    expect(() => parseCards([{ id: "bad id" }])).toThrow());
  it("round-trips share state through a URL query", () => {
    const state = { ...defaultState(bisection), right: 3 };
    expect(parseShare(serializeShare("bisection", state))).toEqual({
      id: "bisection",
      state,
    });
  });
  it("rejects an unknown share card", () =>
    expect(parseShare("demo=unknown&state=%257B%257D")).toBeNull());
  it("rejects a share value outside schema bounds", () =>
    expect(
      parseShare("demo=bisection&state=%257B%2522left%2522%253A99%257D"),
    ).toBeNull());
  it("generates a real iframe using the supplied base URL", () =>
    expect(
      embedCode("bisection", defaultState(bisection), "https://atlas.test/"),
    ).toContain("https://atlas.test/?demo=bisection"));
  it("does not emit secret-looking values in generated embeds", () =>
    expect(embedCode("bisection", defaultState(bisection))).not.toMatch(
      /token|password|secret/i,
    ));
});
