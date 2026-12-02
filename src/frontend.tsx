import "./styles/global.css";
import { StrictMode } from "react";
import { createRoot, type Root } from "react-dom/client";
import App from "./App";

// Reuse the root across hot reloads: https://bun.com/docs/bundler/hot-reloading#import-meta-hot-data
type HotData = { root?: Root };
((import.meta.hot.data as HotData).root ??= createRoot(
  document.getElementById("root")!,
)).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
