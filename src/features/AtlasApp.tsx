import { useEffect, useMemo, useState } from "react";
import { demoById, demos } from "../core/demos";
import { defaultState, type ParameterState } from "../core/schema";
import { embedCode, initialSharedState, serializeShare } from "../core/share";
import { Formula } from "./Formula";
import { Plot } from "./Plot";

export function AtlasApp() {
  const shared = useMemo(() => initialSharedState(window.location.search), []);
  const [id, setId] = useState(shared.id);
  const [state, setState] = useState<ParameterState>(shared.state);
  const [copied, setCopied] = useState("");
  const demo = demoById(id) ?? demos[0];
  const computation = demo.compute(state);
  const query = serializeShare(id, state);
  const url = `${window.location.origin}${window.location.pathname}?${query}`;

  useEffect(() => {
    window.history.replaceState(null, "", `?${query}`);
  }, [query]);
  function selectDemo(nextId: string) {
    const next = demoById(nextId);
    if (next) {
      setId(nextId);
      setState(defaultState(next));
      setCopied("");
    }
  }
  async function copy(text: string, message: string) {
    await navigator.clipboard.writeText(text);
    setCopied(message);
  }
  return (
    <main>
      <header>
        <div>
          <p className="eyebrow">MATHEMATICS × INTERACTION</p>
          <h1>Theorem2App Atlas</h1>
          <p>
            Inspectable concept cards with real computation, shareable state,
            and an embeddable result.
          </p>
        </div>
        <a
          href="https://github.com/KanadeK/theorem2app-atlas"
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>
      </header>
      <section className="layout" aria-label="Interactive mathematics explorer">
        <nav aria-label="Choose a concept">
          <h2>Concepts</h2>
          {demos.map((item) => (
            <button
              className={item.id === id ? "selected" : ""}
              key={item.id}
              onClick={() => selectDemo(item.id)}
            >
              {item.title}
            </button>
          ))}
        </nav>
        <article>
          <p className="eyebrow">INTERACTIVE CARD</p>
          <h2>{demo.title}</h2>
          <Formula formula={demo.formula} />
          <p>{demo.explanation}</p>
          <div className="result" aria-live="polite">
            <strong>{computation.headline}</strong>
            <span>{computation.detail}</span>
          </div>
          <Plot
            points={computation.points}
            label={`${demo.title} visualization`}
          />
          <fieldset>
            <legend>Adjust parameters</legend>
            {demo.parameters.map((parameter) => (
              <label key={parameter.key}>
                {parameter.label}
                <output>{state[parameter.key]}</output>
                <input
                  aria-label={parameter.label}
                  type="range"
                  min={parameter.min}
                  max={parameter.max}
                  step={parameter.step}
                  value={state[parameter.key]}
                  onChange={(event) =>
                    setState({
                      ...state,
                      [parameter.key]: Number(event.target.value),
                    })
                  }
                />
              </label>
            ))}
          </fieldset>
          <div className="actions">
            <button onClick={() => copy(url, "Share URL copied")}>
              Copy share URL
            </button>
            <button
              onClick={() =>
                copy(
                  embedCode(
                    id,
                    state,
                    `${window.location.origin}${window.location.pathname}`,
                  ),
                  "Embed code copied",
                )
              }
            >
              Copy embed code
            </button>
            {copied && <span role="status">{copied}</span>}
          </div>
        </article>
      </section>
      <footer>
        Offline-first: no user input leaves your browser. Card definitions are
        validated with Zod and calculations run locally.
      </footer>
    </main>
  );
}
