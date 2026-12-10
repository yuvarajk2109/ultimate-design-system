import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  resolve: { alias: { 'yk21.web-vue': fileURLToPath(new URL('../../packages/vue/src/index.ts', import.meta.url)) } },
  server: { fs: { allow: ['../..'] } },
});
