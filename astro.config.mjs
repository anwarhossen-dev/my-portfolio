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
    ssr: {
      noExternal: [
        'react-icons',
        'react-simple-typewriter',
        'react-github-calendar',
      ],
    },
  },
});
