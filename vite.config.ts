import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function watchPublicAssets(): Plugin {
  return {
    name: 'watch-public-assets',
    configureServer(server) {
      const publicDir = server.config.publicDir;
      if (!publicDir) return;

      const normalizedPublic = publicDir.replace(/\\/g, '/').toLowerCase();
      server.watcher.add(publicDir);

      const triggerReload = (changedPath: string) => {
        const normalizedChanged = changedPath.replace(/\\/g, '/').toLowerCase();
        if (normalizedChanged.startsWith(normalizedPublic)) {
          server.ws.send({ type: 'full-reload', path: '*' });
        }
      };

      server.watcher.on('add', triggerReload);
      server.watcher.on('change', triggerReload);
      server.watcher.on('unlink', triggerReload);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), watchPublicAssets()],
  server: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
});
