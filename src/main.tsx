import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom"; // ✅ Correct for GitHub Pages
import App from "./App.tsx";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/geist";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);
