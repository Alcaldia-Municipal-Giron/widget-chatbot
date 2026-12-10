import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [svelte()],
  build: {
    outDir: 'dist-widget',
    lib: {
      entry: fileURLToPath(new URL('./src/widget.ts', import.meta.url)),
      name: 'ChatbotWidget',
      formats: ['iife'],
      fileName: () => 'chatbot.js',
      cssFileName: 'chatbot',
    },
  },
})
