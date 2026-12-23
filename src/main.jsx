import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import "./arcade.css";
import App from "./App.jsx";
import "./typography.css";

let basename = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
if (!basename) basename = "/";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
