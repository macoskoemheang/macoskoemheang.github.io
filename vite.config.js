import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves the site from /<repo>/; everywhere else (local dev, Vercel) uses /.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES ? "/myself/" : "/",
});
