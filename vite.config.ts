import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// "preview" mode builds a single-page bundle with hash routing and relative
// asset paths, used for click-through previews. Production builds are
// prerendered to static HTML per route (see scripts/prerender.ts).
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // BASE_PATH lets the site live in a sub-folder, e.g. GitHub Pages project sites at /electrician/.
  base: mode === 'preview' ? './' : process.env.BASE_PATH || '/',
  ssr: { noExternal: ['react-helmet-async'] },
  define: { __HASH_ROUTER__: JSON.stringify(mode === 'preview') },
}));
