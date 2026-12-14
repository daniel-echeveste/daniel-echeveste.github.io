import react from "@vitejs/plugin-react";
import basicSsl from "@vitejs/plugin-basic-ssl";
import restart from "vite-plugin-restart";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  root: "src/",
  publicDir: "../public/",
  // User site (username.github.io) is served from the domain root.
  base: "/",
  plugins: [
    // Restart server on static/public file change
    restart({ restart: ["../public/**"] }),
    react(),
    // HTTPS in dev
    basicSsl(),
    tailwindcss(),
  ],
  server: {
    host: true, // Open to local network and display URL
    open: !("SANDBOX_URL" in process.env || "CODESANDBOX_HOST" in process.env),
  },
  build: {
    outDir: "../build",
    emptyOutDir: true,
    sourcemap: false,
    target: "esnext",
    // The 3D chunk (three.js) is large but lazy-loaded only when opened.
    chunkSizeWarningLimit: 1000,
  },
});
