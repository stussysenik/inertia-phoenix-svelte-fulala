import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";

export default {
  preprocess: [vitePreprocess()],
  // Note: runes mode is NOT enabled globally because @inertiajs/svelte v2.x
  // still uses `export let` in its internal components. Individual app components
  // use runes by default in Svelte 5 without needing this flag.
};
