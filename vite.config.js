import path from 'path';

import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv } from 'vite';

/* global process, __dirname */
export default ({ mode }) => {
  process.env = { ...process.env, ...loadEnv(mode, './') };

  return defineConfig({
    server: {
      host: true,
      watch: {
        usePolling: true,
        interval: 100,
      },
      hmr: {
        host: process.env.APP_URL ?? 'localhost',
        port: process.env.APP_PORT ?? 5173
      }
    },
    plugins: [
      vue(),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        '@': path.join(__dirname, './src'),
      },
    },
    build: {
      outDir: './dist',
      emptyOutDir: true, // Cleans the output folder before building
      manifest: true,
      rollupOptions: {
        input: {
          index: path.resolve(__dirname, "index.html"),
          plugin: path.resolve(__dirname, "src/app.js"),
          app: path.resolve(__dirname, "src/index.js")
        }
      }
    },
  });
};