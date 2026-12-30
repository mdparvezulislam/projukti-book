import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const isCapacitor = mode === "capacitor";
  return {
    plugins: [react(), tailwindcss()],
    define: {
      __ENABLE_SERVICE_WORKER__: JSON.stringify(!isCapacitor),
      __BUILD_TARGET__: JSON.stringify(isCapacitor ? "capacitor" : "web-pwa"),
      __APP_BUILD_ID__: JSON.stringify(new Date().toISOString()),
    },
    build: {
      target: "es2022",
      outDir: "dist",
      sourcemap: false,
      chunkSizeWarningLimit: 1600,
    },
    server: {
      host: "127.0.0.1",
      port: 5173,
    },
  };
});
