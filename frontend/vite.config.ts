import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';

export default defineConfig(() => {
  return {
    base: '/',
    css: {
      postcss: {
        plugins: [tailwindcss(path.resolve(__dirname, 'tailwind.config.cjs'))],
      },
    },
    server: {
      port: 5173,
      host: '0.0.0.0',
    },
    build: {
      outDir: 'dist',
    },
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      }
    }
  };
});
