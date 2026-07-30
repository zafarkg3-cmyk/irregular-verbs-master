import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

// HashRouter is used instead of BrowserRouter so the game works when
// deployed as a static PWA build (e.g. on Replit's static hosting or any
// plain file host) without needing server-side route rewriting rules.
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
);
