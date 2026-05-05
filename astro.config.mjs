import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TailwindCSS v4 is loaded via postcss.config.mjs (PostCSS plugin approach).
// This bypasses a known version-conflict between @tailwindcss/vite and the
// rolldown version bundled with Astro 6 / Vite 8. Update to @tailwindcss/vite
// once upstream resolves the BindingViteResolvePluginConfig tsconfigPaths issue.
export default defineConfig({
  site: 'https://meridian-theme.com',
  output: 'static',
  integrations: [sitemap()],
});
