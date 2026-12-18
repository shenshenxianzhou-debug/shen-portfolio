import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { migrateLegacyHash } from "./router";
import "./fonts.css";
import "./index.css";
import App from "./App";

migrateLegacyHash();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
