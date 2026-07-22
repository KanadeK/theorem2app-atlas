import katex from "katex";
export function Formula({ formula }: { formula: string }) {
  return (
    <p
      className="formula"
      dangerouslySetInnerHTML={{
        __html: katex.renderToString(formula, { throwOnError: false }),
      }}
    />
  );
}
