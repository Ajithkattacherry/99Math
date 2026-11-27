import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Serve the built app from a relative base so it works at a GitHub Pages subpath.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
