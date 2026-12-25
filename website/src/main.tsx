import React from "react";
import ReactDOM, { type Root } from "react-dom/client";
import App from "./App";
import "./styles.css";

declare global {
  interface Window {
    __iconkitRoot?: Root;
  }
}

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Missing #root mount element.");

const root = window.__iconkitRoot ?? ReactDOM.createRoot(rootElement);
window.__iconkitRoot = root;

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
