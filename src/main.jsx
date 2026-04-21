import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import F1Algorithm from "../f1-algorithm.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <F1Algorithm />
  </StrictMode>
);
