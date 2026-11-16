import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// On GitHub Pages the site path depends on the repo:
//   <user>.github.io   -> served at /
//   any other repo     -> served at /<repo>/
// Locally (and on Vercel) GITHUB_PAGES is unset, so base is /.
function pagesBase() {
  if (!process.env.GITHUB_PAGES) return "/";
  const repo = (process.env.GITHUB_REPOSITORY || "").split("/")[1] || "";
  return repo.endsWith(".github.io") ? "/" : `/${repo}/`;
}

export default defineConfig({
  plugins: [react()],
  base: pagesBase(),
});
