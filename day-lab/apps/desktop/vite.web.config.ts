// Runs the console UI in a normal browser tab for fast styling work,
// and is the same entry the mobile (Capacitor) shell will reuse later.
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The Electron CSP stays in index.html; hosts like Capacitor or a web preview set their own.
const webHtml = (): Plugin => ({
  name: "daylab-web-html",
  transformIndexHtml(html) {
    return html
      .replace(", viewport-fit=cover", "")
      .replace(/<meta\s+http-equiv="Content-Security-Policy"[\s\S]*?\/>\s*/, "")
      .replace(
        "<title>Day Lab</title>",
        `<title>Day Lab</title>
    <meta name="claude:search" content="Interactive prototype of Day Lab, a skeuomorphic focus timer console. A putty plastic housing with two green phosphor CRT screens, a seven segment timer, a red bat lever power toggle, a chrome duration knob, indicator LEDs, a speaker grille and a glowing green arcade start button. Retro lab instrument look." />`,
      );
  },
});

export default defineConfig({
  root: resolve(__dirname, "src/renderer"),
  base: "./",
  plugins: [react(), tailwindcss(), webHtml()],
  build: { outDir: resolve(__dirname, "dist-web"), emptyOutDir: true },
});
