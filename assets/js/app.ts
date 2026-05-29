/**
 * Inertia.js boot file — the bridge between Phoenix controllers and Svelte 5 pages.
 *
 * Phoenix controllers call `render_inertia("PageName")`, and this file resolves
 * the corresponding Svelte component from `./pages/` and mounts it.
 */
import { createInertiaApp } from "@inertiajs/svelte";
import { mount } from "svelte";
import "../css/app.css";

const pages = import.meta.glob<{ default: any }>("./pages/**/*.svelte", {
  eager: true,
});

createInertiaApp({
  resolve: (name: string) => {
    const page = pages[`./pages/${name}.svelte`];
    if (!page) {
      throw new Error(
        `Page component "${name}" not found. Available: ${Object.keys(pages).join(", ")}`,
      );
    }
    return page;
  },
  setup({ el, App, props }) {
    mount(App, { target: el!, props });
  },
});
