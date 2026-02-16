import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@core': resolve(__dirname, 'src/core'),
      '@utils': resolve(__dirname, 'src/utils'),
      '@shaders': resolve(__dirname, 'src/shaders'),
    },
  },
  server: {
    open: true,
    port: 3000,
  },
  build: {
    sourcemap: true,
  },
  assetsInclude: ['**/*.glsl', '**/*.vert', '**/*.frag'],
});
