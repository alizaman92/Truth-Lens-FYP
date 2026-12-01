import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./vercel.css";

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
window.addEventListener("load", () => {
  window.setTimeout(() => document.getElementById("boot-loader")?.classList.add("done"), 450);
  window.setTimeout(() => document.getElementById("boot-loader")?.remove(), 900);
}, { once: true });
