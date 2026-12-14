import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://anwarhossen.vercel.app',
  output: 'static',
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  vite: {
    optimizeDeps: {
      include: ['react-github-calendar'],
    },
    ssr: {
      noExternal: [
        'react-icons',
        'react-github-calendar',
      ],
    },
  },
});
