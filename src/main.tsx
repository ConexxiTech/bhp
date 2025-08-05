import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import RouterMapping from "./router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterMapping />
  </StrictMode>
);
