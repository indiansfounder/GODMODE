// Runs the console UI in a normal browser tab for fast styling work,
// and is the same entry the mobile (Capacitor) shell will reuse later.
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  root: resolve(__dirname, "src/renderer"),
  plugins: [react(), tailwindcss()],
  build: { outDir: resolve(__dirname, "dist-web"), emptyOutDir: true },
});
