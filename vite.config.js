import { defineConfig } from 'vite';
import path from 'node:path';
import postcssNested from 'postcss-nested';

export default defineConfig({
  base: '/', // dla GitHub Pages ustaw np. '/nazwa-repo/'
  css: {
    postcss: {
      plugins: [
        postcssNested,
      ],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@assets': path.resolve(__dirname, 'src/assets'),
      '@styles': path.resolve(__dirname, 'src/styles'),
      '@js': path.resolve(__dirname, 'src/js')
    }
  }
});