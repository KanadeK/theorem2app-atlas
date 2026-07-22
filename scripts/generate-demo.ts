import { writeFile } from "node:fs/promises";
import { demos } from "../src/core/demos";
import { defaultState } from "../src/core/schema";
const output = demos.map((demo) => ({
  id: demo.id,
  state: defaultState(demo),
  result: demo.compute(defaultState(demo)),
}));
await writeFile(
  new URL("../examples/demo-output.json", import.meta.url),
  `${JSON.stringify(output, null, 2)}\n`,
);
console.log(
  `Generated ${output.length} deterministic concept-card results in examples/demo-output.json`,
);
