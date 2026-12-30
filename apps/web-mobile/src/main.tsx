import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App";

declare const __ENABLE_SERVICE_WORKER__: boolean;

// CRITICAL RULE: Service Worker runs ONLY in Web/PWA builds, NEVER inside Capacitor native shell.
if (
  typeof window !== "undefined" &&
  "serviceWorker" in navigator &&
  __ENABLE_SERVICE_WORKER__ &&
  import.meta.env.PROD
) {
  let reloadedForSw = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloadedForSw) return;
    reloadedForSw = true;
    window.location.reload();
  });

  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js?v=3", { updateViaCache: "none" })
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {
        // Ignore registration error in restricted preview contexts.
      });
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
