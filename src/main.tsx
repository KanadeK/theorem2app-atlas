import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "katex/dist/katex.min.css";
import "./styles.css";
import { AtlasApp } from "./features/AtlasApp";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AtlasApp />
  </StrictMode>,
);
