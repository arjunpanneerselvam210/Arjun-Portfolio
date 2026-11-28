"use strict";
import { defineConfig, loadEnv } from "vite";
import solved from "./api/solved.js";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, ".", "VITE_");
  const site = VITE_SITE_URL ? new URL("/", VITE_SITE_URL).href : void 0;
  return {
    plugins: [
      {
        name: "public-profile-counts",
        configureServer(server) { server.middlewares.use("/api/solved", solved); },
        configurePreviewServer(server) { server.middlewares.use("/api/solved", solved); }
      },
      react(),
      tailwind(),
      {
        name: "portfolio-seo",
        transformIndexHtml() {
          if (!site) return [];
          return [
            { tag: "link", attrs: { rel: "canonical", href: site }, injectTo: "head" },
            { tag: "meta", attrs: { property: "og:url", content: site }, injectTo: "head" },
            { tag: "meta", attrs: { property: "og:image", content: new URL("images/social.png", site).href }, injectTo: "head" }
          ];
        },
        generateBundle() {
          if (!site) return;
          const escaped = site.replaceAll("&", "&amp;");
          this.emitFile({ type: "asset", fileName: "sitemap.xml", source: '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + escaped + "</loc></url></urlset>" });
          this.emitFile({ type: "asset", fileName: "robots.txt", source: "User-agent: *\nAllow: /\nSitemap: " + new URL("sitemap.xml", site).href + "\n" });
        }
      }
    ]
  };
});
