import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const page = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      input: {
        game: page('./game/index.html'),
        studioMap: page('./studio-map/index.html'),
        studioKarakter: page('./studio-karakter/index.html'),
        studioMonster: page('./studio-monster/index.html'),
      },
    },
  },
});
