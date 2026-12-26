import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// On GitHub Pages the app is served from /taskflow/, locally from /.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? "/taskflow/" : "/",
});
