import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const isDev = command === "serve";

  return {
    plugins: [svelte()],

    // In dev, Vite serves assets from its own dev server.
    // In production, assets are built to priv/static/assets.
    build: {
      manifest: "manifest.json",
      outDir: resolve(__dirname, "../priv/static/assets"),
      emptyOutDir: true,
      rollupOptions: {
        input: {
          app: resolve(__dirname, "js/app.ts"),
        },
        output: {
          entryFileNames: "js/[name].js",
          chunkFileNames: "js/chunks/[name]-[hash].js",
          assetFileNames: "css/[name][extname]",
        },
      },
    },

    // Dev server settings — Phoenix proxies to this in development
    server: {
      origin: "http://localhost:5173",
      port: 5173,
      strictPort: true,
    },

    resolve: {
      alias: {
        $lib: resolve(__dirname, "js/lib"),
        $pages: resolve(__dirname, "js/pages"),
        $layouts: resolve(__dirname, "js/layouts"),
        $css: resolve(__dirname, "css"),
      },
    },
  };
});
