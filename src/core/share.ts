import { demoById } from "./demos";
import { defaultState, validateState, type ParameterState } from "./schema";

export function serializeShare(id: string, state: ParameterState): string {
  const demo = demoById(id);
  if (!demo) throw new Error(`Unknown demo: ${id}`);
  return new URLSearchParams({
    demo: id,
    state: encodeURIComponent(JSON.stringify(validateState(demo, state))),
  }).toString();
}
export function parseShare(
  search: string,
): { id: string; state: ParameterState } | null {
  const params = new URLSearchParams(search);
  const id = params.get("demo");
  const encoded = params.get("state");
  if (!id || !encoded) return null;
  const demo = demoById(id);
  if (!demo) return null;
  try {
    return {
      id,
      state: validateState(
        demo,
        JSON.parse(decodeURIComponent(encoded)) as ParameterState,
      ),
    };
  } catch {
    return null;
  }
}
export function embedCode(
  id: string,
  state: ParameterState,
  baseUrl = "https://example.invalid/theorem2app-atlas/",
): string {
  const url = `${baseUrl}?${serializeShare(id, state)}`;
  return `<iframe title="Theorem2App Atlas: ${id}" src="${url}" width="640" height="460" loading="lazy"></iframe>`;
}
export const initialSharedState = (search: string) =>
  parseShare(search) ?? {
    id: "bisection",
    state: defaultState(demoById("bisection")!),
  };
